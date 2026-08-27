'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { API } from '@/lib/api';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Loader2 } from 'lucide-react';

function GenericApplyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const schemeId = searchParams.get('scheme') || 'GENERIC';
  const schemeTitle = searchParams.get('title') || 'Government Scheme';

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [consentAgreed, setConsentAgreed] = useState(true);

  // Generic form fields
  const [fullName, setFullName] = useState('Raj Kumar');
  const [aadhaar, setAadhaar] = useState('XXXX-XXXX-7892');
  const [mobile, setMobile] = useState('+91 98765 43210');
  const [address, setAddress] = useState('123 MG Road, New Delhi - 110001');
  const [income, setIncome] = useState('450000');
  const [bankAccount, setBankAccount] = useState('10928374656');
  const [ifsc, setIfsc] = useState('SBIN0001234');
  const [purposeNote, setPurposeNote] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const app = await API.post('/applications', {
        type: schemeId,
        submittedData: {
          scheme: schemeTitle,
          fullName,
          aadhaarNumber: aadhaar,
          mobileNumber: mobile,
          residentialAddress: address,
          annualIncome: income,
          bankAccountNumber: bankAccount,
          ifscCode: ifsc,
          purposeNote: purposeNote || `Application for ${schemeTitle}`,
          dpdpConsentGranted: consentAgreed
        }
      });

      await API.post(`/applications/${app.id}/submit`, {});
      setSubmitted(true);
      setTimeout(() => router.push(`/application/${app.id}`), 1500);
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'Submission failed. Please try again.');
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="h-16 w-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mb-4">
          <CheckCircle2 className="h-8 w-8 text-emerald-400" />
        </div>
        <h2 className="text-xl font-extrabold text-white mb-2">Application Submitted!</h2>
        <p className="text-slate-400 text-sm">Redirecting to your Live Interoperability Verification Track…</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-3 bg-rose-950/40 border border-rose-500/30 rounded-xl text-xs text-rose-300">{error}</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { label: 'Full Name (as per Aadhaar)', value: fullName, set: setFullName, icon: '👤' },
          { label: 'Aadhaar Number', value: aadhaar, set: setAadhaar, icon: '🪪' },
          { label: 'Registered Mobile', value: mobile, set: setMobile, icon: '📱' },
          { label: 'Annual Family Income (₹)', value: income, set: setIncome, icon: '₹' },
          { label: 'Bank Account Number', value: bankAccount, set: setBankAccount, icon: '🏦' },
          { label: 'IFSC Code', value: ifsc, set: setIfsc, icon: '🏛️' },
        ].map(({ label, value, set, icon }) => (
          <div key={label}>
            <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">{icon} {label}</label>
            <input
              type="text"
              value={value}
              onChange={e => set(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 font-medium placeholder-slate-600 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition"
              required
            />
          </div>
        ))}
      </div>

      <div>
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">📍 Residential Address</label>
        <input
          type="text"
          value={address}
          onChange={e => setAddress(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 font-medium focus:outline-none focus:border-gold/50 transition"
        />
      </div>

      <div>
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">📝 Purpose / Additional Details</label>
        <textarea
          value={purposeNote}
          onChange={e => setPurposeNote(e.target.value)}
          rows={3}
          placeholder={`Briefly describe your need for ${schemeTitle}…`}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 font-medium placeholder-slate-600 focus:outline-none focus:border-gold/50 transition resize-none"
        />
      </div>

      {/* Consent */}
      <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-xl flex items-start gap-3">
        <input
          type="checkbox"
          id="consent"
          checked={consentAgreed}
          onChange={e => setConsentAgreed(e.target.checked)}
          className="mt-0.5 accent-emerald-500 h-4 w-4 flex-shrink-0"
        />
        <label htmlFor="consent" className="text-xs text-slate-300 leading-relaxed cursor-pointer">
          <span className="font-bold text-emerald-400">🔐 DPDP Consent Authorization —</span> I authorize GovConnect to query my records across government registries (Aadhaar, Income Tax, DigiLocker, NPCI) under the Digital Personal Data Protection Act, 2023 for processing this application.
        </label>
      </div>

      <Button
        type="submit"
        disabled={loading || !consentAgreed}
        className="w-full bg-gradient-to-r from-gold via-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-gold text-slate-950 font-black py-3 rounded-xl shadow-lg border-0 text-sm flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {loading ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Initiating Interoperability Workflow…</>
        ) : (
          <><Sparkles className="h-4 w-4" /> Submit Application with 1-Click DPDP Consent <ArrowRight className="h-4 w-4" /></>
        )}
      </Button>
    </form>
  );
}

export default function GenericApplyPage() {
  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto py-4">
        <Suspense fallback={<div className="text-slate-400 text-sm text-center py-10">Loading…</div>}>
          <GenericApplyContent />
        </Suspense>
      </div>
    </DashboardLayout>
  );
}

function GenericApplyContent() {
  const searchParams = useSearchParams();
  const schemeTitle = searchParams.get('title') || 'Government Scheme';

  return (
    <>
      {/* Header */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[10px] font-bold uppercase tracking-widest mb-3">
          <ShieldCheck className="h-3.5 w-3.5" /> GovConnect Citizen Portal · DPDP Compliant
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight">{schemeTitle}</h1>
        <p className="text-slate-400 text-xs mt-1 leading-relaxed">
          Fill your details below. GovConnect will automatically verify your eligibility across government registries and start the interoperability workflow.
        </p>
      </div>

      {/* How it works */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { step: '01', label: 'Submit Details', desc: 'Fill Aadhaar-linked info' },
          { step: '02', label: 'Auto Verification', desc: 'AI cross-checks 5 depts' },
          { step: '03', label: 'DBT Disbursement', desc: 'Benefit credited directly' },
        ].map(({ step, label, desc }) => (
          <div key={step} className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-center">
            <div className="text-gold font-black text-lg">{step}</div>
            <div className="text-white font-bold text-xs mt-0.5">{label}</div>
            <div className="text-slate-500 text-[10px] mt-0.5">{desc}</div>
          </div>
        ))}
      </div>

      <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
        <CardHeader className="border-b border-slate-850">
          <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-gold" /> Application Form — Citizen Details
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <GenericApplyForm />
        </CardContent>
      </Card>
    </>
  );
}
