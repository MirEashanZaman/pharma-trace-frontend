'use client';

import React, { useState, useEffect } from 'react';
import { Download, CheckCircle, Smartphone, Monitor, X, Share } from 'lucide-react';
import { PharmaTraceLogo } from './logo';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function PwaInstaller({ showButton = true }: { showButton?: boolean } = {}) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // 1. Check if running as installed standalone PWA
    const isStandaloneMode =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;

    if (isStandaloneMode) {
      setIsStandalone(true);
      return;
    }

    // 2. Reliable Service Worker Registration
    if ('serviceWorker' in navigator) {
      const registerSW = () => {
        navigator.serviceWorker
          .register('/sw.js')
          .then((reg) => {
            console.log('PharmaTrace Service Worker registered:', reg.scope);
          })
          .catch((err) => {
            console.warn('PharmaTrace Service Worker error:', err);
          });
      };

      if (document.readyState === 'complete') {
        registerSW();
      } else {
        window.addEventListener('load', registerSW);
      }
    }

    // 3. Listen for browser native install prompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Auto-surface banner when browser signals installability
      const dismissed = sessionStorage.getItem('pt_pwa_dismissed');
      if (!dismissed) {
        setShowBanner(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    window.addEventListener('appinstalled', () => {
      setInstalled(true);
      setDeferredPrompt(null);
      setShowModal(false);
      setShowBanner(false);
    });

    // 4. Timer to show prompt banner after 2 seconds if not dismissed
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem('pt_pwa_dismissed');
      if (!dismissed && !isStandaloneMode) {
        setShowBanner(true);
      }
    }, 2000);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      clearTimeout(timer);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === 'accepted') {
        setInstalled(true);
        setShowBanner(false);
      }
      setDeferredPrompt(null);
    } else {
      setShowModal(true);
    }
  };

  const handleDismissBanner = () => {
    setShowBanner(false);
    sessionStorage.setItem('pt_pwa_dismissed', 'true');
  };

  if (isStandalone) {
    return (
      <span className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-[#11141c] border border-white/[0.08] text-[#4cc38a]">
        <CheckCircle className="h-3 w-3" />
        Installed App
      </span>
    );
  }

  return (
    <>
      {/* Header Install Button */}
      {showButton && (
        <button
          type="button"
          onClick={handleInstallClick}
          aria-label="Install PharmaTrace App"
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs bg-[#11141c] border border-white/[0.08] text-[#a3a9b8] hover:text-[#eef0f5] hover:border-white/20 transition-colors shrink-0"
          title="Install PharmaTrace as Native App (Desktop and Mobile)"
        >
          <Download className="h-3.5 w-3.5 text-[#00D6B4]" />
          <span className="hidden sm:inline text-[11px] font-medium">Install App</span>
        </button>
      )}

      {/* Floating Auto-Prompt Install Banner */}
      {showBanner && !installed && (
        <div className="fixed bottom-3 inset-x-3 sm:bottom-4 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-[#141824]/95 backdrop-blur-md border border-[#00D6B4]/40 rounded-2xl p-4 shadow-2xl animate-in fade-in slide-in-from-bottom-3 duration-300 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="flex items-start gap-3">
            <PharmaTraceLogo size="sm" className="shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#eef0f5]">Install PharmaTrace App</span>
                <button
                  type="button"
                  onClick={handleDismissBanner}
                  className="h-7 w-7 flex items-center justify-center rounded-lg text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-white/[0.08] transition"
                  aria-label="Dismiss banner"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-[11px] text-[#a3a9b8] mt-1 leading-snug">
                Install as a native desktop or mobile app for instant camera barcode scanning, offline digital twin verification, and faster performance.
              </p>
              <div className="flex items-center gap-2 mt-3">
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="bg-[#00D6B4] hover:bg-[#00b89a] text-[#07080d] text-xs font-medium px-4 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors min-h-[42px] shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Install App</span>
                </button>
                <button
                  type="button"
                  onClick={handleDismissBanner}
                  className="text-[11px] text-[#7a8296] hover:text-[#eef0f5] px-3 py-2 min-h-[42px] transition-colors"
                >
                  Not Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Manual Install Instructions Modal if browser does not support automatic one-click prompt */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-[#07080d]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#11141c] border border-white/[0.08] rounded-xl p-5 max-w-sm w-full space-y-4 text-xs text-[#eef0f5]">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <PharmaTraceLogo size="xs" />
                <span className="font-semibold text-sm">Install PharmaTrace App</span>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-[#7a8296] hover:text-[#eef0f5]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-[#a3a9b8]">
              Install PharmaTrace on your device for fast offline barcode scanning, instant notifications, and native windowed performance.
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-2.5 p-2.5 bg-[#0b0d14] rounded-lg border border-white/[0.06]">
                <Monitor className="h-4 w-4 text-[#00D6B4] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-[#eef0f5] block">Chrome and Edge (Desktop)</span>
                  <span className="text-[#a3a9b8] text-[11px]">
                    Click the install icon in your address bar or browser menu, then select "Install PharmaTrace".
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 bg-[#0b0d14] rounded-lg border border-white/[0.06]">
                <Smartphone className="h-4 w-4 text-[#00D6B4] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-[#eef0f5] block">iOS Safari and Android</span>
                  <span className="text-[#a3a9b8] text-[11px]">
                    Tap the Share button in Safari or the browser menu, and select <span className="text-white font-medium">"Add to Home Screen"</span>.
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="w-full bg-[#00D6B4] text-[#07080d] py-2 rounded-lg font-medium hover:bg-[#00b89a] transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
