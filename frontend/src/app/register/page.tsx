'use client';
import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, UserPlus } from 'lucide-react';
import { API } from '@/lib/api';
import Link from 'next/link';

export default function RegisterPage() {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', aadhaar: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await API.post('/auth/register', formData);
      login(res.token, res.user);
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 py-12 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.03)_1px,transparent_1px)] bg-[size:44px_44px]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/3 rounded-full blur-[120px]" />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand */}
        <div className="mb-8 flex flex-col items-center">
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl mb-4 shadow-xl">
            <Shield className="h-8 w-8 text-gold" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">GovConnect</h1>
          <p className="text-slate-500 text-xs mt-1">Citizen Identity Registration</p>
        </div>

        {/* Form Card */}
        <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-2xl">
          <CardHeader className="border-b border-slate-850 pb-4">
            <CardTitle className="text-base text-white font-bold flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-gold" /> Create Account
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">Full Name</label>
                <input
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  required
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-gold/40 transition"
                  placeholder="Raj Kumar"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  required
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-gold/40 transition"
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">Password</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                  required
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-gold/40 transition"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">Aadhaar ID (Demo)</label>
                <input
                  value={formData.aadhaar}
                  onChange={e => setFormData({...formData, aadhaar: e.target.value})}
                  required
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-gold/40 transition font-mono"
                  placeholder="1234-5678-9012"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">Phone Number</label>
                <input
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  required
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-gold/40 transition font-mono"
                  placeholder="+91 98765 43210"
                />
              </div>

              {error && (
                <p className="text-xs text-rose-400 bg-rose-950/30 border border-rose-500/20 p-2.5 rounded-lg">{error}</p>
              )}

              <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-gold to-yellow-600 hover:from-yellow-500 hover:to-gold text-slate-950 font-bold py-2.5 rounded-lg border-0 shadow-lg shadow-gold/5 transition text-sm">
                {loading ? 'Creating Account...' : 'Register & Continue'}
              </Button>
            </form>

            <div className="mt-5 text-center text-xs text-slate-500">
              Already have an account?{' '}
              <Link href="/login" className="text-gold hover:underline font-semibold">Sign in here</Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
