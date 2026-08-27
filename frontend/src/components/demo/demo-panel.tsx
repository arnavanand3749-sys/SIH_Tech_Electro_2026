'use client';
import { useState } from 'react';
import {
  Settings,
  RefreshCw,
  AlertTriangle,
  Play,
  User,
  Landmark,
  ShieldCheck,
  Sparkles,
  X,
  ChevronRight,
  Check,
  Activity,
  Layers,
  ArrowRight,
  ShieldAlert,
  Server
} from 'lucide-react';
import { Button } from '../ui/button';
import { API } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { useRouter, usePathname } from 'next/navigation';

export function DemoPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [isError, setIsError] = useState(false);
  const { user, login } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleAction = async (endpoint: string, successText: string, redirectPath?: string) => {
    setLoading(true);
    setStatusMsg('');
    setIsError(false);

    try {
      const res = await API.post(endpoint, {});
      const displayMsg = res.message || successText;
      setStatusMsg(displayMsg);

      setTimeout(() => {
        if (redirectPath) {
          router.push(redirectPath);
        } else if (res.applicationId) {
          router.push(`/application/${res.applicationId}`);
        } else {
          window.location.reload();
        }
        setStatusMsg('');
      }, 1200);
    } catch (e: any) {
      console.error(e);
      setStatusMsg(e.message || 'Simulation action failed');
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  const quickSwitch = async (role: 'CITIZEN' | 'OFFICER' | 'ADMIN') => {
    const creds = {
      CITIZEN: { email: 'raj.kumar@email.com', password: 'password123' },
      OFFICER: { email: 'officer@gov.in', password: 'password123' },
      ADMIN: { email: 'admin@gov.in', password: 'password123' }
    };
    setLoading(true);
    setIsError(false);

    try {
      const res = await API.post('/auth/login', creds[role]);
      login(res.token, res.user);
      setStatusMsg(`Switched role to: ${role}`);
      setTimeout(() => {
        setStatusMsg('');
        setIsOpen(false);
      }, 700);
    } catch (e: any) {
      setStatusMsg(e.message || 'Role switch failed');
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 font-sans">
      {isOpen && (
        <div className="bg-slate-950/95 backdrop-blur-2xl border border-slate-800 text-slate-100 rounded-3xl shadow-2xl p-5 mb-3 w-88 sm:w-96 animate-in fade-in slide-in-from-bottom-5 duration-200 border-gold/30">
          {/* Header */}
          <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-850">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-gold/20 rounded-xl text-gold shadow-sm">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-black text-sm text-white flex items-center gap-1.5">
                  Live Simulation Hub <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </h3>
                <p className="text-[10px] text-slate-400">Department Interoperability & Failure Simulation</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-slate-900 transition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Toast message alert */}
          {statusMsg && (
            <div
              className={`mb-3.5 p-3 rounded-xl text-xs font-bold flex items-center gap-2 animate-in fade-in duration-200 ${
                isError
                  ? 'bg-rose-950/40 border border-rose-500/30 text-rose-300'
                  : 'bg-gold/15 border border-gold/40 text-gold shadow-sm'
              }`}
            >
              {isError ? <AlertTriangle className="h-4 w-4 text-rose-400 flex-shrink-0" /> : <Check className="h-4 w-4 text-gold flex-shrink-0" />}
              <span className="leading-tight">{statusMsg}</span>
            </div>
          )}

          {/* 1-Click Role Switcher */}
          <div className="mb-4">
            <label className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400 block mb-2">
              1-Click Role Perspective
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => quickSwitch('CITIZEN')}
                disabled={loading}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition active:scale-95 text-center ${
                  user?.role === 'CITIZEN'
                    ? 'bg-gold text-slate-950 border-gold shadow-md font-extrabold'
                    : 'bg-slate-900 border-slate-800 hover:border-gold/40 hover:bg-slate-850 text-slate-300'
                }`}
              >
                <User className={`h-4 w-4 ${user?.role === 'CITIZEN' ? 'text-slate-950' : 'text-gold'}`} />
                <span className="text-[11px] font-bold">Citizen</span>
                <span className="text-[8px] opacity-70 font-mono leading-none">Raj Kumar</span>
              </button>

              <button
                type="button"
                onClick={() => quickSwitch('OFFICER')}
                disabled={loading}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition active:scale-95 text-center ${
                  user?.role === 'OFFICER'
                    ? 'bg-gold text-slate-950 border-gold shadow-md font-extrabold'
                    : 'bg-slate-900 border-slate-800 hover:border-gold/40 hover:bg-slate-850 text-slate-300'
                }`}
              >
                <Landmark className={`h-4 w-4 ${user?.role === 'OFFICER' ? 'text-slate-950' : 'text-gold'}`} />
                <span className="text-[11px] font-bold">Officer</span>
                <span className="text-[8px] opacity-70 font-mono leading-none">Verifier</span>
              </button>

              <button
                type="button"
                onClick={() => quickSwitch('ADMIN')}
                disabled={loading}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition active:scale-95 text-center ${
                  user?.role === 'ADMIN'
                    ? 'bg-gold text-slate-950 border-gold shadow-md font-extrabold'
                    : 'bg-slate-900 border-slate-800 hover:border-gold/40 hover:bg-slate-850 text-slate-300'
                }`}
              >
                <ShieldCheck className={`h-4 w-4 ${user?.role === 'ADMIN' ? 'text-slate-950' : 'text-gold'}`} />
                <span className="text-[11px] font-bold">Admin</span>
                <span className="text-[8px] opacity-70 font-mono leading-none">Telemetry</span>
              </button>
            </div>
          </div>

          {/* Interactive Simulation Scenarios */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400 block mb-1">
              Live Interactive Scenarios
            </label>

            {/* Scenario 1: Run Full Scholarship E2E Flow */}
            <button
              type="button"
              onClick={() => handleAction('/demo/run-scholarship', 'Starting live scholarship verification...')}
              disabled={loading}
              className="w-full p-2.5 bg-gradient-to-r from-gold via-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-gold text-slate-950 font-black rounded-xl text-xs flex items-center justify-between shadow-md transition active:scale-[0.98]"
            >
              <span className="flex items-center gap-2">
                <Play className="h-3.5 w-3.5 fill-slate-950 text-slate-950" />
                <span>Trigger E2E Verification Flow</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            {/* Scenario 2: Simulate Bank Outage / Circuit Breaker */}
            <button
              type="button"
              onClick={() => handleAction('/demo/simulate-failure', 'Toggled Bank API Outage Status')}
              disabled={loading}
              className="w-full p-2.5 bg-rose-950/40 hover:bg-rose-900/50 border border-rose-500/30 text-rose-300 font-bold rounded-xl text-xs flex items-center justify-between transition active:scale-[0.98]"
            >
              <span className="flex items-center gap-2">
                <Server className="h-3.5 w-3.5 text-rose-400" />
                <span>Simulate Bank Outage (Circuit-Breaker)</span>
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-rose-400" />
            </button>

            {/* Scenario 3: Clean Database Reset */}
            <button
              type="button"
              onClick={() => handleAction('/demo/reset', 'Database reset to clean 29-scheme seed state')}
              disabled={loading}
              className="w-full p-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 font-bold rounded-xl text-xs flex items-center justify-between transition active:scale-[0.98]"
            >
              <span className="flex items-center gap-2">
                <RefreshCw className={`h-3.5 w-3.5 text-slate-400 ${loading ? 'animate-spin' : ''}`} />
                <span>Reset DB to Clean Seed State</span>
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
            </button>
          </div>
        </div>
      )}

      {/* Glowing Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-r from-gold via-yellow-500 to-amber-500 text-slate-950 p-3.5 rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 font-black text-xs border border-gold/40"
        title="Open Live Demo Control Hub"
      >
        <Sparkles className="h-5 w-5 text-slate-950 animate-spin" />
        <span className="hidden sm:inline font-black uppercase tracking-wider text-[11px]">
          Demo Controls
        </span>
      </button>
    </div>
  );
}
