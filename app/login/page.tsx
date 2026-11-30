'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  loginUser,
  registerUser,
  web3LoginUser,
  forgotPassword,
  resetPassword,
} from '@/lib/api';
import { connectMetaMask, signAttestationMessage } from '@/lib/web3';
import { PharmaTraceLogo } from '@/components/logo';
import {
  ShieldCheck,
  Mail,
  KeyRound,
  Wallet,
  ArrowRight,
  UserCheck,
  Building2,
  Truck,
  Store,
  FileCheck2,
  Lock,
  Search,
  User,
  Eye,
  EyeOff,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';

interface StakeholderPersona {
  role: string;
  name: string;
  org: string;
  email: string;
  icon: any;
  color: string;
  badge: string;
  desc: string;
}

const DEMO_PERSONAS: StakeholderPersona[] = [
  {
    role: 'MANUFACTURER',
    name: 'Novartis Production Lead',
    org: 'Novartis Global',
    email: 'manufacturer@pharma.com',
    icon: Building2,
    color: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    badge: 'bg-blue-500/20 text-blue-300',
    desc: 'Register drug batches, release serials, initiate custody pipeline',
  },
  {
    role: 'DISTRIBUTOR',
    name: 'DHL Cold-Chain Fleet',
    org: 'DHL Healthcare Logistics',
    email: 'distributor@pharma.com',
    icon: Truck,
    color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    badge: 'bg-amber-500/20 text-amber-300',
    desc: 'Receive consignments, monitor IoT reefer telemetry, dispatch to pharmacy',
  },
  {
    role: 'PHARMACY',
    name: 'CVS Central Hospital',
    org: 'CVS Health Care',
    email: 'pharmacy@pharma.com',
    icon: Store,
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    badge: 'bg-emerald-500/20 text-emerald-300',
    desc: 'Inbound inspection, 2-of-2 multi-sig narcotics prescription dispensing',
  },
  {
    role: 'REGULATOR',
    name: 'FDA Drug Inspector',
    org: 'Food and Drug Administration',
    email: 'regulator@pharma.com',
    icon: FileCheck2,
    color: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
    badge: 'bg-rose-500/20 text-rose-300',
    desc: 'Audit batches, certify Quality Checks, audit smart contract Merkle roots',
  },
  {
    role: 'ADMIN',
    name: 'System Administrator',
    org: 'PharmaTrace Governance',
    email: 'admin@pharma.com',
    icon: Lock,
    color: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    badge: 'bg-purple-500/20 text-purple-300',
    desc: 'Full RBAC superuser, system health monitoring, ledger anchoring',
  },
  {
    role: 'CUSTOMER',
    name: 'Mir Eashan Zaman',
    org: 'Public Consumer / Patient',
    email: 'customer@pharma.com',
    icon: User,
    color: 'text-teal-400 bg-teal-500/10 border-teal-500/30',
    badge: 'bg-teal-500/20 text-teal-300',
    desc: 'View personal medicine certificates and authenticity records',
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('MANUFACTURER');
  const [organization, setOrganization] = useState('');
  const [invitationToken, setInvitationToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [forgotStep, setForgotStep] = useState<1 | 2>(1);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotOtp, setForgotOtp] = useState('');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [previewOtp, setPreviewOtp] = useState('');

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      if (isRegister) {
        await registerUser({
          email,
          password,
          fullName,
          role,
          organization,
          invitationToken: invitationToken.trim() || undefined,
        });
      } else {
        await loginUser({ email, password });
      }
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Authentication failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handlePersonaLogin = async (persona: StakeholderPersona) => {
    setError('');
    setSuccessMessage('');
    setLoading(true);
    try {
      await loginUser({
        email: persona.email,
        password: '123456',
      });
      router.push('/dashboard');
    } catch (err: any) {
      setError(`Login failed for ${persona.email}. Ensure backend is running.`);
    } finally {
      setLoading(false);
    }
  };

  const handleWeb3Login = async () => {
    setError('');
    setSuccessMessage('');
    setLoading(true);
    try {
      const address = await connectMetaMask();
      if (!address) {
        setLoading(false);
        return;
      }

      const timestamp = new Date().toISOString();
      const message = `Sign this message to authenticate with PharmaTrace-ES Web3:\nWallet: ${address}\nTimestamp: ${timestamp}`;

      const signResult = await signAttestationMessage(message);
      if (!signResult) {
        setError('Signature rejected.');
        setLoading(false);
        return;
      }

      await web3LoginUser({
        walletAddress: address,
        signature: signResult.signature,
        message,
        role,
        organization: organization || 'Web3 Verified Participant',
      });

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Web3 login failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      const res = await forgotPassword(forgotEmail);
      setSuccessMessage(res.message || 'OTP verification code dispatched via mailer.');
      if (res.previewOtp) {
        setPreviewOtp(res.previewOtp);
      }
      setForgotStep(2);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to dispatch verification code. Please check email address.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      const res = await resetPassword({
        email: forgotEmail,
        otp: forgotOtp,
        newPassword: forgotNewPassword,
      });
      setSuccessMessage(res.message || 'Password reset successfully. Please sign in with your new password.');
      setIsForgotPassword(false);
      setForgotStep(1);
      setForgotOtp('');
      setForgotNewPassword('');
      setPreviewOtp('');
      setPassword('');
      setEmail(forgotEmail);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to reset password. Please check OTP code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] flex flex-col justify-center items-center px-4 py-12 font-sans">
      <div className="w-full max-w-4xl space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center">
            <PharmaTraceLogo size="xl" />
          </div>
          <h2 className="text-3xl font-medium tracking-tight text-[#eef0f5]">
            {isForgotPassword
              ? 'Recover Enterprise Credentials'
              : isRegister
              ? 'Register Enterprise Facility'
              : 'Enterprise Supply Chain Sign In'}
          </h2>
          <p className="text-sm text-[#a3a9b8] max-w-lg mx-auto">
            {isForgotPassword
              ? 'SHA-256 authenticated one-time verification codes sent via mailer for secure credential recovery.'
              : 'PharmaTrace-ES enforces strict role-based access control (RBAC). Certified stakeholders log in to record events and sign on-chain attestations.'}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#1a1e28] border border-[#00D6B4]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-[#00D6B4]/15 text-[#00D6B4] flex items-center justify-center shrink-0">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#eef0f5] flex flex-wrap items-center gap-2">
                <span>Enterprise Dashboard Authentication Required</span>
                <span className="badge badge-xs bg-[#00D6B4] text-[#0b0d14] font-bold border-none">RBAC Protected</span>
              </div>
              <div className="text-[11px] text-[#a3a9b8] mt-0.5">
                The Enterprise Dashboard manages batch registration, IoT telemetrics, and attestation signing. Select any 1-Click Stakeholder Persona below or sign in to access the Dashboard.
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#1a1e28] border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-[#00D6B4]/15 text-[#00D6B4] flex items-center justify-center shrink-0">
              <Search className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#eef0f5]">Are you a Patient, Doctor, or Consumer?</div>
              <div className="text-[11px] text-[#a3a9b8]">
                You do NOT need to sign in to verify medicine authenticity, batch expiry, or cold-chain storage.
              </div>
            </div>
          </div>
          <Link
            href="/verify"
            className="btn btn-sm bg-[#00D6B4] hover:bg-[#00b89a] text-[#0b0d14] border-none rounded-xl font-bold text-xs shrink-0"
          >
            Go to Public Verification &rarr;
          </Link>
        </div>

        {error && (
          <div className="alert alert-error text-xs rounded-xl shadow-sm text-[#0b0d14] bg-[#e5484d] border-none font-bold">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="p-3 bg-[#4cc38a]/20 border border-[#4cc38a]/40 rounded-xl text-xs font-semibold text-[#4cc38a] flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {!isRegister && !isForgotPassword && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#a3a9b8]">
                Select your stakeholder persona (one-click access)
              </span>
              <span className="text-xs text-[#00D6B4] font-mono">Demo accounts ready</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {DEMO_PERSONAS.map((p) => {
                const IconComponent = p.icon;
                return (
                  <button
                    key={p.role}
                    type="button"
                    onClick={() => handlePersonaLogin(p)}
                    disabled={loading}
                    className={`text-left p-4 rounded-2xl border transition-colors hover:border-[#00D6B4]/60 flex flex-col justify-between ${p.color} hover:bg-slate-800/40`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`badge badge-xs font-medium py-1 px-2 rounded-full border-none ${p.badge}`}>
                          {p.role}
                        </span>
                        <IconComponent className="h-4 w-4 opacity-80" />
                      </div>
                      <h4 className="text-sm font-semibold text-[#eef0f5]">{p.name}</h4>
                      <p className="text-xs text-[#a3a9b8] mb-1.5">{p.org}</p>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{p.desc}</p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-700/50 flex items-center justify-between text-xs font-medium text-[#00D6B4]">
                      <span>Sign in as {p.role}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="card bg-[#11141c] border border-white/[0.08] rounded-2xl p-6 shadow-sm space-y-5 max-w-md mx-auto w-full">
          {isForgotPassword ? (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-sm font-bold text-[#eef0f5]">
                  {forgotStep === 1 ? 'Reset Account Password' : 'Enter One-Time Password (OTP)'}
                </h3>
                <p className="text-[11px] text-[#a3a9b8] mt-1">
                  {forgotStep === 1
                    ? 'Enter your registered email address to receive a 6-digit OTP code.'
                    : `Enter the 6-digit code sent to ${forgotEmail} and your new password.`}
                </p>
              </div>

              {previewOtp && (
                <div className="p-3 bg-[#00D6B4]/15 border border-[#00D6B4]/40 rounded-xl text-xs font-mono text-[#00D6B4] flex items-center justify-between">
                  <span>Demo Verification Code:</span>
                  <span className="font-bold text-sm tracking-widest bg-[#0b0d14] px-2 py-0.5 rounded-lg border border-[#00D6B4]/30">
                    {previewOtp}
                  </span>
                </div>
              )}

              {forgotStep === 1 ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label htmlFor="forgot-email" className="text-xs text-[#a3a9b8] font-semibold block mb-1">Registered Email Address</label>
                    <div className="relative">
                      <input
                        id="forgot-email"
                        aria-label="Registered Email Address"
                        type="email"
                        required
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        className="input input-bordered w-full bg-[#1a1e28] border-white/[0.08] rounded-xl pl-10 pr-4 py-2 text-xs text-[#eef0f5] focus:border-[#00D6B4]"
                      />
                      <Mail className="h-4 w-4 text-[#a3a9b8] absolute left-3.5 top-3" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn bg-[#00D6B4] hover:bg-[#00b89a] text-[#0b0d14] border-none w-full py-3 rounded-xl font-medium text-xs transition shadow-sm flex items-center justify-center gap-1.5"
                  >
                    {loading ? 'Dispatching OTP...' : 'Send Verification OTP'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleResetPassword} className="space-y-4">
                  <div>
                    <label htmlFor="forgot-otp" className="text-xs text-[#a3a9b8] font-semibold block mb-1">6-Digit Verification Code</label>
                    <input
                      id="forgot-otp"
                      aria-label="6-Digit Verification Code"
                      type="text"
                      required
                      maxLength={6}
                      value={forgotOtp}
                      onChange={(e) => setForgotOtp(e.target.value.replace(/\D/g, ''))}
                      placeholder="Enter your 6-digit verification code"
                      className="input input-bordered w-full bg-[#1a1e28] border-white/[0.08] rounded-xl px-4 py-2 text-center font-mono text-base tracking-widest text-[#00D6B4] focus:border-[#00D6B4]"
                    />
                  </div>

                  <div>
                    <label htmlFor="forgot-new-password" className="text-xs text-[#a3a9b8] font-semibold block mb-1">New Password</label>
                    <div className="relative">
                      <input
                        id="forgot-new-password"
                        aria-label="New Password"
                        type={showResetPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={forgotNewPassword}
                        onChange={(e) => setForgotNewPassword(e.target.value)}
                        placeholder="Enter your new password (min. 6 characters)"
                        className="input input-bordered w-full bg-[#1a1e28] border-white/[0.08] rounded-xl pl-10 pr-10 py-2 text-xs text-[#eef0f5] focus:border-[#00D6B4]"
                      />
                      <KeyRound className="h-4 w-4 text-[#a3a9b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <button
                        type="button"
                        onClick={() => setShowResetPassword(!showResetPassword)}
                        aria-label={showResetPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a3a9b8] hover:text-[#00D6B4] p-1 rounded-md"
                        title={showResetPassword ? 'Hide password' : 'Show password'}
                      >
                        {showResetPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn bg-[#00D6B4] hover:bg-[#00b89a] text-[#0b0d14] border-none w-full py-3 rounded-xl font-medium text-xs transition shadow-sm flex items-center justify-center gap-1.5"
                  >
                    {loading ? 'Verifying...' : 'Verify OTP & Reset Password'}
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                </form>
              )}

              <div className="text-center pt-2 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotPassword(false);
                    setForgotStep(1);
                    setError('');
                  }}
                  className="text-xs text-[#00D6B4] font-bold hover:underline flex items-center justify-center gap-1.5 mx-auto"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Return to Sign In
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="text-center">
                <h3 className="text-sm font-bold text-[#eef0f5]">
                  {isRegister ? 'Register Custom Organization' : 'Or Custom Credentials Login'}
                </h3>
                <p className="text-[11px] text-[#a3a9b8]">
                  {isRegister ? 'Create an authorized supply chain account' : 'Sign in with your email or Web3 wallet'}
                </p>
              </div>

              <form onSubmit={handleEmailAuth} className="space-y-4">
                {isRegister && (
                  <div>
                    <label htmlFor="register-fullname" className="text-xs text-[#a3a9b8] font-semibold block mb-1">Full Name</label>
                    <div className="relative">
                      <input
                        id="register-fullname"
                        aria-label="Full Name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your name"
                        className="input input-bordered w-full bg-[#1a1e28] border-white/[0.08] rounded-xl pl-10 pr-4 py-2 text-xs text-[#eef0f5] focus:border-[#00D6B4]"
                      />
                      <UserCheck className="h-4 w-4 text-[#a3a9b8] absolute left-3.5 top-3" />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="text-xs text-[#a3a9b8] font-semibold block mb-1">Email Address</label>
                  <div className="relative">
                    <input
                      id="auth-email"
                      aria-label="Email Address"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="input input-bordered w-full bg-[#1a1e28] border-white/[0.08] rounded-xl pl-10 pr-4 py-2 text-xs text-[#eef0f5] focus:border-[#00D6B4]"
                    />
                    <Mail className="h-4 w-4 text-[#a3a9b8] absolute left-3.5 top-3" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="auth-password" className="text-xs text-[#a3a9b8] font-semibold block">Password</label>
                    {!isRegister && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsForgotPassword(true);
                          setForgotEmail(email);
                          setError('');
                          setSuccessMessage('');
                        }}
                        className="text-[11px] text-[#00D6B4] hover:underline font-semibold"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      id="auth-password"
                      aria-label="Password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="input input-bordered w-full bg-[#1a1e28] border-white/[0.08] rounded-xl pl-10 pr-10 py-2 text-xs text-[#eef0f5] focus:border-[#00D6B4]"
                    />
                    <KeyRound className="h-4 w-4 text-[#a3a9b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a3a9b8] hover:text-[#00D6B4] p-1 rounded-md"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {isRegister && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="auth-role" className="text-xs text-[#a3a9b8] font-semibold block mb-1">Supply Chain Role</label>
                        <select
                          id="auth-role"
                          aria-label="Supply Chain Role"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          className="select select-bordered w-full bg-[#1a1e28] border-white/[0.08] rounded-xl text-xs text-[#eef0f5]"
                        >
                          <option value="MANUFACTURER">MANUFACTURER</option>
                          <option value="DISTRIBUTOR">DISTRIBUTOR</option>
                          <option value="PHARMACY">PHARMACY</option>
                          <option value="REGULATOR">REGULATOR</option>
                          <option value="CUSTOMER">CUSTOMER</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="auth-organization" className="text-xs text-[#a3a9b8] font-semibold block mb-1">Organization</label>
                        <input
                          id="auth-organization"
                          aria-label="Organization"
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Enter your organization"
                          className="input input-bordered w-full bg-[#1a1e28] border-white/[0.08] rounded-xl px-3 py-2 text-xs text-[#eef0f5]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="auth-invitation-token" className="text-xs text-[#a3a9b8] font-semibold block mb-1">Enterprise Invitation Token (Optional)</label>
                      <div className="relative">
                        <input
                          id="auth-invitation-token"
                          aria-label="Enterprise Invitation Token (Optional)"
                          type="text"
                          value={invitationToken}
                          onChange={(e) => setInvitationToken(e.target.value)}
                          placeholder="Enter your invitation token (optional)"
                          className="input input-bordered w-full bg-[#1a1e28] border-white/[0.08] rounded-xl pl-10 pr-4 py-2 text-xs text-[#eef0f5] focus:border-[#00D6B4]"
                        />
                        <ShieldCheck className="h-4 w-4 text-[#a3a9b8] absolute left-3.5 top-3" />
                      </div>
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn bg-[#00D6B4] hover:bg-[#00b89a] text-[#0b0d14] border-none w-full py-3 rounded-xl font-medium text-xs transition shadow-sm flex items-center justify-center gap-1.5"
                >
                  {loading ? 'Processing...' : isRegister ? 'Register Facility' : 'Sign In With Email'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="divider text-xs text-[#a3a9b8] font-medium before:bg-[#1a1e28] after:bg-[#1a1e28]">
                Or authenticate with Web3
              </div>

              <button
                type="button"
                onClick={handleWeb3Login}
                disabled={loading}
                className="btn btn-outline border-white/[0.08] hover:bg-[#1a1e28] hover:border-[#00D6B4] text-[#eef0f5] w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2"
              >
                <Wallet className="h-4 w-4 text-[#00D6B4]" /> Connect MetaMask Signature
              </button>

              <div className="text-center text-xs text-[#a3a9b8] pt-2 border-t border-white/[0.08]">
                {isRegister ? (
                  <span>
                    Already registered?{' '}
                    <button
                      onClick={() => setIsRegister(false)}
                      className="text-[#00D6B4] font-bold hover:underline"
                    >
                      Return to Sign In
                    </button>
                  </span>
                ) : (
                  <span>
                    New pharmaceutical participant?{' '}
                    <button
                      onClick={() => setIsRegister(true)}
                      className="text-[#00D6B4] font-bold hover:underline"
                    >
                      Register Organization
                    </button>
                  </span>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
