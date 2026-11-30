'use client';

import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  X,
  Fuel,
  Cpu,
  Layers,
  Copy,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export interface UserOpStatus {
  userOpHash: string;
  sender: string;
  targetContract: string;
  action: string;
  status: 'SUBMITTED' | 'MEMPOOL' | 'VALIDATED' | 'CONFIRMED';
  blockNumber?: number;
  txHash?: string;
  timestamp: string;
}

export function UserOpStatusDrawer() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isDismissed, setIsDismissed] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('erc4337_drawer_dismissed');
      if (stored === 'true') {
        setIsDismissed(true);
      }
    }
  }, []);

  const handleDismiss = (dismissed: boolean) => {
    setIsDismissed(dismissed);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('erc4337_drawer_dismissed', String(dismissed));
    }
  };
  const [activeOps, setActiveOps] = useState<UserOpStatus[]>([
    {
      userOpHash: '0xc1eb8539b388b6b2f3c57f96095d9441d590d6d058cf3f8dc9e8947d3986b456',
      sender: '0x1111111111111111111111111111111111111111',
      targetContract: 'PharmaDigitalTwin',
      action: 'ItemMinted / DualHandshake',
      status: 'CONFIRMED',
      blockNumber: 1849202,
      txHash: '0x08188849b883c01bdf1a50c192cc7c049414cc5a640f60befa357216d747b31e',
      timestamp: '2m ago',
    },
  ]);

  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const getStatusBadge = (status: UserOpStatus['status']) => {
    switch (status) {
      case 'CONFIRMED':
        return (
          <span className="text-[10px] font-mono font-bold text-[#4cc38a] bg-[#4cc38a]/15 px-2 py-0.5 rounded flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" /> Confirmed
          </span>
        );
      case 'VALIDATED':
        return (
          <span className="text-[10px] font-mono font-bold text-[#00D6B4] bg-[#00D6B4]/15 px-2 py-0.5 rounded flex items-center gap-1">
            <Fuel className="h-3 w-3" /> Sponsored
          </span>
        );
      case 'MEMPOOL':
        return (
          <span className="text-[10px] font-mono font-bold text-[#38BDF8] bg-[#38BDF8]/15 px-2 py-0.5 rounded flex items-center gap-1">
            <Clock className="h-3 w-3 animate-spin" /> In Bundler
          </span>
        );
      default:
        return (
          <span className="text-[10px] font-mono font-bold text-[#e5a93c] bg-[#e5a93c]/15 px-2 py-0.5 rounded">
            Submitted
          </span>
        );
    }
  };

  if (isDismissed) {
    return (
      <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40">
        <button
          onClick={() => handleDismiss(false)}
          className="h-8 w-8 rounded-full bg-[#1a1e28] border border-[#00D6B4]/40 text-[#00D6B4] shadow-2xl flex items-center justify-center hover:bg-[#11141c] hover:border-[#00D6B4] transition"
          title="Restore ERC-4337 Status Drawer"
          aria-label="Restore ERC-4337 Status Drawer"
        >
          <Fuel className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`fixed bottom-3 sm:bottom-4 left-3 right-3 sm:left-auto sm:right-4 z-40 transition-all duration-300 ${
        isOpen ? 'sm:w-full sm:max-w-md' : 'sm:w-auto sm:max-w-sm'
      }`}
    >
      <div className="bg-[#1a1e28] border border-white/[0.08] rounded-xl shadow-2xl overflow-hidden transition-all duration-300">
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="p-2.5 px-3 bg-[#0b0d14] flex items-center justify-between cursor-pointer hover:bg-[#0b0d14]/80 transition select-none gap-2"
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <div className="h-6 w-6 rounded-lg bg-[#00D6B4]/15 text-[#00D6B4] flex items-center justify-center shrink-0">
              <Fuel className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold text-[#eef0f5] truncate block">
                ERC-4337 Account Abstraction
              </span>
              <span className="text-[10px] text-[#00D6B4] font-mono truncate block">
                Gasless &bull; Sponsored by PharmaPaymaster
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[10px] font-mono text-[#a3a9b8] whitespace-nowrap bg-white/[0.04] px-1.5 py-0.5 rounded border border-white/[0.06]">
              {activeOps.length} Active
            </span>
            {isOpen ? (
              <ChevronDown className="h-3.5 w-3.5 text-[#a3a9b8]" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5 text-[#a3a9b8]" />
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleDismiss(true);
              }}
              className="p-1 hover:bg-[#11141c] rounded-md text-[#a3a9b8] hover:text-[#eef0f5] transition"
              title="Minimize widget"
              aria-label="Minimize ERC-4337 status drawer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="p-4 space-y-3 max-h-72 overflow-y-auto bg-[#1a1e28] border-t border-white/[0.08]/60">
            {activeOps.map((op, idx) => (
              <div
                key={op.userOpHash || idx}
                className="bg-[#11141c] border border-white/[0.08] rounded-xl p-3 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#eef0f5] truncate">{op.action}</span>
                  {getStatusBadge(op.status)}
                </div>

                <div className="text-[11px] font-mono text-[#a3a9b8] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="shrink-0">UserOp Hash</span>
                    <button
                      onClick={() => handleCopy(op.userOpHash)}
                      className="text-[#00D6B4] hover:underline flex items-center gap-1 truncate"
                    >
                      <Copy className="h-3 w-3 shrink-0" />
                      <span className="truncate">{op.userOpHash.slice(0, 10)}...</span>
                    </button>
                  </div>

                  {op.txHash && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="shrink-0">EVM Tx Hash</span>
                      <span className="text-[#38BDF8] truncate max-w-[130px]" title={op.txHash}>
                        {op.txHash.slice(0, 12)}...
                      </span>
                    </div>
                  )}

                  {op.blockNumber && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="shrink-0">Confirmed Block</span>
                      <span className="text-[#eef0f5]">#{op.blockNumber}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
