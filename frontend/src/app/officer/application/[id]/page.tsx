'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StatusTracker } from '@/components/shared/status-tracker';
import { AuditTimeline } from '@/components/shared/audit-timeline';
import { API } from '@/lib/api';
import { formatDate, getSchemeName } from '@/lib/utils';
import { Check, X, Shield, Users, Landmark, AlertTriangle, FileText, HeartPulse, Tractor, Home as HomeIcon, GraduationCap, Globe2, Layers, Sparkles, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function OfficerApplicationDetail({ params }: { params: { id: string } }) {
  const [app, setApp] = useState<any>(null);
  const [timeline, setTimeline] = useState<any[]>([]);
  const [audit, setAudit] = useState<any[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const loadData = async () => {
    try {
      const appData = await API.get(`/applications/${params.id}`);
      setApp(appData);
      
      const timelineData = await API.get(`/applications/${params.id}/timeline`);
      setTimeline(timelineData);
      
      const auditLogs = await API.get(`/audit/logs/application/${params.id}`);
      setAudit(auditLogs);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 2500);
    return () => clearInterval(interval);
  }, [params.id]);

  const handleDecision = async (decision: 'approve' | 'reject') => {
    setSubmitting(true);
    try {
      await API.patch(`/applications/${params.id}/${decision}`, {});
      await loadData();
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  if (!app) {
    return (
      <DashboardLayout>
        <div className="p-8 text-center text-slate-500 text-xs">Loading application dossier...</div>
      </DashboardLayout>
    );
  }

  const rawData = app.submittedData ? JSON.parse(app.submittedData) : {};
  const activeConflicts = app.dataConflicts?.filter((c: any) => c.status === 'DETECTED') || [];

  const schemeIcon = (type: string) => {
    const t = type?.toUpperCase() || '';
    if (t.includes('HEALTH') || t.includes('AYUSHMAN') || t.includes('JAY')) return <HeartPulse className="h-6 w-6 text-emerald-400" />;
    if (t.includes('AGRI') || t.includes('KISAN')) return <Tractor className="h-6 w-6 text-green-400" />;
    if (t.includes('HOUSING') || t.includes('PMAY') || t.includes('AWAS')) return <HomeIcon className="h-6 w-6 text-blue-400" />;
    if (t.includes('INTERNATIONAL') || t.includes('INDIA') || t.includes('MADAD') || t.includes('MEA')) return <Globe2 className="h-6 w-6 text-cyan-400" />;
    if (t.includes('MUDRA') || t.includes('LOAN')) return <Layers className="h-6 w-6 text-amber-400" />;
    if (t.includes('UJJWALA') || t.includes('LPG')) return <Sparkles className="h-6 w-6 text-orange-400" />;
    return <GraduationCap className="h-6 w-6 text-gold" />;
  };

  return (
    <DashboardLayout>
      {/* Back Link */}
      <div className="mb-4">
        <Link href="/officer/dashboard" className="text-xs text-slate-400 hover:text-gold flex items-center gap-1.5 font-bold transition">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Officer Verification Queue
        </Link>
      </div>

      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl">
            {schemeIcon(app.type)}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-extrabold tracking-tight text-white">{getSchemeName(app.type, app.submittedData)}</h1>
              <Badge variant={app.status === 'APPROVED' ? 'success' : app.status === 'REJECTED' ? 'danger' : 'warning'} className="text-[10px] uppercase font-bold py-0.5 px-2">
                {app.status}
              </Badge>
            </div>
            <p className="text-slate-400 text-xs">
              Application ID: <span className="font-mono text-slate-300 font-bold">{app.applicationNumber}</span> • Submitted: {formatDate(app.createdAt)}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        {(app.status === 'SUBMITTED' || app.status === 'ON_HOLD' || app.status === 'IN_PROGRESS') && (
          <div className="flex items-center gap-2">
            <Button 
              onClick={() => handleDecision('reject')} 
              disabled={submitting} 
              className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 font-bold px-4 py-2 text-xs rounded-xl"
            >
              <X className="h-4 w-4 mr-1.5" /> Reject Application
            </Button>
            <Button 
              onClick={() => handleDecision('approve')} 
              disabled={submitting}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black px-5 py-2 text-xs rounded-xl shadow-lg border-0"
            >
              <Check className="h-4 w-4 mr-1.5 text-slate-950 font-black" /> Sanction Payout & Approve
            </Button>
          </div>
        )}
      </div>

      {/* Conflicts warning alert */}
      {activeConflicts.length > 0 && (
        <Card className="mb-8 border-0 bg-gradient-to-r from-red-950/30 to-rose-950/30 border-l-4 border-rose-500 text-slate-100 shadow-md">
          <CardContent className="py-4 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-rose-500 animate-bounce flex-shrink-0" />
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Active Cross-Department Conflicts</h3>
              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                This dossier has {activeConflicts.length} active field mismatch flag(s). Resolve them on the officer dashboard to clear the workflow hold.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stepper progress */}
      <Card className="mb-8 bg-slate-900 border-slate-800 text-slate-100 shadow-xl overflow-visible">
        <CardHeader className="border-b border-slate-850 pb-4">
          <CardTitle className="text-sm text-white font-bold">Automated Interoperability Verification Pipeline</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <StatusTracker steps={timeline} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Unmasked Registry Data */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850">
              <CardTitle className="flex items-center gap-2 text-white text-sm">
                <Landmark className="h-4 w-4 text-gold" /> Unmasked Citizen Dossier & Registry Extracts
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              {(() => {
                const fieldLabels: Record<string, string> = {
                  scheme: 'Scheme Name',
                  schemeName: 'Scheme Name',
                  course: 'Course / Programme',
                  college: 'Institution Name',
                  year: 'Academic Year',
                  percentage: 'Aggregate Percentage (%)',
                  income: 'Annual Family Income (₹)',
                  familyIncome: 'Annual Family Income (₹)',
                  category: 'Social Category',
                  accountNumber: 'Bank Account Number',
                  ifsc: 'IFSC Code',
                  bankName: 'Bank Name',
                  coverageRequested: 'Coverage Requested',
                  familyMembers: 'Family Members',
                  rationCardType: 'Ration Card Type',
                  preExistingCondition: 'Pre-Existing Condition',
                  abhaConsentGranted: 'ABHA Consent',
                  district: 'District / Block',
                  khasraNumber: 'Khasra / Survey Number',
                  landAreaHectares: 'Land Area (Hectares)',
                  cropCategory: 'Crop Category',
                  landConsentGranted: 'Land Records Consent',
                  targetCity: 'Target City / Town',
                  incomeGroup: 'Income Group (EWS/LIG/MIG)',
                  ownsPuccaHouse: 'Owns Pucca House',
                  carpetAreaSqMt: 'Carpet Area (sq. mt.)',
                  housingConsentGranted: 'Housing Consent',
                  businessName: 'Business / Enterprise Name',
                  loanTier: 'MUDRA Loan Tier',
                  requestedAmount: 'Requested Loan Amount (₹)',
                  businessCategory: 'Business Category',
                  udyamRegNumber: 'Udyam Registration Number',
                  financeConsentGranted: 'Finance Records Consent',
                  omcDistributor: 'OMC Distributor',
                  rationCardNumber: 'Ration Card Number',
                  cylinderSize: 'Cylinder Size',
                  socialConsentGranted: 'Social Registry Consent',
                  globalService: 'Global Service Type',
                  serviceSelected: 'Service Selected',
                  applicantNationality: 'Applicant Nationality',
                  passportNumber: 'Passport Number',
                  hostCountry: 'Host Country',
                  purposeDetail: 'Purpose / Category',
                  meaConsentGranted: 'MEA Consent',
                  benefitAmount: 'Benefit Amount',
                  benefitTier: 'Benefit Tier',
                };

                const iconForField = (key: string) => {
                  if (key.includes('income') || key.includes('Income') || key.includes('amount') || key.includes('Amount')) return '₹';
                  if (key.includes('consent') || key.includes('Consent')) return '🔐';
                  if (key.includes('bank') || key.includes('Bank') || key.includes('ifsc') || key.includes('account')) return '🏦';
                  if (key.includes('college') || key.includes('course') || key.includes('year') || key.includes('percent')) return '🎓';
                  if (key.includes('district') || key.includes('city') || key.includes('country')) return '📍';
                  if (key.includes('passport') || key.includes('ration') || key.includes('udyam')) return '📄';
                  if (key.includes('land') || key.includes('crop') || key.includes('hectare')) return '🌾';
                  if (key.includes('scheme') || key.includes('service')) return '🏛️';
                  return '•';
                };

                const entries = Object.entries(rawData).filter(([k, v]) => {
                  if (typeof v === 'object' && v !== null) return false;
                  if (v === null || v === undefined || v === '') return false;
                  return true;
                });

                return (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {entries.map(([key, val]) => {
                      const label = fieldLabels[key] || key.replace(/([A-Z])/g, ' $1').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                      const icon = iconForField(key);
                      let displayVal = String(val);
                      if (typeof val === 'boolean') displayVal = val ? '✅ Yes' : '❌ No';
                      if (key.toLowerCase().includes('consent') && typeof val === 'boolean') displayVal = val ? '✅ Authorized' : '❌ Not Authorized';
                      return (
                        <div key={key} className="flex items-start gap-3 p-3 bg-slate-950 border border-slate-800 rounded-xl">
                          <span className="text-lg leading-none mt-0.5 flex-shrink-0">{icon}</span>
                          <div className="min-w-0">
                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-0.5">{label}</p>
                            <p className="text-sm font-semibold text-slate-200 break-words">{displayVal}</p>
                          </div>
                        </div>
                      );
                    })}
                    {entries.length === 0 && (
                      <p className="col-span-2 text-slate-500 text-xs text-center py-4">No application data available.</p>
                    )}
                  </div>
                );
              })()}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Audit Logs */}
        <div>
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl h-full flex flex-col">
            <CardHeader className="border-b border-slate-850">
              <CardTitle className="text-sm text-white font-bold flex items-center gap-2">
                <Shield className="h-4 w-4 text-gold" /> Dossier Audit Trail
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 flex-grow overflow-y-auto max-h-[480px]">
              <AuditTimeline events={audit} />
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
