'use client';
import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { API } from '@/lib/api';
import { Sparkles, GraduationCap, DollarSign, Landmark, Check } from 'lucide-react';

export default function ScholarshipApply() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    course: 'B.Tech Computer Science', 
    college: 'Indian Institute of Technology', 
    year: '2026', 
    percentage: '88.5',
    familyIncome: '450000', 
    category: 'General',
    accountNumber: '10928374656', 
    ifsc: 'SBIN0001234', 
    bankName: 'State Bank of India'
  });

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    try {
      // 1. Create Application with correct parameter name "submittedData"
      const res = await API.post('/applications', { 
        type: 'SCHOLARSHIP', 
        submittedData: {
          scheme: 'National Merit Scholarship Scheme (NSP) — Higher Education',
          course: formData.course,
          college: formData.college,
          year: formData.year,
          percentage: formData.percentage,
          income: formData.familyIncome,
          category: formData.category,
          accountNumber: formData.accountNumber,
          ifsc: formData.ifsc,
          bankName: formData.bankName
        } 
      });

      // 2. Automatically submit to start the interop workflow
      await API.post(`/applications/${res.id}/submit`, {});
      
      // 3. Redirect to tracker
      router.push(`/application/${res.id}`);
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'Submission failed. Please check backend server status.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">Post-Matric National Scholarship</h1>
          <p className="text-slate-400 text-sm">Fill in your profile details once. The interop layer handles the verification across departments.</p>
        </div>
        
        {/* Step Header */}
        <div className="flex justify-between items-center mb-8 bg-slate-900 p-4 border border-slate-800 rounded-xl gap-2 overflow-x-auto">
          {[
            { id: 1, label: 'Academic', icon: <GraduationCap className="h-4 w-4" /> },
            { id: 2, label: 'Financial', icon: <DollarSign className="h-4 w-4" /> },
            { id: 3, label: 'Bank Details', icon: <Landmark className="h-4 w-4" /> },
            { id: 4, label: 'Submit', icon: <Check className="h-4 w-4" /> }
          ].map(s => (
            <div 
              key={s.id} 
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors duration-250 ${
                step === s.id ? 'bg-gold text-slate-950' : step > s.id ? 'text-emerald-500 bg-emerald-500/10' : 'text-slate-500 bg-transparent'
              }`}
            >
              {s.icon}
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
          <CardHeader className="border-b border-slate-850 pb-4">
            <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
              {step === 1 && <><GraduationCap className="h-5 w-5 text-gold" /> Academic Details</>}
              {step === 2 && <><DollarSign className="h-5 w-5 text-gold" /> Financial Profile</>}
              {step === 3 && <><Landmark className="h-5 w-5 text-gold" /> Banking Configuration</>}
              {step === 4 && <><Sparkles className="h-5 w-5 text-gold" /> Review & Verification Signoff</>}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-450 uppercase block mb-1">Degree / Course Name</label>
                  <input className="w-full bg-slate-950 border border-slate-800 rounded-lg text-slate-200 p-2.5 text-sm focus:outline-none focus:border-gold/50" value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-450 uppercase block mb-1">Academic Institution Name</label>
                  <input className="w-full bg-slate-950 border border-slate-800 rounded-lg text-slate-200 p-2.5 text-sm focus:outline-none focus:border-gold/50" value={formData.college} onChange={e => setFormData({...formData, college: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-450 uppercase block mb-1">Academic Year</label>
                    <input className="w-full bg-slate-950 border border-slate-800 rounded-lg text-slate-200 p-2.5 text-sm focus:outline-none focus:border-gold/50" value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-450 uppercase block mb-1">Class Score Percentage</label>
                    <input type="number" step="0.1" className="w-full bg-slate-950 border border-slate-800 rounded-lg text-slate-200 p-2.5 text-sm focus:outline-none focus:border-gold/50" value={formData.percentage} onChange={e => setFormData({...formData, percentage: e.target.value})} />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-450 uppercase block mb-1">Annual Family Income (₹)</label>
                  <input type="number" className="w-full bg-slate-950 border border-slate-800 rounded-lg text-slate-200 p-2.5 text-sm focus:outline-none focus:border-gold/50" value={formData.familyIncome} onChange={e => setFormData({...formData, familyIncome: e.target.value})} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-450 uppercase block mb-1">Social Category</label>
                  <input className="w-full bg-slate-950 border border-slate-800 rounded-lg text-slate-200 p-2.5 text-sm focus:outline-none focus:border-gold/50" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-450 uppercase block mb-1">Bank Name</label>
                  <input className="w-full bg-slate-950 border border-slate-800 rounded-lg text-slate-200 p-2.5 text-sm focus:outline-none focus:border-gold/50" value={formData.bankName} onChange={e => setFormData({...formData, bankName: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-450 uppercase block mb-1">Bank Account Number</label>
                    <input className="w-full bg-slate-950 border border-slate-800 rounded-lg text-slate-200 p-2.5 text-sm focus:outline-none focus:border-gold/50" value={formData.accountNumber} onChange={e => setFormData({...formData, accountNumber: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-450 uppercase block mb-1">Bank IFSC Code</label>
                    <input className="w-full bg-slate-950 border border-slate-800 rounded-lg text-slate-200 p-2.5 text-sm focus:outline-none focus:border-gold/50" value={formData.ifsc} onChange={e => setFormData({...formData, ifsc: e.target.value})} />
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl leading-relaxed text-slate-300 text-xs">
                  <p className="font-bold text-white mb-2">📄 Consent and Interoperability Clause</p>
                  By submitting this application, you securely consent to the GovConnect platform checking your record details against the registered government department portals (Identity/Aadhaar Registry, Income Tax Department, CBSE Board Records, and the Bank Clearing System). Data accesses will occur dynamically on your signature authorization.
                </div>
              </div>
            )}

            {error && (
              <div className="mt-4 p-3 bg-red-950/30 border border-red-800/30 text-red-400 rounded-lg text-xs leading-relaxed">
                {error}
              </div>
            )}

            {/* Stepper Controls */}
            <div className="flex justify-between mt-8 border-t border-slate-850 pt-4">
              {step > 1 ? (
                <Button variant="outline" className="border-slate-800 text-slate-200 hover:bg-slate-950" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              ) : (
                <div></div>
              )}
              {step < 4 ? (
                <Button className="bg-gold text-slate-950 hover:bg-yellow-500 font-bold" onClick={() => setStep(step + 1)}>
                  Next Stage
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  isLoading={submitting} 
                  className="bg-gradient-to-r from-gold to-yellow-600 hover:from-yellow-500 hover:to-gold text-slate-950 font-bold shadow-lg border-0"
                >
                  Submit & Launch Workflow
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
