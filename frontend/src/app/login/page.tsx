'use client';
import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, User, Landmark, ShieldCheck, Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { API } from '@/lib/api';
import Link from 'next/link';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await API.post('/auth/login', { email, password });
      login(res.token, res.user);
    } catch (err: any) {
      setError(err.message || 'Invalid credentials. Please reset database via Demo Controls if needed.');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (role: 'CITIZEN' | 'OFFICER' | 'ADMIN') => {
    const credentials = {
      CITIZEN: { email: 'raj.kumar@email.com', password: 'password123' },
      OFFICER: { email: 'officer@gov.in', password: 'password123' },
      ADMIN: { email: 'admin@gov.in', password: 'password123' }
    };
    const cred = credentials[role];
    setEmail(cred.email);
    setPassword(cred.password);
    setLoading(true);
    setError('');
    try {
      const res = await API.post('/auth/login', cred);
      login(res.token, res.user);
    } catch (err: any) {
      setError(err.message || 'Quick login failed. Try resetting the demo data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 relative font-sans overflow-hidden">
      {/* Background Grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40"></div>

      <div className="mb-8 flex flex-col items-center relative z-10">
        <Link href="/" className="flex flex-col items-center group">
          <div className="bg-gradient-to-br from-gold to-yellow-600 p-3 rounded-2xl shadow-xl group-hover:scale-105 transition mb-3">
            <Shield className="h-9 w-9 text-slate-950" />
          </div>
          <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-gold bg-clip-text text-transparent">
            GovConnect
          </h1>
          <p className="text-slate-500 text-xs mt-1 uppercase tracking-widest font-semibold">
            Government Interoperability Platform
          </p>
        </Link>
      </div>

      <Card className="w-full max-w-md bg-slate-900 border-slate-800 text-slate-100 relative z-10 shadow-2xl shadow-slate-950/80">
        <CardHeader className="space-y-1 pb-4 border-b border-slate-850">
          <CardTitle className="text-xl font-extrabold tracking-tight text-white flex items-center justify-between">
            <span>Sign In</span>
            <span className="text-[10px] uppercase font-bold text-gold bg-gold/10 border border-gold/30 px-2 py-0.5 rounded-full">
              Live Demo Ready
            </span>
          </CardTitle>
          <CardDescription className="text-slate-400 text-xs">
            1-Click role quick login below or enter your credentials.
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-6">
          {/* Quick 1-Click Role Login Buttons */}
          <div className="mb-6">
            <p className="text-[10px] text-gold uppercase tracking-widest font-extrabold mb-2.5 flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-gold" /> 1-Click Demo Logins:
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => quickLogin('CITIZEN')}
                disabled={loading}
                className="flex flex-col items-center justify-center p-3 bg-slate-950 border border-slate-800 hover:border-gold/50 rounded-xl hover:bg-slate-900 transition-all hover:scale-[1.02] active:scale-95 group shadow-sm text-center"
              >
                <div className="p-2 bg-slate-900 group-hover:bg-gold/20 rounded-lg transition mb-1.5">
                  <User className="h-5 w-5 text-slate-400 group-hover:text-gold transition" />
                </div>
                <span className="text-xs font-bold text-white group-hover:text-gold transition">Citizen</span>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5">Raj Kumar</span>
              </button>

              <button
                type="button"
                onClick={() => quickLogin('OFFICER')}
                disabled={loading}
                className="flex flex-col items-center justify-center p-3 bg-slate-950 border border-slate-800 hover:border-gold/50 rounded-xl hover:bg-slate-900 transition-all hover:scale-[1.02] active:scale-95 group shadow-sm text-center"
              >
                <div className="p-2 bg-slate-900 group-hover:bg-gold/20 rounded-lg transition mb-1.5">
                  <Landmark className="h-5 w-5 text-slate-400 group-hover:text-gold transition" />
                </div>
                <span className="text-xs font-bold text-white group-hover:text-gold transition">Officer</span>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5">Verifier</span>
              </button>

              <button
                type="button"
                onClick={() => quickLogin('ADMIN')}
                disabled={loading}
                className="flex flex-col items-center justify-center p-3 bg-slate-950 border border-slate-800 hover:border-gold/50 rounded-xl hover:bg-slate-900 transition-all hover:scale-[1.02] active:scale-95 group shadow-sm text-center"
              >
                <div className="p-2 bg-slate-900 group-hover:bg-gold/20 rounded-lg transition mb-1.5">
                  <ShieldCheck className="h-5 w-5 text-slate-400 group-hover:text-gold transition" />
                </div>
                <span className="text-xs font-bold text-white group-hover:text-gold transition">Admin</span>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5">Telemetry</span>
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center my-4">
            <div className="border-t border-slate-800 w-full"></div>
            <span className="bg-slate-900 px-3 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
              Or Manual Email
            </span>
            <div className="border-t border-slate-800 w-full"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-gold/50 transition text-xs"
                  placeholder="name@gov.in"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-gold/50 transition text-xs"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-950/40 border border-red-800/40 text-red-400 rounded-lg text-xs leading-relaxed">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-gold to-yellow-600 hover:from-yellow-500 hover:to-gold text-slate-950 font-extrabold py-2.5 rounded-lg shadow-lg border-0 transition-transform active:scale-[0.98] text-xs flex items-center justify-center gap-1.5"
            >
              {loading ? 'Authenticating...' : 'Sign In To Console'}{' '}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="mt-4 text-center">
            <Link href="/register" className="text-xs text-slate-400 hover:text-gold transition">
              New citizen? <span className="underline font-semibold">Register account</span>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
