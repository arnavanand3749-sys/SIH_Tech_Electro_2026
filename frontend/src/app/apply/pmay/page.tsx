'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { API } from '@/lib/api';
import { Home as HomeIcon, Sparkles, ArrowRight, Building, MapPin, IndianRupee } from 'lucide-react';

export default function ApplyPmayPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [targetCity, setTargetCity] = useState('Bangalore Urban');
  const [incomeGroup, setIncomeGroup] = useState('EWS (Economically Weaker Section - Up to ₹3 Lakhs)');
  const [ownsPuccaHouse, setOwnsPuccaHouse] = useState('No (Rented / Kutcha)');
  const [carpetAreaSqMt, setCarpetAreaSqMt] = useState('45');
  const [consentAgreed, setConsentAgreed] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const app = await API.post('/applications', {
        type: 'PMAY_HOUSING',
        submittedData: {
          scheme: 'Pradhan Mantri Awas Yojana (PMAY) Credit-Linked Subsidy Scheme',
          benefitTier: 'Interest subsidy up to ₹2.67 Lakhs on housing loan',
          targetCity,
          incomeGroup,
          ownsPuccaHouse: ownsPuccaHouse.startsWith('No'),
          carpetAreaSqMt: parseFloat(carpetAreaSqMt),
          housingConsentGranted: consentAgreed
        }
      });

      // Auto trigger workflow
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
          <div className="p-3 bg-blue-500/20 border border-blue-500/30 rounded-2xl">
            <HomeIcon className="h-8 w-8 text-blue-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                Ministry of Housing and Urban Affairs
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-white mt-1">
              Pradhan Mantri Awas Yojana (PMAY) Housing Subsidy
            </h1>
            <p className="text-slate-400 text-xs mt-0.5">
              Affordable pucca housing assistance with up to ₹2.67 Lakhs credit-linked interest subsidy.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Interop Notice */}
          <div className="p-4 bg-slate-900 border border-blue-500/30 rounded-2xl flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-bold text-white">Cross-Registry Property & Income Check</p>
              <p className="text-slate-400 mt-0.5 leading-relaxed">
                GovConnect cross-checks municipal property registries, <strong className="text-blue-300">Income Tax return tiers</strong>, and <strong className="text-blue-300">Bank home loan escrow details</strong> automatically to confirm no pucca house is currently owned.
              </p>
            </div>
          </div>

          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850 pb-4">
              <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
                <Building className="h-4 w-4 text-blue-400" /> Housing Preference & Eligibility
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Target City / Municipality
                  </label>
                  <input
                    type="text"
                    value={targetCity}
                    onChange={(e) => setTargetCity(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-blue-500/40"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Income Category
                  </label>
                  <select
                    value={incomeGroup}
                    onChange={(e) => setIncomeGroup(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-blue-500/40"
                  >
                    <option value="EWS (Economically Weaker Section - Up to ₹3 Lakhs)">EWS (Up to ₹3 Lakhs)</option>
                    <option value="LIG (Low Income Group - ₹3 to ₹6 Lakhs)">LIG (₹3 to ₹6 Lakhs)</option>
                    <option value="MIG-I (Middle Income Group - ₹6 to ₹12 Lakhs)">MIG-I (₹6 to ₹12 Lakhs)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Currently Own a Pucca House anywhere in India?
                  </label>
                  <select
                    value={ownsPuccaHouse}
                    onChange={(e) => setOwnsPuccaHouse(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-blue-500/40"
                  >
                    <option value="No (Rented / Kutcha)">No (Rented / Kutcha House)</option>
                    <option value="Yes (Owns Pucca House)">Yes (Owns Concrete House)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Target Carpet Area (Sq. Meters)
                  </label>
                  <input
                    type="number"
                    min="20"
                    max="150"
                    value={carpetAreaSqMt}
                    onChange={(e) => setCarpetAreaSqMt(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-blue-500/40"
                    required
                  />
                  <span className="text-[10px] text-slate-500 mt-1 block">EWS standard: Up to 60 sq.m</span>
                </div>
              </div>

              {/* Consent check */}
              <div className="pt-2 border-t border-slate-850">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentAgreed}
                    onChange={(e) => setConsentAgreed(e.target.checked)}
                    className="mt-1 accent-blue-500"
                    required
                  />
                  <span className="text-[11px] text-slate-400 leading-relaxed">
                    I grant consent to verify my property holdings, income tax tier, and home loan subsidy escrow account through the PMAY Unified Interoperability Fabric.
                  </span>
                </label>
              </div>
            </CardContent>
          </Card>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-black py-3 rounded-xl shadow-lg border-0 text-sm flex items-center justify-center gap-2"
          >
            {loading ? 'Validating Property Records & Submitting...' : 'Submit PMAY Subsidy Application'}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}
