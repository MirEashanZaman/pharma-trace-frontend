'use client';

import React, { useState, useEffect } from 'react';
import { Navigation } from '@/components/navigation';
import {
  Lock,
  Unlock,
  ShieldCheck,
  ShieldAlert,
  Coins,
  Activity,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Search,
  Scale,
  ArrowRight,
  TrendingDown,
  Building,
} from 'lucide-react';
import {
  depositStake,
  getCarrierAccount,
  lockShipmentBond,
  getShipmentBond,
  listShipmentBonds,
  resolveShipmentBond,
  unstakeCarrier,
  getCarrierIndemnity,
} from '@/lib/api';

export default function StakingPage() {
  const [carrierAddress, setCarrierAddress] = useState('0x70997970C51812dc3A010C7d01b50e0d17dc79C8');
  const [depositAmount, setDepositAmount] = useState('10000');
  const [unstakeAmount, setUnstakeAmount] = useState('2000');
  
  const [shipmentId, setShipmentId] = useState('SHIP-COLD-2026-08');
  const [bondAmount, setBondAmount] = useState('3000');
  const [manufacturerAddress, setManufacturerAddress] = useState('0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC');

  const [accountData, setAccountData] = useState<any>(null);
  const [bondsList, setBondsList] = useState<any[]>([]);
  const [selectedBond, setSelectedBond] = useState<any>(null);
  const [resolutionResult, setResolutionResult] = useState<any>(null);
  const [manufacturerIndemnity, setManufacturerIndemnity] = useState<number | null>(null);

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadAccountAndBonds = async (targetCarrier = carrierAddress) => {
    setLoading(true);
    setStatusMessage(null);
    try {
      const [acc, bonds] = await Promise.all([
        getCarrierAccount(targetCarrier.trim()).catch(() => null),
        listShipmentBonds({ carrierAddress: targetCarrier.trim() }).catch(() => []),
      ]);
      setAccountData(acc);
      setBondsList(Array.isArray(bonds) ? bonds : []);
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        message: err?.response?.data?.message || 'Failed to fetch carrier staking records',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccountAndBonds();
  }, []);

  const handleDeposit = async () => {
    setLoading(true);
    setStatusMessage(null);
    try {
      const result = await depositStake({
        carrierAddress: carrierAddress.trim(),
        amount: Number(depositAmount),
      });
      setStatusMessage({
        type: 'success',
        message: `Successfully deposited ${depositAmount} USDC collateral stake for carrier.`,
      });
      setAccountData(result);
      await loadAccountAndBonds();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        message: err?.response?.data?.message || 'Deposit failed',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUnstake = async () => {
    setLoading(true);
    setStatusMessage(null);
    try {
      const result = await unstakeCarrier({
        carrierAddress: carrierAddress.trim(),
        amount: Number(unstakeAmount),
      });
      setStatusMessage({
        type: 'success',
        message: `Successfully withdrawn ${unstakeAmount} USDC unlocked collateral stake.`,
      });
      setAccountData(result);
      await loadAccountAndBonds();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        message: err?.response?.data?.message || 'Unstake withdrawal failed',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLockBond = async () => {
    setLoading(true);
    setStatusMessage(null);
    try {
      const result = await lockShipmentBond({
        carrierAddress: carrierAddress.trim(),
        shipmentId: shipmentId.trim(),
        bondAmount: Number(bondAmount),
        manufacturerAddress: manufacturerAddress.trim(),
      });
      setStatusMessage({
        type: 'success',
        message: `Bond of ${bondAmount} USDC locked for shipment ${shipmentId}.`,
      });
      setSelectedBond(result);
      await loadAccountAndBonds();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        message: err?.response?.data?.message || 'Bond lock failed',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEvaluateBond = async (bondShipmentId: string, simulateFault = false) => {
    setLoading(true);
    setStatusMessage(null);
    try {
      const sensorClusters = [
        {
          checkpointId: 'CHK-BERLIN-REEFER',
          expectedTempRange: { min: 2, max: 8 },
          readings: [
            { sensorId: 'SNS-01', temperature: 4.5, humidity: 45, batteryLevel: 98, rssi: -60, signature: '0xabc1' },
            { sensorId: 'SNS-02', temperature: 4.8, humidity: 46, batteryLevel: 95, rssi: -62, signature: '0xabc2' },
            {
              sensorId: 'SNS-FAULT-03',
              temperature: simulateFault ? 15.2 : 4.4,
              humidity: 48,
              batteryLevel: 91,
              rssi: -68,
              signature: '0xabc3',
            },
          ],
        },
      ];

      const res = await resolveShipmentBond({
        shipmentId: bondShipmentId,
        sensorClusters,
        slashPercentage: simulateFault ? 100 : 0,
      });

      setResolutionResult(res);
      setStatusMessage({
        type: 'success',
        message: `Bond evaluation completed. Final Status: ${res.bond.status}.`,
      });
      await loadAccountAndBonds();
      const updatedBond = await getShipmentBond(bondShipmentId);
      setSelectedBond(updatedBond);
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        message: err?.response?.data?.message || 'Bond resolution failed',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIndemnity = async () => {
    try {
      const data = await getCarrierIndemnity(manufacturerAddress.trim());
      setManufacturerIndemnity(data.totalIndemnified);
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        message: err?.response?.data?.message || 'Indemnity check failed',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5]">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-[#11141c] border border-white/[0.08] rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="badge badge-sm bg-[#00D6B4]/15 text-[#00D6B4] border border-[#00D6B4]/30 font-mono font-medium">
                  PharmaStaking.sol
                </span>
                <span className="badge badge-sm bg-[#1a1e28] text-[#a3a9b8] border border-white/[0.08] font-mono font-medium">
                  SLA bond collateral
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#eef0f5] flex items-center gap-3">
                <Lock className="h-7 w-7 text-[#00D6B4]" />
                Carrier Collateral Staking & Bond Portal
              </h1>
              <p className="text-[#a3a9b8] text-sm mt-1 max-w-3xl">
                Cryptographic security deposits for cold-chain carriers. Automatic bond slashing triggers on consensus-verified
                temperature breaches, indemnifying manufacturers directly on-chain.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => loadAccountAndBonds()}
                disabled={loading}
                className="btn btn-sm bg-[#11141c] hover:bg-[#1a1e28] text-[#00D6B4] border border-white/[0.08] rounded-xl flex items-center gap-1.5"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                <span>Refresh Ledger</span>
              </button>
            </div>
          </div>
        </div>

        {statusMessage && (
          <div
            className={`p-4 rounded-xl border flex items-center gap-3 ${
              statusMessage.type === 'success'
                ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                : 'bg-rose-950/40 border-rose-500/50 text-rose-300'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
            ) : (
              <XCircle className="h-5 w-5 text-rose-400 shrink-0" />
            )}
            <span className="text-sm font-semibold">{statusMessage.message}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#1a1e28] border border-white/[0.08] rounded-xl p-5 min-w-0">
            <span className="text-xs text-[#a3a9b8] font-medium">Total staked collateral</span>
            <div className="text-2xl font-bold text-[#00D6B4] mt-1 font-mono tabular-nums truncate">
              {accountData?.totalStaked != null ? `${Number(accountData.totalStaked).toLocaleString()} USDC` : '0 USDC'}
            </div>
            <span className="text-xs text-[#a3a9b8] mt-1 block">ERC-20 Staked Balance</span>
          </div>

          <div className="bg-[#1a1e28] border border-white/[0.08] rounded-xl p-5 min-w-0">
            <span className="text-xs text-[#a3a9b8] font-medium">Active locked bonds</span>
            <div className="text-2xl font-bold text-amber-400 mt-1 font-mono tabular-nums truncate">
              {accountData?.lockedInBonds != null ? `${Number(accountData.lockedInBonds).toLocaleString()} USDC` : '0 USDC'}
            </div>
            <span className="text-xs text-[#a3a9b8] mt-1 block">Committed to Transit SLAs</span>
          </div>

          <div className="bg-[#1a1e28] border border-white/[0.08] rounded-xl p-5 min-w-0">
            <span className="text-xs text-[#a3a9b8] font-medium">Available capacity</span>
            <div className="text-2xl font-bold text-emerald-400 mt-1 font-mono tabular-nums truncate">
              {accountData ? `${(Number(accountData.totalStaked) - Number(accountData.lockedInBonds)).toLocaleString()} USDC` : '0 USDC'}
            </div>
            <span className="text-xs text-[#a3a9b8] mt-1 block">Free for New Shipments</span>
          </div>

          <div className="bg-[#1a1e28] border border-white/[0.08] rounded-xl p-5 min-w-0">
            <span className="text-xs text-[#a3a9b8] font-medium">Accreditation status</span>
            <div className="mt-2 flex items-center gap-2">
              <span
                className={`badge badge-sm font-medium ${
                  accountData?.isAccredited
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                }`}
              >
                {accountData?.isAccredited ? 'Accredited Carrier' : 'Unaccredited'}
              </span>
            </div>
            <span className="text-xs text-[#a3a9b8] mt-1 block font-mono tabular-nums truncate">
              Slashed: {accountData?.totalSlashed || 0} USDC
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#1a1e28] border border-white/[0.08] rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <h2 className="text-lg font-bold text-[#eef0f5] flex items-center gap-2">
                <Coins className="h-5 w-5 text-[#00D6B4]" />
                Carrier Collateral Liquidity Management
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="staking-carrier-address" className="text-xs font-semibold text-[#a3a9b8] block mb-1">Carrier Wallet Address</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="staking-carrier-address"
                    aria-label="Carrier Wallet Address"
                    type="text"
                    value={carrierAddress}
                    onChange={(e) => setCarrierAddress(e.target.value)}
                    placeholder="Enter carrier wallet address (0x...)"
                    className="input input-sm w-full bg-[#0b0d14] border-white/[0.08] text-[#eef0f5] font-mono text-xs rounded-xl"
                  />
                  <button
                    type="button"
                    aria-label="Query carrier staking account and bonds"
                    onClick={() => loadAccountAndBonds(carrierAddress)}
                    disabled={loading}
                    className="btn btn-sm bg-[#11141c] hover:bg-[#1a1e28] text-[#00D6B4] border border-white/[0.08] rounded-xl px-4 shrink-0 font-medium"
                  >
                    Query
                  </button>
                </div>
              </div>

              <div className="p-4 bg-[#0b0d14] rounded-xl border border-white/[0.08] space-y-3">
                <label htmlFor="staking-deposit-amount" className="text-xs font-medium text-[#00D6B4] block">
                  Deposit collateral stake
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="staking-deposit-amount"
                    aria-label="Deposit collateral stake amount"
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    placeholder="Enter stake amount (e.g. 10000)"
                    className="input input-sm w-full bg-[#1a1e28] border-white/[0.08] text-[#eef0f5] font-mono text-xs rounded-xl"
                  />
                  <button
                    type="button"
                    aria-label="Deposit collateral stake"
                    onClick={handleDeposit}
                    disabled={loading}
                    className="btn btn-sm bg-[#00D6B4] hover:bg-[#00b89a] text-[#0b0d14] border-none font-medium rounded-xl px-5 shrink-0"
                  >
                    Stake
                  </button>
                </div>
              </div>

              <div className="p-4 bg-[#0b0d14] rounded-xl border border-white/[0.08] space-y-3">
                <label htmlFor="staking-unstake-amount" className="text-xs font-medium text-amber-400 block">
                  Withdraw unlocked collateral
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="staking-unstake-amount"
                    aria-label="Withdraw unlocked collateral amount"
                    type="number"
                    value={unstakeAmount}
                    onChange={(e) => setUnstakeAmount(e.target.value)}
                    placeholder="Enter unstake amount (e.g. 2000)"
                    className="input input-sm w-full bg-[#1a1e28] border-white/[0.08] text-[#eef0f5] font-mono text-xs rounded-xl"
                  />
                  <button
                    type="button"
                    aria-label="Withdraw unlocked collateral"
                    onClick={handleUnstake}
                    disabled={loading}
                    className="btn btn-sm bg-amber-500 hover:bg-amber-600 text-[#0b0d14] border-none font-bold rounded-xl px-5 shrink-0"
                  >
                    Unstake
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1a1e28] border border-white/[0.08] rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <h2 className="text-lg font-bold text-[#eef0f5] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#00D6B4]" />
                Lock Shipment Cold-Chain Bond
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="staking-shipment-id" className="text-xs font-bold text-[#a3a9b8] block mb-1">Shipment Identifier</label>
                <input
                  id="staking-shipment-id"
                  aria-label="Shipment Identifier"
                  type="text"
                  value={shipmentId}
                  onChange={(e) => setShipmentId(e.target.value)}
                  placeholder="Enter shipment ID (e.g. SHIP-COLD-2026-08)"
                  className="input input-sm w-full bg-[#0b0d14] border-white/[0.08] text-[#eef0f5] font-mono text-xs rounded-xl"
                />
              </div>

              <div>
                <label htmlFor="staking-bond-amount" className="text-xs font-bold text-[#a3a9b8] block mb-1">Bond Requirement (USDC)</label>
                <input
                  id="staking-bond-amount"
                  aria-label="Bond Requirement in USDC"
                  type="number"
                  value={bondAmount}
                  onChange={(e) => setBondAmount(e.target.value)}
                  placeholder="Enter bond amount (e.g. 3000)"
                  className="input input-sm w-full bg-[#0b0d14] border-white/[0.08] text-[#eef0f5] font-mono text-xs rounded-xl"
                />
              </div>

              <div>
                <label htmlFor="staking-mfg-address" className="text-xs font-bold text-[#a3a9b8] block mb-1">Manufacturer (Indemnity Beneficiary)</label>
                <input
                  id="staking-mfg-address"
                  aria-label="Manufacturer Indemnity Beneficiary"
                  type="text"
                  value={manufacturerAddress}
                  onChange={(e) => setManufacturerAddress(e.target.value)}
                  placeholder="Enter manufacturer address (0x...)"
                  className="input input-sm w-full bg-[#0b0d14] border-white/[0.08] text-[#eef0f5] font-mono text-xs rounded-xl"
                />
              </div>

              <button
                type="button"
                aria-label="Lock collateral bond for shipment"
                onClick={handleLockBond}
                disabled={loading}
                className="btn btn-sm w-full bg-[#00D6B4] hover:bg-[#00b89a] text-[#0b0d14] border-none font-bold rounded-xl h-10 mt-2"
              >
                Lock Shipment Bond & Authorize Transit
              </button>
            </div>
          </div>
        </div>

        <div className="bg-[#1a1e28] border border-white/[0.08] rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div>
              <h2 className="text-lg font-bold text-[#eef0f5] flex items-center gap-2">
                <Activity className="h-5 w-5 text-[#00D6B4]" />
                Active Carrier Shipment Bonds
              </h2>
              <p className="text-xs text-[#a3a9b8] mt-0.5">
                Inspect live SLA bonds, evaluate checkpoint multi-sensor telemetry consensus, and settle or slash.
              </p>
            </div>
          </div>

          {bondsList.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-white/[0.08] rounded-xl">
              <Lock className="h-10 w-10 text-[#232734] mx-auto mb-2" />
              <p className="text-sm font-semibold text-[#a3a9b8]">No active shipment bonds for this carrier</p>
              <p className="text-xs text-[#a3a9b8] mt-1">Lock a new shipment bond above to initiate carrier SLA escrow.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table table-sm w-full text-xs">
                <thead>
                  <tr className="border-b border-white/[0.08] text-[#a3a9b8] whitespace-nowrap">
                    <th>Shipment ID</th>
                    <th>Bond Amount</th>
                    <th>Status</th>
                    <th>Manufacturer</th>
                    <th>Created At</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bondsList.map((bond) => (
                    <tr key={bond.shipmentId} className="border-b border-white/[0.08]/50 hover:bg-[#11141c]/40 whitespace-nowrap">
                      <td className="font-mono font-bold text-[#00D6B4]">{bond.shipmentId}</td>
                      <td className="font-mono">{bond.bondAmount} USDC</td>
                      <td>
                        <span
                          className={`badge badge-xs font-bold ${
                            bond.status === 'ACTIVE'
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                              : bond.status === 'RELEASED'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          }`}
                        >
                          {bond.status}
                        </span>
                      </td>
                      <td className="font-mono text-[#a3a9b8]">
                        {bond.manufacturerAddress.slice(0, 8)}...{bond.manufacturerAddress.slice(-6)}
                      </td>
                      <td className="text-[#a3a9b8]">{new Date(bond.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEvaluateBond(bond.shipmentId, false)}
                            disabled={loading || bond.status !== 'ACTIVE'}
                            className="btn btn-xs bg-emerald-600 hover:bg-emerald-700 text-[#eef0f5] border-none rounded-lg"
                          >
                            Release (Consensus OK)
                          </button>
                          <button
                            onClick={() => handleEvaluateBond(bond.shipmentId, true)}
                            disabled={loading || bond.status !== 'ACTIVE'}
                            className="btn btn-xs bg-rose-600 hover:bg-rose-700 text-[#eef0f5] border-none rounded-lg"
                          >
                            Slash (Fault Breach)
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bg-[#1a1e28] border border-white/[0.08] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <h2 className="text-lg font-bold text-[#eef0f5] flex items-center gap-2">
              <Building className="h-5 w-5 text-[#00D6B4]" />
              Manufacturer Indemnity Settlement Vault
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div className="md:col-span-2">
              <label htmlFor="staking-check-mfg-address" className="text-xs font-bold text-[#a3a9b8] block mb-1">Manufacturer Address</label>
              <input
                id="staking-check-mfg-address"
                aria-label="Manufacturer Address for Indemnity Payouts"
                type="text"
                value={manufacturerAddress}
                onChange={(e) => setManufacturerAddress(e.target.value)}
                placeholder="Enter manufacturer address (0x...)"
                className="input input-sm w-full bg-[#0b0d14] border-white/[0.08] text-[#eef0f5] font-mono text-xs rounded-xl"
              />
            </div>
            <div>
              <button
                type="button"
                aria-label="Query indemnity payouts for manufacturer"
                onClick={handleCheckIndemnity}
                className="btn btn-sm w-full bg-[#11141c] hover:bg-[#1a1e28] text-[#00D6B4] border border-white/[0.08] rounded-xl"
              >
                Query Indemnity Payouts
              </button>
            </div>
          </div>

          {manufacturerIndemnity != null && (
            <div className="p-4 bg-[#0b0d14] rounded-xl border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <span className="text-xs text-[#a3a9b8]">Total Indemnity Compensated to Manufacturer:</span>
              <span className="text-lg font-medium text-[#00D6B4] font-mono">
                {manufacturerIndemnity.toLocaleString()} USDC
              </span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
