'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Download, CheckCircle, Smartphone, Monitor, X } from 'lucide-react';
import { PharmaTraceLogo } from './logo';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let globalDeferredPrompt: BeforeInstallPromptEvent | null = null;
export const PWA_INSTALL_EVENT = 'pharmatrace:pwa-install';

export function triggerPwaInstall() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PWA_INSTALL_EVENT));
  }
}

/**
 * Compact Install trigger button for navigation bars and menus.
 */
export function PwaInstallButton({ className }: { className?: string } = {}) {
  const [isStandalone, setIsStandalone] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const standalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as any).standalone === true;
      setIsStandalone(standalone);

      const handleAppInstalled = () => setIsInstalled(true);
      window.addEventListener('appinstalled', handleAppInstalled);
      return () => window.removeEventListener('appinstalled', handleAppInstalled);
    }
  }, []);

  if (isStandalone || isInstalled) {
    return (
      <span className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-[#11141c] border border-white/[0.08] text-[#4cc38a]">
        <CheckCircle className="h-3 w-3" />
        Installed
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={triggerPwaInstall}
      aria-label="Install PharmaTrace App"
      className={
        className ||
        'flex items-center gap-1.5 px-2.5 py-1 min-h-[38px] rounded-lg text-xs bg-[#11141c] border border-white/[0.08] text-[#a3a9b8] hover:text-[#eef0f5] hover:border-white/20 transition-colors shrink-0'
      }
      title="Install PharmaTrace as Native App (Desktop & Mobile)"
    >
      <Download className="h-3.5 w-3.5 text-[#00D6B4]" />
      <span className="hidden sm:inline text-[11px] font-medium">Install App</span>
    </button>
  );
}

/**
 * Global PWA Prompt Banner and Instructions Modal.
 * Portals directly into document.body to prevent containing-block clipping from
 * backdrop-filter, headers, transforms, or overflow traps.
 */
export function PwaPromptBanner() {
  const [mounted, setMounted] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  const handleInstallClick = useCallback(async () => {
    const promptEvent = deferredPrompt || globalDeferredPrompt;
    if (promptEvent) {
      try {
        await promptEvent.prompt();
        const choiceResult = await promptEvent.userChoice;
        if (choiceResult.outcome === 'accepted') {
          setInstalled(true);
          setShowBanner(false);
        }
      } catch (err) {
        console.warn('Install prompt error:', err);
      }
      globalDeferredPrompt = null;
      setDeferredPrompt(null);
    } else {
      setShowModal(true);
    }
  }, [deferredPrompt]);

  const handleDismissBanner = useCallback(() => {
    setShowBanner(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('pt_pwa_dismissed', 'true');
    }
  }, []);

  useEffect(() => {
    setMounted(true);

    const isStandaloneMode =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;

    if (isStandaloneMode) {
      setIsStandalone(true);
      return;
    }

    // Register Service Worker
    if ('serviceWorker' in navigator) {
      const registerSW = () => {
        navigator.serviceWorker
          .register('/sw.js')
          .then((reg) => {
            console.log('PharmaTrace Service Worker registered:', reg.scope);
          })
          .catch((err) => {
            console.warn('PharmaTrace Service Worker registration error:', err);
          });
      };

      if (document.readyState === 'complete') {
        registerSW();
      } else {
        window.addEventListener('load', registerSW);
      }
    }

    // Listen for native install prompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      globalDeferredPrompt = promptEvent;
      setDeferredPrompt(promptEvent);

      const dismissed = sessionStorage.getItem('pt_pwa_dismissed');
      if (!dismissed) {
        setShowBanner(true);
      }
    };

    const handleAppInstalled = () => {
      setInstalled(true);
      globalDeferredPrompt = null;
      setDeferredPrompt(null);
      setShowModal(false);
      setShowBanner(false);
    };

    const handleTriggerInstallEvent = () => {
      handleInstallClick();
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener(PWA_INSTALL_EVENT, handleTriggerInstallEvent);

    // Auto-prompt timer if not dismissed
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem('pt_pwa_dismissed');
      if (!dismissed && !isStandaloneMode) {
        setShowBanner(true);
      }
    }, 2500);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener(PWA_INSTALL_EVENT, handleTriggerInstallEvent);
      clearTimeout(timer);
    };
  }, [handleInstallClick]);

  if (!mounted || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <>
      {/* Floating Auto-Prompt Install Banner */}
      {showBanner && !installed && !isStandalone && (
        <aside
          role="region"
          aria-label="Install PharmaTrace Web App"
          className="fixed bottom-4 inset-x-3 sm:bottom-6 sm:right-6 sm:left-auto sm:inset-x-auto sm:max-w-md w-auto z-[9998] bg-[#11141c]/95 backdrop-blur-xl border border-[#00D6B4]/30 rounded-2xl p-4 sm:p-5 shadow-2xl shadow-black/80 animate-in fade-in slide-in-from-bottom-4 duration-300 pointer-events-auto"
          style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 1rem))' }}
        >
          <div className="flex items-start gap-3 sm:gap-3.5">
            <div className="h-10 w-10 rounded-xl bg-[#07080d] border border-white/[0.08] flex items-center justify-center shrink-0 shadow-inner">
              <PharmaTraceLogo size="sm" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-xs sm:text-sm font-semibold text-[#eef0f5] tracking-tight truncate">
                    Install PharmaTrace App
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#00D6B4]/10 text-[#00D6B4] border border-[#00D6B4]/20 hidden sm:inline-block">
                    PWA
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleDismissBanner}
                  className="h-7 w-7 min-h-[28px] min-w-[28px] flex items-center justify-center rounded-lg text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-white/[0.08] active:scale-95 transition-all shrink-0 cursor-pointer"
                  aria-label="Dismiss install banner"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-[11px] sm:text-xs text-[#a3a9b8] mt-1 leading-relaxed">
                Install for instant camera barcode scanning, offline twin verification, and ultra-fast native performance.
              </p>

              <div className="flex items-center gap-2.5 mt-3.5">
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#00D6B4] hover:bg-[#00c2a2] active:scale-[0.98] text-[#07080d] transition-all min-h-[40px] shadow-lg shadow-[#00D6B4]/20 cursor-pointer"
                >
                  <Download className="h-4 w-4 stroke-[2.5]" />
                  <span>Install App</span>
                </button>
                <button
                  type="button"
                  onClick={handleDismissBanner}
                  className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl text-xs font-medium text-[#7a8296] hover:text-[#eef0f5] hover:bg-white/[0.06] active:scale-[0.98] transition-all min-h-[40px] cursor-pointer"
                >
                  Not Now
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Manual Install Instructions Modal if browser does not support one-click prompt (e.g. iOS Safari) */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-modal-title"
          className="fixed inset-0 z-[10000] bg-[#07080d]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
        >
          <div className="bg-[#11141c] border border-white/[0.1] rounded-2xl p-5 sm:p-6 max-w-sm w-full space-y-4 text-xs text-[#eef0f5] shadow-2xl shadow-black/80">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-[#07080d] border border-white/[0.08] flex items-center justify-center shrink-0">
                  <PharmaTraceLogo size="xs" />
                </div>
                <div>
                  <h2 id="pwa-modal-title" className="font-semibold text-sm text-[#eef0f5]">
                    Install PharmaTrace App
                  </h2>
                  <span className="text-[10px] text-[#7a8296]">Enterprise Web Application</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="h-8 w-8 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg text-[#7a8296] hover:text-[#eef0f5] hover:bg-white/[0.08] transition"
                aria-label="Close install instructions"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-[#a3a9b8] text-[11px] leading-relaxed">
              PharmaTrace runs as an installed standalone app with instant camera barcode scanning and full offline verification support.
            </p>

            <div className="space-y-2.5 pt-1">
              <div className="flex items-start gap-3 p-3 bg-[#0b0d14] rounded-xl border border-white/[0.06]">
                <Monitor className="h-4 w-4 text-[#00D6B4] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-medium text-[#eef0f5] block text-xs">Chrome / Edge / Brave (Desktop)</span>
                  <span className="text-[#a3a9b8] text-[11px] leading-snug block">
                    Click the install icon in your address bar or browser menu, then click <strong className="text-[#eef0f5]">Install</strong>.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-[#0b0d14] rounded-xl border border-white/[0.06]">
                <Smartphone className="h-4 w-4 text-[#00D6B4] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-medium text-[#eef0f5] block text-xs">iOS Safari (iPhone & iPad)</span>
                  <span className="text-[#a3a9b8] text-[11px] leading-snug block">
                    Tap the <strong className="text-[#eef0f5]">Share</strong> icon at the bottom, then select <strong className="text-[#eef0f5]">"Add to Home Screen"</strong>.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-[#0b0d14] rounded-xl border border-white/[0.06]">
                <Smartphone className="h-4 w-4 text-[#00D6B4] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-medium text-[#eef0f5] block text-xs">Android (Chrome & Samsung)</span>
                  <span className="text-[#a3a9b8] text-[11px] leading-snug block">
                    Tap the three-dot menu <strong className="text-[#eef0f5]">⋮</strong> and choose <strong className="text-[#eef0f5]">"Install app"</strong> or "Add to Home screen".
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="w-full bg-[#00D6B4] hover:bg-[#00c2a2] text-[#07080d] py-2.5 rounded-xl font-semibold text-xs transition-colors min-h-[42px] cursor-pointer shadow-lg shadow-[#00D6B4]/15"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>,
    document.body
  );
}

/**
 * Backward compatibility wrapper.
 */
export function PwaInstaller({ showButton = true }: { showButton?: boolean } = {}) {
  return (
    <>
      {showButton ? <PwaInstallButton /> : <PwaPromptBanner />}
    </>
  );
}
