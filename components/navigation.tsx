'use client';

import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Layers,
  Search,
  CheckCircle2,
  LogIn,
  LogOut,
  User,
  Server,
  RefreshCw,
  BookOpen,
  Flame,
  Network,
  Lock,
  Scale,
  Vote,
  Menu,
  MoreVertical,
  ChevronDown,
  UserCog,
  Cloud,
  X,
  Download,
} from 'lucide-react';
import { getStoredUser, logoutUser, UserProfile } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { PwaInstallButton, triggerPwaInstall } from './pwa-installer';
import { PharmaTraceLogo } from './logo';

export function Navigation({
  walletAddress,
  onConnectWallet,
  currentUser: propUser,
}: {
  walletAddress?: string | null;
  onConnectWallet?: () => void;
  currentUser?: UserProfile | null;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<UserProfile | null>(propUser || null);
  const [isModulesOpen, setIsModulesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const modulesRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (propUser !== undefined) {
      setUser(propUser);
    } else {
      setUser(getStoredUser());
    }

    const handleProfileUpdate = () => {
      setUser(getStoredUser());
    };
    window.addEventListener('pharma_profile_updated', handleProfileUpdate);
    return () => {
      window.removeEventListener('pharma_profile_updated', handleProfileUpdate);
    };
  }, [propUser]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modulesRef.current && !modulesRef.current.contains(e.target as Node)) {
        setIsModulesOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsModulesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Close mobile menu and modules dropdown whenever the route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsModulesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    router.push('/login');
  };

  const primaryNavLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: Layers },
    { href: '/provenance', label: 'Provenance', icon: Network },
    { href: '/verify', label: 'Verify', icon: Search },
    { href: '/ledger', label: 'Ledger', icon: Server },
  ];

  const moduleNavLinks = [
    { href: '/catalog', label: 'Catalog', icon: RefreshCw },
    { href: '/cloud', label: 'Cloud Storage', icon: Cloud },
    { href: '/dispense', label: 'Dispense', icon: Flame },
    { href: '/escrow', label: 'Escrow', icon: Scale },
    { href: '/staking', label: 'Staking', icon: Lock },
    { href: '/governance', label: 'Governance', icon: Vote },
    { href: '/standards', label: 'Standards', icon: BookOpen },
  ];

  const allNavLinks = [...primaryNavLinks, ...moduleNavLinks];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const isModuleActive = moduleNavLinks.some((item) => isActive(item.href));

  return (
    <header className="sticky top-0 z-50 bg-[#07080d]/90 backdrop-blur-md border-b border-white/[0.08] text-[#eef0f5] w-full">
      <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group">
          <PharmaTraceLogo size="md" />
          <span className="text-sm font-medium tracking-tight text-[#eef0f5] group-hover:text-white transition-colors whitespace-nowrap">
            PharmaTrace
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 shrink-0">
          {primaryNavLinks.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  active
                    ? 'text-[#eef0f5]'
                    : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#11141c]'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-[#1a1e28] border border-white/[0.08] rounded-md -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                )}
                <Icon className={`h-3.5 w-3.5 ${active ? 'text-[#00D6B4]' : 'text-[#7a8296]'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div ref={modulesRef} className="relative">
            <button
              type="button"
              onClick={() => setIsModulesOpen(!isModulesOpen)}
              aria-label="Toggle modules navigation menu"
              aria-expanded={isModulesOpen}
              aria-haspopup="true"
              className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer select-none ${
                isModuleActive
                  ? 'text-[#eef0f5]'
                  : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#11141c]'
              }`}
            >
              {isModuleActive && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute inset-0 bg-[#1a1e28] border border-white/[0.08] rounded-md -z-10"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                />
              )}
              <span>Modules</span>
              <ChevronDown className={`h-3 w-3 transition-transform ${isModulesOpen ? 'rotate-180 text-[#eef0f5]' : 'text-[#7a8296]'}`} />
            </button>

            <AnimatePresence>
              {isModulesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.12 }}
                  className="absolute left-0 top-full mt-1.5 z-[100] p-1.5 shadow-xl bg-[#11141c] border border-white/[0.08] rounded-lg w-48 text-xs space-y-0.5"
                >
                  {moduleNavLinks.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsModulesOpen(false)}
                        className={`flex items-center gap-2 rounded-md py-1.5 px-2.5 transition-colors ${
                          active ? 'bg-[#1a1e28] text-[#eef0f5] font-medium' : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#1a1e28]/60'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 text-[#00D6B4]" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))}
            aria-label="Open Command Palette"
            className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 min-h-[38px] rounded-lg text-xs bg-[#11141c] border border-white/[0.08] text-[#a3a9b8] hover:text-[#eef0f5] hover:border-white/20 transition-colors shrink-0"
            title="Open Command Palette (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5 text-[#7a8296]" aria-hidden="true" />
            <span className="hidden sm:inline text-[11px]">Command</span>
            <kbd className="hidden sm:inline text-[10px] font-mono bg-[#1a1e28] px-1 py-0.5 rounded text-[#a3a9b8]">
              Ctrl K
            </kbd>
          </button>

          <PwaInstallButton />

          <div className="hidden md:flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#11141c] border border-white/[0.06] text-[11px] font-mono text-[#a3a9b8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4cc38a]"></span>
            <span>Sepolia</span>
          </div>

          {walletAddress && (
            <div className="hidden xl:flex items-center gap-1 px-2 py-0.5 rounded bg-[#11141c] border border-white/[0.06] text-[11px] font-mono text-[#a3a9b8]">
              <CheckCircle2 className="h-3 w-3 text-[#4cc38a]" aria-hidden="true" />
              <span>{walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}</span>
            </div>
          )}

          {user ? (
            <div className="hidden md:flex items-center gap-1.5 shrink-0">
              <Link
                href="/profile"
                className="flex items-center gap-2 bg-[#11141c] hover:bg-[#1a1e28] px-2.5 py-1 rounded-lg border border-white/[0.08] transition-colors shrink-0"
                title="Profile Editor"
                aria-label={`View profile for ${user.fullName || user.email}`}
              >
                <div className="h-5 w-5 rounded bg-[#1a1e28] text-[#a3a9b8] flex items-center justify-center shrink-0">
                  <User className="h-3 w-3" aria-hidden="true" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[11px] font-medium text-[#eef0f5] leading-tight truncate max-w-[85px] sm:max-w-[120px]">
                    {user.fullName || user.email}
                  </span>
                  <span className="text-[9px] text-[#7a8296] leading-tight truncate max-w-[85px] sm:max-w-[120px]">
                    {user.role}
                  </span>
                </div>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                aria-label="Sign Out"
                className="p-1.5 rounded-lg bg-[#11141c] hover:bg-rose-500/10 border border-white/[0.08] hover:border-rose-500/30 text-[#a3a9b8] hover:text-rose-400 transition-colors shrink-0"
                title="Sign Out"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden md:flex h-8 px-3 rounded-lg bg-white text-[#0b0d14] font-medium text-xs hover:bg-[#eef0f5] transition-colors items-center gap-1.5 shrink-0"
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign in</span>
            </Link>
          )}

          <div ref={mobileMenuRef} className="lg:hidden shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="min-h-[42px] min-w-[42px] p-2 flex items-center justify-center rounded-xl border border-white/[0.12] text-[#a3a9b8] hover:text-[#eef0f5] active:scale-95 bg-[#11141c] hover:bg-[#1a1e28] transition-all touch-manipulation cursor-pointer shrink-0"
              title="Toggle Menu"
            >
              <MoreVertical className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Render Mobile Menu in Portal to break out of header stacking/blur context */}
      {mounted && typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isMobileMenuOpen && (
              <div
                key="mobile-nav-portal-root"
                className="fixed inset-0 z-[9999] lg:hidden w-screen h-screen pointer-events-auto"
                style={{ height: '100dvh', width: '100vw' }}
              >
                {/* Backdrop */}
                <motion.div
                  key="mobile-nav-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="fixed inset-0 w-full h-full bg-[#07080d]/80 backdrop-blur-md"
                  style={{ height: '100dvh', width: '100vw' }}
                />

                {/* Slide-over Drawer Panel */}
                <motion.aside
                  key="mobile-nav-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Mobile Navigation Menu"
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 30, stiffness: 350 }}
                  className="fixed top-0 bottom-0 right-0 z-[10000] w-[85vw] max-w-xs bg-[#11141c] border-l border-white/[0.08] flex flex-col shadow-2xl overflow-hidden"
                  style={{ height: '100dvh', maxHeight: '100dvh' }}
                >
                  {/* Drawer Header */}
                  <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] shrink-0 bg-[#11141c]">
                    <div className="flex items-center gap-2.5">
                      <PharmaTraceLogo size="sm" />
                      <span className="font-semibold text-sm text-[#eef0f5] tracking-tight">PharmaTrace</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="h-9 w-9 min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg bg-[#1a1e28] text-[#a3a9b8] hover:text-[#eef0f5] active:scale-95 transition-all touch-manipulation cursor-pointer border border-white/[0.06]"
                      aria-label="Close navigation menu"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Navigation Items (Scrollable) */}
                  <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4 space-y-6">
                    {/* Primary Navigation */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono text-[#7a8296] px-2 block mb-1">
                        Core operations
                      </span>
                      {primaryNavLinks.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors min-h-[44px] ${
                              active
                                ? 'bg-[#1a1e28] text-[#00D6B4] border border-[#00D6B4]/30'
                                : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#1a1e28]/60'
                            }`}
                          >
                            <div className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 ${active ? 'bg-[#00D6B4]/20 text-[#00D6B4]' : 'bg-[#0b0d14] text-[#7a8296]'}`}>
                              <Icon className="h-4 w-4" />
                            </div>
                            <span className="text-sm font-medium">{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Enterprise Modules */}
                    <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
                      <span className="text-[11px] font-mono text-[#7a8296] px-2 block mb-1">
                        Enterprise modules
                      </span>
                      {moduleNavLinks.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors min-h-[42px] ${
                              active
                                ? 'bg-[#1a1e28] text-[#00D6B4] border border-[#00D6B4]/30'
                                : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#1a1e28]/60'
                            }`}
                          >
                            <div className={`h-6 w-6 rounded-md flex items-center justify-center shrink-0 ${active ? 'bg-[#00D6B4]/20 text-[#00D6B4]' : 'bg-[#0b0d14] text-[#7a8296]'}`}>
                              <Icon className="h-3.5 w-3.5" />
                            </div>
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Install App Quick Action (Mobile Drawer) */}
                    <div className="pt-2 border-t border-white/[0.06]">
                      <button
                        type="button"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          triggerPwaInstall();
                        }}
                        className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold bg-[#1a1e28] hover:bg-[#232836] active:scale-[0.98] border border-white/[0.08] text-[#00D6B4] hover:text-white transition-all min-h-[44px] cursor-pointer"
                      >
                        <Download className="h-4 w-4" />
                        <span>Install PharmaTrace App</span>
                      </button>
                    </div>
                  </div>

                  {/* Drawer Footer User / Session */}
                  <div
                    className="p-5 border-t border-white/[0.08] bg-[#0d0f17] shrink-0 mt-auto"
                    style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom, 1.25rem))' }}
                  >
                    {user ? (
                      <div className="space-y-2.5">
                        <div className="p-3 bg-[#11141c] rounded-xl border border-white/[0.08] flex items-center justify-between">
                          <div className="min-w-0 pr-2">
                            <span className="text-xs font-semibold text-[#eef0f5] block truncate">
                              {user.fullName || user.email}
                            </span>
                            <span className="text-[10px] text-[#00D6B4] font-mono block mt-0.5">
                              {user.role}
                            </span>
                          </div>
                          <Link
                            href="/profile"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="p-2 rounded-lg bg-[#1a1e28] hover:bg-white/[0.1] text-[#a3a9b8] hover:text-[#eef0f5] transition border border-white/[0.06]"
                            title="Edit Profile"
                          >
                            <UserCog className="h-4 w-4" />
                          </Link>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            handleLogout();
                          }}
                          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold transition min-h-[44px] border border-rose-500/20 active:scale-[0.98]"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Sign out</span>
                        </button>
                      </div>
                    ) : (
                      <Link
                        href="/login"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="w-full h-11 bg-[#00D6B4] hover:bg-[#00c2a2] active:scale-[0.98] text-[#07080d] font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-[#00D6B4]/20"
                      >
                        <LogIn className="h-4 w-4" />
                        <span>Enterprise Sign In</span>
                      </Link>
                    )}
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
}
