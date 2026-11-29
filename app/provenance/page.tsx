'use client';

import React, { useState } from 'react';
import { Navigation } from '@/components/navigation';
import { ProvenanceDagVisualizer } from '@/components/provenance-dag';
import { SubgraphExplorer } from '@/components/subgraph-explorer';
import { ColdChainChart } from '@/components/cold-chain-chart';
import { ZkProofInspector } from '@/components/zk-proof-inspector';
import { Gs1BarcodeSuite } from '@/components/gs1-barcode-suite';
import {
  Network,
  ShieldCheck,
  FileCheck2,
  Lock,
  GitBranch,
  Boxes,
  Cpu,
  Layers,
  Database,
  Thermometer,
  Scan,
} from 'lucide-react';

export default function ProvenancePage() {
  const [activeTab, setActiveTab] = useState<'dag' | 'subgraph' | 'telemetry' | 'gs1'>('dag');

  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] flex flex-col font-sans">
      <Navigation />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 overflow-x-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div className="space-y-1">
            <div className="badge badge-sm bg-[#00D6B4]/15 border border-[#00D6B4]/30 text-[#00D6B4] font-medium py-1.5 px-3 gap-1.5">
              <Network className="h-3.5 w-3.5 text-[#00D6B4]" /> GxP regulatory compliance &bull; Audit DAG
            </div>
            <h1 className="text-2xl sm:text-3xl font-medium text-[#eef0f5] tracking-tight">
              Decentralized Provenance &amp; Verification Suite
            </h1>
            <p className="text-xs sm:text-sm text-[#a3a9b8] max-w-3xl">
              Cryptographically verified pharmaceutical audit suite: Directed Acyclic Graph (DAG), The Graph Protocol Subgraph indexing, Circom ZK-SNARK cold-chain verification, and GS1 2D DataMatrix serialization.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="badge badge-sm bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs py-1.5 px-3 rounded-full">
              Acyclic Provenance Verified
            </span>
            <span className="badge badge-sm bg-[#00D6B4]/15 border border-[#00D6B4]/30 text-[#00D6B4] font-mono text-xs py-1.5 px-3 rounded-full">
              The Graph Indexed
            </span>
          </div>
        </div>

        <div role="tablist" aria-label="Provenance verification views" className="flex items-center gap-2 border-b border-white/[0.08] overflow-x-auto pb-1 text-xs">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'dag'}
            onClick={() => setActiveTab('dag')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition whitespace-nowrap ${
              activeTab === 'dag'
                ? 'bg-[#00D6B4] text-[#0b0d14] shadow-sm'
                : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#1a1e28]'
            }`}
          >
            <GitBranch className="h-4 w-4" />
            <span>Interactive Provenance DAG</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'subgraph'}
            onClick={() => setActiveTab('subgraph')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition whitespace-nowrap ${
              activeTab === 'subgraph'
                ? 'bg-[#00D6B4] text-[#0b0d14] shadow-sm'
                : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#1a1e28]'
            }`}
          >
            <Database className="h-4 w-4" />
            <span>The Graph Subgraph Explorer</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'telemetry'}
            onClick={() => setActiveTab('telemetry')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition whitespace-nowrap ${
              activeTab === 'telemetry'
                ? 'bg-[#00D6B4] text-[#0b0d14] shadow-sm'
                : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#1a1e28]'
            }`}
          >
            <Thermometer className="h-4 w-4" />
            <span>Cold-Chain IoT &amp; ZK Inspector</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'gs1'}
            onClick={() => setActiveTab('gs1')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition whitespace-nowrap ${
              activeTab === 'gs1'
                ? 'bg-[#00D6B4] text-[#0b0d14] shadow-sm'
                : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#1a1e28]'
            }`}
          >
            <Scan className="h-4 w-4" />
            <span>GS1 2D DataMatrix Suite</span>
          </button>
        </div>

        {activeTab === 'dag' && (
          <div className="space-y-6">
            <ProvenanceDagVisualizer />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <div className="card bg-[#11141c] border border-white/[0.08] rounded-2xl p-5 space-y-2">
                <div className="h-9 w-9 rounded-xl bg-[#00D6B4]/15 text-[#00D6B4] flex items-center justify-center font-bold">
                  <GitBranch className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-sm text-[#eef0f5]">
                  Strict Acyclic State Machine
                </h3>
                <p className="text-xs text-[#a3a9b8] leading-relaxed">
                  Every custody handover enforces unidirectional progression across Manufacturer, Distributor, and Pharmacy roles, preventing illegitimate skips and duplicate state loops.
                </p>
              </div>

              <div className="card bg-[#11141c] border border-white/[0.08] rounded-2xl p-5 space-y-2">
                <div className="h-9 w-9 rounded-xl bg-[#38BDF8]/15 text-[#38BDF8] flex items-center justify-center font-bold">
                  <Boxes className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-sm text-[#eef0f5]">
                  EPCIS 2.0 Hierarchy Tracking
                </h3>
                <p className="text-xs text-[#a3a9b8] leading-relaxed">
                  Maps primary items (SGTIN) through secondary carton bundles into shipping cases (SSCC) and intermodal reefer pallets with recursive custody inheritance.
                </p>
              </div>

              <div className="card bg-[#11141c] border border-white/[0.08] rounded-2xl p-5 space-y-2">
                <div className="h-9 w-9 rounded-xl bg-[#4cc38a]/15 text-[#4cc38a] flex items-center justify-center font-bold">
                  <Lock className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-sm text-[#eef0f5]">
                  Hardware KMS Cryptographic Anchors
                </h3>
                <p className="text-xs text-[#a3a9b8] leading-relaxed">
                  Attestations are signed via FIPS 140-2 Level 3 Hardware Security Modules and anchored to EVM contracts with Merkle inclusion proofs and IPFS dossiers.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'subgraph' && (
          <div className="space-y-6">
            <SubgraphExplorer />
          </div>
        )}

        {activeTab === 'telemetry' && (
          <div className="space-y-6">
            <ColdChainChart />
            <ZkProofInspector />
          </div>
        )}

        {activeTab === 'gs1' && (
          <div className="space-y-6">
            <Gs1BarcodeSuite />
          </div>
        )}
      </main>
    </div>
  );
}
