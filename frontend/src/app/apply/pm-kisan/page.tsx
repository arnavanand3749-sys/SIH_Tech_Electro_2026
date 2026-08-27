'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { API } from '@/lib/api';
import { Tractor, Sparkles, ArrowRight, Landmark, MapPin, Database } from 'lucide-react';

export default function ApplyPmKisanPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [district, setDistrict] = useState('Bangalore Rural');
  const [khasraNumber, setKhasraNumber] = useState('KH-402/12');
  const [landAreaHectares, setLandAreaHectares] = useState('1.85');
  const [cropCategory, setCropCategory] = useState('Food Grains (Paddy / Wheat)');
  const [consentAgreed, setConsentAgreed] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const app = await API.post('/applications', {
        type: 'PM_KISAN',
        submittedData: {
          scheme: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
          benefitAmount: '₹6,000 / year (₹2,000 thrice a year)',
          district,
          khasraNumber,
          landAreaHectares: parseFloat(landAreaHectares),
          cropCategory,
          landConsentGranted: consentAgreed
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
          <div className="p-3 bg-green-500/20 border border-green-500/30 rounded-2xl">
            <Tractor className="h-8 w-8 text-green-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-green-400 bg-green-500/10 px-2 py-0.5 rounded">
                Ministry of Agriculture & Farmers Welfare
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-white mt-1">
              PM-KISAN Samman Nidhi Direct Income Support
            </h1>
            <p className="text-slate-400 text-xs mt-0.5">
              Direct transfer of ₹6,000 per year in three equal installments to small and marginal farmer families.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Interop Notice */}
          <div className="p-4 bg-slate-900 border border-green-500/30 rounded-2xl flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-bold text-white">Live Land Record & RoR Verification</p>
              <p className="text-slate-400 mt-0.5 leading-relaxed">
                GovConnect will automatically verify your land ownership via <strong className="text-green-300">State Bhulekh / Bhoomi land registry</strong> and link your <strong className="text-green-300">NPCI Aadhaar-seeded bank account</strong> for direct benefit transfer (DBT).
              </p>
            </div>
          </div>

          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850 pb-4">
              <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
                <MapPin className="h-4 w-4 text-green-400" /> Landholding & Agrarian Records
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    District / Revenue Block
                  </label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-green-500/40"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Khasra / Survey Number
                  </label>
                  <input
                    type="text"
                    value={khasraNumber}
                    onChange={(e) => setKhasraNumber(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-green-500/40 font-mono"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Cultivable Land Area (Hectares)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.1"
                    max="10"
                    value={landAreaHectares}
                    onChange={(e) => setLandAreaHectares(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-green-500/40"
                    required
                  />
                  <span className="text-[10px] text-slate-500 mt-1 block">Limit: Up to 2.0 hectares for small/marginal farmers</span>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Primary Crop Cycle
                  </label>
                  <select
                    value={cropCategory}
                    onChange={(e) => setCropCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-green-500/40"
                  >
                    <option value="Food Grains (Paddy / Wheat)">Food Grains (Paddy / Wheat)</option>
                    <option value="Cash Crops (Cotton / Sugarcane)">Cash Crops (Cotton / Sugarcane)</option>
                    <option value="Horticulture & Vegetables">Horticulture & Vegetables</option>
                  </select>
                </div>
              </div>

              {/* Consent check */}
              <div className="pt-2 border-t border-slate-850">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentAgreed}
                    onChange={(e) => setConsentAgreed(e.target.checked)}
                    className="mt-1 accent-green-500"
                    required
                  />
                  <span className="text-[11px] text-slate-400 leading-relaxed">
                    I grant consent to the Department of Agriculture & Farmers Welfare to query Bhulekh land registries and authorize direct DBT credit into my Aadhaar-linked bank account.
                  </span>
                </label>
              </div>
            </CardContent>
          </Card>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-slate-950 font-black py-3 rounded-xl shadow-lg border-0 text-sm flex items-center justify-center gap-2"
          >
            {loading ? 'Validating Land Title & Processing...' : 'Submit PM-KISAN Application'}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}
