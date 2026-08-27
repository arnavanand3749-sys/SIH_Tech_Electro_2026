'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { API } from '@/lib/api';
import { HeartPulse, Shield, Sparkles, CheckCircle2, ArrowRight, Activity, Hospital } from 'lucide-react';
import Link from 'next/link';

export default function ApplyAyushmanPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [familyMembers, setFamilyMembers] = useState('4');
  const [rationCardType, setRationCardType] = useState('BPL / Priority Household (PHH)');
  const [preExistingCondition, setPreExistingCondition] = useState('None');
  const [consentAgreed, setConsentAgreed] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const app = await API.post('/applications', {
        type: 'AYUSHMAN_BHARAT',
        submittedData: {
          scheme: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
          coverageRequested: '₹5,00,000 / year cashless',
          familyMembers,
          rationCardType,
          preExistingCondition,
          abhaConsentGranted: consentAgreed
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
          <div className="p-3 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl">
            <HeartPulse className="h-8 w-8 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                National Health Authority (NHA)
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-white mt-1">
              Ayushman Bharat (PM-JAY) Golden Card Application
            </h1>
            <p className="text-slate-400 text-xs mt-0.5">
              Cashless health protection of ₹5 Lakh per family per year for secondary and tertiary care hospitalization.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Interoperability Notice */}
          <div className="p-4 bg-slate-900 border border-emerald-500/30 rounded-2xl flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-bold text-white">Automated Cross-Department Verification</p>
              <p className="text-slate-400 mt-0.5 leading-relaxed">
                By submitting, GovConnect will query your <strong className="text-emerald-300">UIDAI Aadhaar</strong>, <strong className="text-emerald-300">SECC Socio-Economic Census</strong>, and <strong className="text-emerald-300">ABHA Health Authority</strong> databases automatically. No income or caste certificates need to be uploaded manually.
              </p>
            </div>
          </div>

          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850 pb-4">
              <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
                <Hospital className="h-4 w-4 text-emerald-400" /> Family & Beneficiary Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Family Size (Dependents)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={familyMembers}
                    onChange={(e) => setFamilyMembers(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-emerald-500/40"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Ration Card / SECC Category
                  </label>
                  <select
                    value={rationCardType}
                    onChange={(e) => setRationCardType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-emerald-500/40"
                  >
                    <option value="BPL / Priority Household (PHH)">BPL / Priority Household (PHH)</option>
                    <option value="Antyodaya Anna Yojana (AAY)">Antyodaya Anna Yojana (AAY)</option>
                    <option value="State Low-Income Registry">State Low-Income Registry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                  Pre-Existing Medical Conditions (Optional)
                </label>
                <input
                  type="text"
                  value={preExistingCondition}
                  onChange={(e) => setPreExistingCondition(e.target.value)}
                  placeholder="e.g. Hypertension, Diabetes, None"
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-emerald-500/40"
                />
              </div>

              {/* Consent check */}
              <div className="pt-2 border-t border-slate-850">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentAgreed}
                    onChange={(e) => setConsentAgreed(e.target.checked)}
                    className="mt-1 accent-emerald-500"
                    required
                  />
                  <span className="text-[11px] text-slate-400 leading-relaxed">
                    I authorize the National Health Authority (NHA) and GovConnect interoperability layer to securely query my Aadhaar identity, ABHA digital records, and SECC income registry under DPDP guidelines.
                  </span>
                </label>
              </div>
            </CardContent>
          </Card>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black py-3 rounded-xl shadow-lg border-0 text-sm flex items-center justify-center gap-2"
          >
            {loading ? 'Submitting & Launching Verifications...' : 'Submit Ayushman Application'}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}
