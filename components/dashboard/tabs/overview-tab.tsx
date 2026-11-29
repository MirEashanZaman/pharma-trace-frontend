'use client';

import React from 'react';
import { Thermometer, Droplets } from 'lucide-react';

export interface OverviewTabProps {
  drugsCount: number;
  eventsCount: number;
  liveTemp: number;
  liveHumidity: number;
  tempExcursion: boolean;
  wsConnected: boolean;
}

export function OverviewTab({
  drugsCount,
  eventsCount,
  liveTemp,
  liveHumidity,
  tempExcursion,
  wsConnected,
}: OverviewTabProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card bg-[#11141c] border border-white/[0.08] shadow-sm rounded-2xl p-5">
          <span className="text-xs font-medium text-[#a3a9b8]">Registered batches</span>
          <p className="text-3xl font-bold tabular-nums text-[#eef0f5] mt-2">{drugsCount}</p>
        </div>
        <div className="card bg-[#11141c] border border-white/[0.08] shadow-sm rounded-2xl p-5">
          <span className="text-xs font-medium text-[#a3a9b8]">Saga events processed</span>
          <p className="text-3xl font-bold tabular-nums text-[#00D6B4] mt-2">{eventsCount}</p>
        </div>
        <div className="card bg-[#11141c] border border-white/[0.08] shadow-sm rounded-2xl p-5">
          <span className="text-xs font-medium text-[#a3a9b8]">Tamper detection rate</span>
          <p className="text-3xl font-bold tabular-nums text-emerald-400 mt-2">100%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className={`card bg-[#11141c] border shadow-sm rounded-2xl p-5 space-y-3 transition-colors ${
          tempExcursion ? 'border-[#e5484d] ring-1 ring-[#e5484d]' : 'border-white/[0.08]'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#a3a9b8] flex items-center gap-1.5">
              <Thermometer className={`h-4 w-4 ${tempExcursion ? 'text-[#e5484d]' : 'text-[#00D6B4]'}`} /> Cold-chain temperature
            </span>
            <div className="flex items-center gap-2">
              <span className={`inline-block h-2 w-2 rounded-full ${wsConnected ? 'bg-emerald-400' : 'bg-[#a3a9b8]'}`} title={wsConnected ? 'WebSocket Live' : 'Disconnected'} />
              <span className="text-xs font-mono tabular-nums text-[#00D6B4]">Optimal: 2°C - 8°C</span>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tabular-nums text-[#eef0f5]">{liveTemp.toFixed(1)}°C</span>
            {tempExcursion ? (
              <span className="badge badge-sm bg-[#e5484d]/20 text-[#e5484d] font-medium border border-[#e5484d]/40">Excursion Alert</span>
            ) : (
              <span className="badge badge-sm bg-emerald-500/20 text-emerald-300 font-medium border border-emerald-500/30">Normal</span>
            )}
          </div>
          <div className="w-full bg-[#1a1e28] rounded-full h-2.5 overflow-hidden border border-white/[0.08]">
            <div
              className={`h-2.5 rounded-full transition-all duration-500 ${tempExcursion ? 'bg-[#e5484d]' : 'bg-[#00D6B4]'}`}
              style={{ width: `${Math.min(Math.max((liveTemp / 15) * 100, 5), 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] font-mono text-[#a3a9b8]">
            <span>0°C Min</span>
            <span>Live Telemetry</span>
            <span>15°C Max</span>
          </div>
        </div>

        <div className="card bg-[#11141c] border border-white/[0.08] shadow-sm rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#a3a9b8] flex items-center gap-1.5">
              <Droplets className="h-4 w-4 text-[#00D6B4]" /> Storage relative humidity
            </span>
            <div className="flex items-center gap-2">
              <span className={`inline-block h-2 w-2 rounded-full ${wsConnected ? 'bg-emerald-400' : 'bg-[#a3a9b8]'}`} title={wsConnected ? 'WebSocket Live' : 'Disconnected'} />
              <span className="text-xs font-mono tabular-nums text-[#00D6B4]">Optimal: 35% - 60%</span>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tabular-nums text-[#eef0f5]">{liveHumidity.toFixed(0)}%</span>
            <span className="badge badge-sm bg-emerald-500/20 text-emerald-300 font-medium border border-emerald-500/30">Stable</span>
          </div>
          <div className="w-full bg-[#1a1e28] rounded-full h-2.5 overflow-hidden border border-white/[0.08]">
            <div
              className="bg-[#00D6B4] h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(Math.max(liveHumidity, 5), 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] font-mono text-[#a3a9b8]">
            <span>20% Min</span>
            <span>Live Telemetry</span>
            <span>80% Max</span>
          </div>
        </div>
      </div>
    </div>
  );
}

