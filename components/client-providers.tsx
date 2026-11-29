'use client';

import React from 'react';
import { CommandPalette } from './command-palette';
import { UserOpStatusDrawer } from './userop-status-drawer';
import { PwaPromptBanner } from './pwa-installer';

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <CommandPalette />
      <UserOpStatusDrawer />
      <PwaPromptBanner />
    </>
  );
}
