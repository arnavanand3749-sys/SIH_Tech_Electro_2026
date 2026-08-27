'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { API } from '@/lib/api';
import { Flame, Sparkles, ArrowRight, Home as HomeIcon, Fuel, ShieldCheck } from 'lucide-react';

export default function ApplyUjjwalaPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [omcDistributor, setOmcDistributor] = useState('Indane (Indian Oil Corporation Ltd)');
  const [rationCardNumber, setRationCardNumber] = useState('RC-KA-092-192841');
  const [cylinderSize, setCylinderSize] = useState('14.2 KG Domestic Cylinder');
  const [consentAgreed, setConsentAgreed] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const app = await API.post('/applications', {
        type: 'PM_UYJAWALA',
        submittedData: {
          scheme: 'Pradhan Mantri Ujjwala Yojana (PMUY 2.0) Deposit-Free LPG Connection',
          omcDistributor,
          rationCardNumber,
          cylinderSize,
          socialConsentGranted: consentAgreed
        }
      });

      await API.post(`/applications/${app.id}/submit`, {});
      router.push(`/application/${app.id}`);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto py-4">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="p-3 bg-orange-500/20 border border-orange-500/30 rounded-2xl">
            <Flame className="h-8 w-8 text-orange-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded">
                Ministry of Petroleum and Natural Gas
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-white mt-1">
              Pradhan Mantri Ujjwala Yojana 2.0
            </h1>
            <p className="text-slate-400 text-xs mt-0.5">
              Deposit-free LPG connection along with free first refill and stove for eligible low-income households.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Interop Notice */}
          <div className="p-4 bg-slate-900 border border-orange-500/30 rounded-2xl flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-bold text-white">Cross-OMC Deduplication & PDS Interoperability</p>
              <p className="text-slate-400 mt-0.5 leading-relaxed">
                GovConnect verifies your <strong className="text-orange-300">State Ration Card registry</strong> and performs instant deduplication across IOCL, BPCL, and HPCL gas registries to prevent duplicate connections.
              </p>
            </div>
          </div>

          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850 pb-4">
              <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
                <Fuel className="h-4 w-4 text-orange-400" /> LPG Connection & Distributor Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Preferred Gas Company (OMC)
                  </label>
                  <select
                    value={omcDistributor}
                    onChange={(e) => setOmcDistributor(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-orange-500/40"
                  >
                    <option value="Indane (Indian Oil Corporation Ltd)">Indane (Indian Oil Corporation Ltd)</option>
                    <option value="Bharat Gas (Bharat Petroleum)">Bharat Gas (Bharat Petroleum)</option>
                    <option value="HP Gas (Hindustan Petroleum)">HP Gas (Hindustan Petroleum)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    State BPL Ration Card Number
                  </label>
                  <input
                    type="text"
                    value={rationCardNumber}
                    onChange={(e) => setRationCardNumber(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-orange-500/40 font-mono"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                  Package Type
                </label>
                <select
                  value={cylinderSize}
                  onChange={(e) => setCylinderSize(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-orange-500/40"
                >
                  <option value="14.2 KG Domestic Cylinder">14.2 KG Standard Domestic Cylinder</option>
                  <option value="5.0 KG Double Cylinder Package">5.0 KG Double Cylinder Package</option>
                </select>
              </div>

              {/* Consent check */}
              <div className="pt-2 border-t border-slate-850">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentAgreed}
                    onChange={(e) => setConsentAgreed(e.target.checked)}
                    className="mt-1 accent-orange-500"
                    required
                  />
                  <span className="text-[11px] text-slate-400 leading-relaxed">
                    I grant consent to check my family ration card details and authorize OMC distributor deduplication for deposit-free connection under Ujjwala 2.0.
                  </span>
                </label>
              </div>
            </CardContent>
          </Card>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-black py-3 rounded-xl shadow-lg border-0 text-sm flex items-center justify-center gap-2"
          >
            {loading ? 'Performing Gas Registry Deduplication...' : 'Submit Ujjwala Connection Request'}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}
