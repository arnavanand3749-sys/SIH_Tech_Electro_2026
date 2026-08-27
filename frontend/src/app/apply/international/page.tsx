'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { API } from '@/lib/api';
import { Globe2, Sparkles, ArrowRight, Plane, FileCheck, Building2, ShieldCheck, Languages } from 'lucide-react';

export default function ApplyInternationalPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [globalService, setGlobalService] = useState('STUDY_IN_INDIA');
  const [applicantNationality, setApplicantNationality] = useState('Non-Resident Indian / Global Citizen');
  const [passportNumber, setPassportNumber] = useState('Z9481029');
  const [hostCountry, setHostCountry] = useState('United Arab Emirates (UAE)');
  const [purposeDetail, setPurposeDetail] = useState('Higher Education Academic Quota & Consular Fast-Track');
  const [consentAgreed, setConsentAgreed] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const app = await API.post('/applications', {
        type: globalService,
        submittedData: {
          scheme: 'Ministry of External Affairs (MEA) Global Citizen & Diaspora Interoperability Gateway',
          serviceSelected: globalService,
          applicantNationality,
          passportNumber,
          hostCountry,
          purposeDetail,
          meaConsentGranted: consentAgreed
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
          <div className="p-3 bg-blue-500/20 border border-blue-500/30 rounded-2xl">
            <Globe2 className="h-8 w-8 text-blue-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                Ministry of External Affairs (MEA) & Global Missions
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-white mt-1">
              International & Diaspora Digital Services
            </h1>
            <p className="text-slate-400 text-xs mt-0.5">
              Single-window global interop for Study in India, e-MADAD consular assistance, ITEC training, and e-Migrate clearance.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Interop Notice */}
          <div className="p-4 bg-slate-900 border border-blue-500/30 rounded-2xl flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-bold text-white">Cross-Border Diplomatic & Visa Interoperability</p>
              <p className="text-slate-400 mt-0.5 leading-relaxed">
                GovConnect directly interfaces with <strong className="text-blue-300">180+ Indian Embassies / Consulates</strong>, <strong className="text-blue-300">Bureau of Immigration (BOI)</strong>, and <strong className="text-blue-300">Passport Seva Project</strong> to fast-track global citizen verifications.
              </p>
            </div>
          </div>

          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850 pb-4">
              <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
                <Plane className="h-4 w-4 text-blue-400" /> Global Service Selection & Passport Record
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 text-xs">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                  International Service Portal
                </label>
                <select
                  value={globalService}
                  onChange={(e) => setGlobalService(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-blue-500/40"
                >
                  <option value="STUDY_IN_INDIA">Study in India (SII) — 100% Fee Waiver & ICCR Quota</option>
                  <option value="MADAD_CONSULAR">e-MADAD — Global Consular Assistance & ICWF Distress Relief</option>
                  <option value="ITEC_GLOBAL_SKILLS">ITEC — Technical & Diplomatic Capacity Building</option>
                  <option value="E_MIGRATE_PROTECTOR">e-Migrate — PGE Clearance & Emigrant Worker Insurance</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Passport / Travel Document ID
                  </label>
                  <input
                    type="text"
                    value={passportNumber}
                    onChange={(e) => setPassportNumber(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-blue-500/40 font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                    Country of Residence / Foreign Mission
                  </label>
                  <input
                    type="text"
                    value={hostCountry}
                    onChange={(e) => setHostCountry(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-blue-500/40"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
                  Application Purpose & Diplomatic Verification Notes
                </label>
                <textarea
                  rows={2}
                  value={purposeDetail}
                  onChange={(e) => setPurposeDetail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-3 text-slate-200 text-xs focus:outline-none focus:border-blue-500/40"
                  required
                />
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
                    I authorize the Ministry of External Affairs (MEA), Bureau of Immigration, and Indian Diplomatic Missions to cross-verify my passport credentials and academic/consular records.
                  </span>
                </label>
              </div>
            </CardContent>
          </Card>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-400 hover:to-cyan-500 text-white font-black py-3 rounded-xl shadow-lg border-0 text-sm flex items-center justify-center gap-2"
          >
            {loading ? 'Transmitting to MEA Diplomatic Gateway...' : 'Submit International Application'}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}
