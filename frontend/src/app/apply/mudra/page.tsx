'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { API } from '@/lib/api';
import { Briefcase, Sparkles, ArrowRight, Building, CreditCard, ShieldCheck } from 'lucide-react';

export default function ApplyMudraPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [businessName, setBusinessName] = useState('Kumar Tech & Fabrication Services');
  const [loanTier, setLoanTier] = useState('KISHORE (₹50,000 to ₹5,00,000)');
  const [requestedAmount, setRequestedAmount] = useState('350000');
  const [businessCategory, setBusinessCategory] = useState('MANUFACTURING_AND_SERVICE');
  const [udyamRegNumber, setUdyamRegNumber] = useState('UDYAM-KA-02-0094812');
  const [consentAgreed, setConsentAgreed] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const app = await API.post('/applications', {
        type: 'PM_MUDRA',
        submittedData: {
          scheme: 'Pradhan Mantri MUDRA Yojana (PMMY) Collateral-Free MSME Loan',
          businessName,
          loanTier,
          requestedAmount: parseFloat(requestedAmount),
          businessCategory,
          udyamRegNumber,
          financeConsentGranted: consentAgreed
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
          <div className="p-3 bg-purple-500/20 border border-purple-500/30 rounded-2xl">
            <Briefcase className="h-8 w-8 text-purple-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">
                Ministry of Finance & MSME
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-white mt-1">
              Pradhan Mantri MUDRA Yojana (PMMY)
            </h1>
            <p className="text-slate-400 text-xs mt-0.5">
              Collateral-free institutional credit up to ₹10 Lakhs for micro-enterprises and small business units.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Interop Notice */}
          <div className="p-4 bg-slate-900 border border-purple-500/30 rounded-2xl flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-purple-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-bold text-white">Automated GSTN & Udyam Interoperability</p>
              <p className="text-slate-400 mt-0.5 leading-relaxed">
                GovConnect cross-queries your <strong className="text-purple-300">Udyam MSME Registry</strong>, <strong className="text-purple-300">GST Network</strong>, and <strong className="text-purple-300">NPCI Core Banking Bridge</strong> automatically to verify business turnover with zero physical documentation.
              </p>
            </div>
          </div>

          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850 pb-4">
              <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
                <Building className="h-4 w-4 text-purple-400" /> Business Enterprise Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Enterprise / Shop Name
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-purple-500/40"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    MUDRA Loan Tier
                  </label>
                  <select
                    value={loanTier}
                    onChange={(e) => setLoanTier(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-purple-500/40"
                  >
                    <option value="SHISHU (Loans up to ₹50,000)">SHISHU (Loans up to ₹50,000)</option>
                    <option value="KISHORE (₹50,000 to ₹5,00,000)">KISHORE (₹50,000 to ₹5,00,000)</option>
                    <option value="TARUN (₹5,00,000 to ₹10,00,000)">TARUN (₹5,00,000 to ₹10,00,000)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Requested Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={requestedAmount}
                    onChange={(e) => setRequestedAmount(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-purple-500/40"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Udyam MSME Reg Number
                  </label>
                  <input
                    type="text"
                    value={udyamRegNumber}
                    onChange={(e) => setUdyamRegNumber(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-purple-500/40 font-mono"
                    required
                  />
                </div>
              </div>

              {/* Consent check */}
              <div className="pt-2 border-t border-slate-850">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentAgreed}
                    onChange={(e) => setConsentAgreed(e.target.checked)}
                    className="mt-1 accent-purple-500"
                    required
                  />
                  <span className="text-[11px] text-slate-400 leading-relaxed">
                    I authorize MUDRA partner banks and GovConnect to query my Udyam verification, GST filings, and bank account for automated collateral-free loan sanctioning.
                  </span>
                </label>
              </div>
            </CardContent>
          </Card>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-black py-3 rounded-xl shadow-lg border-0 text-sm flex items-center justify-center gap-2"
          >
            {loading ? 'Validating MSME Profile & Submitting...' : 'Submit MUDRA Loan Application'}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}
