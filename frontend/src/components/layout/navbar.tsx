'use client';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import {
  Shield,
  Bell,
  LogOut,
  User,
  Landmark,
  ShieldCheck,
  Clock,
  Globe,
  Building2,
  ChevronDown
} from 'lucide-react';
import { Button } from '../ui/button';
import { API } from '@/lib/api';
import { useEffect, useState } from 'react';
import { PlatformTourButton } from '../shared/guided-tour-modal';

export function Navbar() {
  const { user, login, logout } = useAuth();
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour12: true,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const switchRole = async (role: 'CITIZEN' | 'OFFICER' | 'ADMIN') => {
    const emails = {
      CITIZEN: 'raj.kumar@email.com',
      OFFICER: 'officer@gov.in',
      ADMIN: 'admin@gov.in'
    };
    try {
      const res = await API.post('/auth/login', {
        email: emails[role],
        password: 'password123'
      });
      login(res.token, res.user);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* ── National Tricolor Top Strip ── */}
      <div className="h-1 bg-gradient-to-r from-[#FF671F] via-[#FFFFFF] to-[#046A38]" />

      {/* ── Official Government Header Strip (Scrolling Ticker) ── */}
      <div className="bg-[#050A14] border-b border-[#14223A] py-1.5 flex items-center text-[11px] text-slate-300 font-medium overflow-hidden relative w-full">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#050A14] to-transparent z-10 hidden sm:block pointer-events-none"></div>
        
        <div className="flex whitespace-nowrap animate-marquee items-center w-max">
          {/* Content Block 1 */}
          <div className="flex items-center gap-8 px-8">
            <span className="text-white font-bold tracking-wide">🇮🇳 भारत सरकार | Government of India</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-200">इलेक्ट्रॉनिकी और सूचना प्रौद्योगिकी मंत्रालय | Ministry of Electronics & IT</span>
            <span className="text-slate-600">|</span>
            <span className="text-[#FF671F] font-bold flex items-center gap-1.5"><Clock className="h-3 w-3" /> IST {time || '12:00:00 PM'}</span>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400 font-bold tracking-widest">✆ TOLL-FREE HELPLINE: 1800-111-555</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">English / हिन्दी</span>
          </div>
          {/* Content Block 2 (Duplicate for seamless loop) */}
          <div className="flex items-center gap-8 px-8">
            <span className="text-white font-bold tracking-wide">🇮🇳 भारत सरकार | Government of India</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-200">इलेक्ट्रॉनिकी और सूचना प्रौद्योगिकी मंत्रालय | Ministry of Electronics & IT</span>
            <span className="text-slate-600">|</span>
            <span className="text-[#FF671F] font-bold flex items-center gap-1.5"><Clock className="h-3 w-3" /> IST {time || '12:00:00 PM'}</span>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400 font-bold tracking-widest">✆ TOLL-FREE HELPLINE: 1800-111-555</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">English / हिन्दी</span>
          </div>
        </div>

        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#050A14] to-transparent z-10 hidden sm:block pointer-events-none"></div>
      </div>

      {/* ── Main Government Navigation Bar ── */}
      <nav className="bg-[#0A1426] text-white h-16 border-b border-[#182845] flex items-center justify-between px-6 md:px-8">
        {/* Brand & National Identity */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="p-2 bg-[#0E1E38] border border-[#1E3A66] rounded-lg shadow-sm group-hover:border-blue-500 transition-colors">
            <Shield className="h-5 w-5 text-[#FF671F]" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-white">
                GovConnect
              </span>
              <span className="text-[8px] uppercase font-mono font-bold tracking-wider text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-1.5 py-0.2 rounded">
                National Gateway
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-normal leading-none hidden sm:block">
              National Federated Service Delivery Architecture
            </span>
          </div>
        </Link>

        {/* Role Perspective Switcher & Controls */}
        <div className="flex items-center gap-3">
          {/* Role Perspective Switcher Bar */}
          <div className="hidden md:flex items-center gap-1 bg-[#060D1A] border border-[#14223A] p-1 rounded-lg">
            <button
              onClick={() => switchRole('CITIZEN')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                user?.role === 'CITIZEN'
                  ? 'bg-[#1D4ED8] text-white shadow-sm font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-[#0E1A30]'
              }`}
            >
              <User className="h-3.5 w-3.5" /> Citizen Portal
            </button>
            <button
              onClick={() => switchRole('OFFICER')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                user?.role === 'OFFICER'
                  ? 'bg-[#1D4ED8] text-white shadow-sm font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-[#0E1A30]'
              }`}
            >
              <Landmark className="h-3.5 w-3.5" /> Officer Console
            </button>
            <button
              onClick={() => switchRole('ADMIN')}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                user?.role === 'ADMIN'
                  ? 'bg-[#1D4ED8] text-white shadow-sm font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-[#0E1A30]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" /> Admin Telemetry
            </button>
          </div>

          {/* Interactive Guided Tour Button */}
          <PlatformTourButton role={(user?.role as any) || 'CITIZEN'} />

          {user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/notifications"
                className="p-2 bg-[#0E1A30] border border-[#182845] hover:border-[#2D4A77] rounded-lg text-slate-300 hover:text-white transition relative shadow-sm"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-[#FF671F] rounded-full" />
              </Link>

              <div className="flex items-center gap-2 pl-2 border-l border-[#182845]">
                <div className="h-8 w-8 bg-[#162A4D] border border-[#234273] rounded-lg flex items-center justify-center text-white font-bold text-xs">
                  {user.name ? user.name.charAt(0) : 'U'}
                </div>
                <div className="hidden lg:flex flex-col text-left">
                  <span className="text-xs font-bold text-white leading-tight">{user.name}</span>
                  <span className="text-[9px] text-slate-400 font-mono leading-tight">{user.role}</span>
                </div>
              </div>

              <Button
                size="sm"
                onClick={logout}
                className="bg-[#0E1A30] hover:bg-[#16294A] border border-[#182845] text-slate-300 hover:text-rose-400 text-xs py-1.5 px-2.5 rounded-lg ml-1 shadow-sm cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button size="sm" className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-xs py-1.5 px-3 rounded-lg cursor-pointer">
                  Sign In
                </Button>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
