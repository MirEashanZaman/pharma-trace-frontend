'use client';

import React, { useState, useEffect } from 'react';
import { Download, CheckCircle, Smartphone, Monitor } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function PwaInstaller() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Check if running as installed standalone PWA
    if (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
    ) {
      setIsStandalone(true);
    }

    // Register Service Worker
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('/sw.js')
          .then((reg) => {
            console.log('PharmaTrace PWA Service Worker active:', reg.scope);
          })
          .catch((err) => {
            console.warn('PharmaTrace Service Worker registration error:', err);
          });
      });
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    window.addEventListener('appinstalled', () => {
      setInstalled(true);
      setDeferredPrompt(null);
      setShowModal(false);
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === 'accepted') {
        setInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowModal(true);
    }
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
      <button
        type="button"
        onClick={handleInstallClick}
        aria-label="Install PharmaTrace App"
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs bg-[#11141c] border border-white/[0.08] text-[#a3a9b8] hover:text-[#eef0f5] hover:border-white/20 transition-colors shrink-0"
        title="Install PharmaTrace as Native App (Desktop & Mobile)"
      >
        <Download className="h-3.5 w-3.5 text-[#00D6B4]" />
        <span className="hidden sm:inline text-[11px] font-medium">Install App</span>
      </button>

      {/* Manual Install Instructions Modal if browser doesn't support automatic prompt */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-[#07080d]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#11141c] border border-white/[0.08] rounded-xl p-5 max-w-sm w-full space-y-4 text-xs text-[#eef0f5]">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <span className="font-semibold text-sm">Install PharmaTrace App</span>
              <button
                onClick={() => setShowModal(false)}
                className="text-[#7a8296] hover:text-[#eef0f5]"
              >
                ✕
              </button>
            </div>

            <p className="text-[#a3a9b8]">
              Install PharmaTrace on your device for fast offline barcode scanning, instant notifications, and native windowed performance.
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-2.5 p-2.5 bg-[#0b0d14] rounded-lg border border-white/[0.06]">
                <Monitor className="h-4 w-4 text-[#00D6B4] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-[#eef0f5] block">Chrome / Edge (Desktop)</span>
                  <span className="text-[#a3a9b8] text-[11px]">Click the install icon in your address bar or browser menu → "Install PharmaTrace".</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 bg-[#0b0d14] rounded-lg border border-white/[0.06]">
                <Smartphone className="h-4 w-4 text-[#00D6B4] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-[#eef0f5] block">iOS Safari & Android</span>
                  <span className="text-[#a3a9b8] text-[11px]">Tap the Share icon (<span className="font-bold">⎙</span>) in Safari and select <span className="text-white font-medium">"Add to Home Screen"</span>.</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="w-full bg-[#eef0f5] text-[#07080d] py-2 rounded-lg font-medium hover:bg-white transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
