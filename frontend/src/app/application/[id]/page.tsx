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
import {
  Shield,
  Lock,
  Unlock,
  AlertTriangle,
  FileText,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  HeartPulse,
  Tractor,
  Home as HomeIcon,
  Layers,
  Globe2,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';

export default function CitizenApplicationDetail({ params }: { params: { id: string } }) {
  const [app, setApp] = useState<any>(null);
  const [timeline, setTimeline] = useState<any[]>([]);
  const [audit, setAudit] = useState<any[]>([]);
  const [pendingConsents, setPendingConsents] = useState<any[]>([]);
  const [granting, setGranting] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [successNotice, setSuccessNotice] = useState('');

  const loadData = async () => {
    try {
      const [appData, timelineData, auditLogs, consents] = await Promise.all([
        API.get(`/applications/${params.id}`),
        API.get(`/applications/${params.id}/timeline`),
        API.get(`/audit/logs/application/${params.id}`),
        API.get('/consent')
      ]);

      setApp(appData);
      setTimeline(timelineData);
      setAudit(auditLogs);
      setPendingConsents(consents.filter((c: any) => c.status === 'PENDING'));
    } catch (e) {
      console.error('Error fetching application status:', e);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(() => {
      loadData();
    }, 2000);
    return () => clearInterval(interval);
  }, [params.id]);

  const handleGrantConsent = async (consentId: string) => {
    setGranting(consentId);
    try {
      await API.patch(`/consent/${consentId}/grant`, {});
      setSuccessNotice('DPDP Digital Authorization granted! Interoperability engine resumed.');
      await loadData();
      setTimeout(() => setSuccessNotice(''), 4000);
    } catch (e) {
      console.error(e);
    } finally {
      setGranting(null);
    }
  };

  const handleGrantAllConsents = async () => {
    setGranting('ALL');
    try {
      await API.patch('/consent/grant-all', {});
      setSuccessNotice('All department DPDP consents granted! Interoperability queries authorized.');
      await loadData();
      setTimeout(() => setSuccessNotice(''), 4000);
    } catch (e) {
      console.error(e);
    } finally {
      setGranting(null);
    }
  };

  const handleManualRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  if (!app) {
    return (
      <DashboardLayout>
        <div className="p-8 text-center text-slate-400 text-xs font-mono animate-pulse">
          Querying National Interoperability Gateway Dossier...
        </div>
      </DashboardLayout>
    );
  }

  const rawData = app.submittedData ? JSON.parse(app.submittedData) : {};
  const activeConflicts = app.dataConflicts?.filter((c: any) => c.status === 'DETECTED') || [];

  const schemeIcon = (type: string) => {
    const t = type?.toUpperCase() || '';
    if (t.includes('HEALTH') || t.includes('AYUSHMAN') || t.includes('JAY')) return <HeartPulse className="h-6 w-6 text-emerald-400" />;
    if (t.includes('AGRI') || t.includes('KISAN') || t.includes('LAND')) return <Tractor className="h-6 w-6 text-green-400" />;
    if (t.includes('HOUSING') || t.includes('PMAY') || t.includes('AWAS')) return <HomeIcon className="h-6 w-6 text-blue-400" />;
    if (t.includes('INTERNATIONAL') || t.includes('INDIA') || t.includes('MADAD') || t.includes('MEA') || t.includes('PASSPORT')) return <Globe2 className="h-6 w-6 text-cyan-400" />;
    if (t.includes('MUDRA') || t.includes('LOAN') || t.includes('FINANCE')) return <Layers className="h-6 w-6 text-amber-400" />;
    if (t.includes('UJJWALA') || t.includes('LPG') || t.includes('ENERGY')) return <Sparkles className="h-6 w-6 text-orange-400" />;
    return <GraduationCap className="h-6 w-6 text-gold" />;
  };

  return (
    <DashboardLayout>
      {/* Back to dashboard */}
      <div className="mb-4 flex items-center justify-between">
        <Link href="/dashboard" className="text-xs text-slate-400 hover:text-gold flex items-center gap-1.5 font-bold transition">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to My Applications
        </Link>
        <Button 
          onClick={handleManualRefresh} 
          disabled={refreshing}
          className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 text-[10px] py-1 px-3 rounded-lg"
        >
          {refreshing ? 'Refreshing...' : '🔄 Refresh Live Status'}
        </Button>
      </div>

      {/* Success Notice */}
      {successNotice && (
        <div className="mb-4 p-3 bg-emerald-950/40 border border-emerald-800/40 text-emerald-400 rounded-xl text-xs flex items-center gap-2 animate-pulse">
          <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
          <span>{successNotice}</span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl">
            {schemeIcon(app.type)}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-extrabold tracking-tight text-white">{getSchemeName(app.type, app.submittedData)}</h1>
              <Badge
                variant={app.status === 'APPROVED' ? 'success' : app.status === 'REJECTED' ? 'danger' : 'warning'}
                className="text-[10px] uppercase font-bold py-0.5 px-2.5 rounded-md"
              >
                {app.status === 'ON_HOLD' ? 'Action Required' : app.status}
              </Badge>
            </div>
            <p className="text-slate-400 text-xs">
              Application ID: <span className="font-mono text-slate-200 font-bold">{app.applicationNumber}</span> • Submitted: {formatDate(app.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {/* Approved / Sanctioned Banner */}
      {app.status === 'APPROVED' && (
        <Card className="mb-6 border-0 bg-emerald-950/30 border-l-4 border-emerald-500 text-slate-100 shadow-xl">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">Application Sanctioned & Approved</h3>
              <p className="text-xs text-slate-300 mt-0.5">
                All cross-department interoperability verifications completed successfully. Direct Benefit Transfer disbursement has been authorized.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Rejected Banner */}
      {app.status === 'REJECTED' && (
        <Card className="mb-6 border-0 bg-rose-950/30 border-l-4 border-rose-500 text-slate-100 shadow-xl">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-rose-500/20 rounded-lg text-rose-400">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">Application Rejected</h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Record verification did not meet the mandatory criteria or discrepancy was identified during officer inspection.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Consent Action Required Banner */}
      {pendingConsents.length > 0 && app.status !== 'APPROVED' && (
        <Card className="mb-6 border-0 bg-gradient-to-r from-amber-950/40 via-yellow-950/30 to-slate-900 border-l-4 border-gold text-slate-100 shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-gold/20 rounded-xl text-gold mt-1">
                <Lock className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] uppercase font-bold text-gold tracking-widest bg-gold/10 px-2 py-0.5 rounded">
                    DPDP Consent Verification Required
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white">
                  Grant Digital Consent to Authorize Interoperability Queries
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-2xl">
                  The workflow engine requires your explicit digital authorization before fetching data from government registries. Click below to grant immediate access and resume your verification.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Button
                    onClick={handleGrantAllConsents}
                    disabled={granting === 'ALL'}
                    className="bg-gradient-to-r from-gold via-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-gold text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs shadow-lg border-0 flex items-center gap-1.5 active:scale-[0.98]"
                  >
                    <Unlock className="h-4 w-4" />
                    <span>{granting === 'ALL' ? 'Authorizing All...' : `Authorize All Queries (${pendingConsents.length} Depts) ⚡`}</span>
                  </Button>

                  {pendingConsents.map((consent) => (
                    <Button
                      key={consent.id}
                      onClick={() => handleGrantConsent(consent.id)}
                      disabled={granting === consent.id}
                      className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5"
                    >
                      <Unlock className="h-3 w-3 text-gold" />
                      <span>{consent.departmentName}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Conflicts Notice */}
      {activeConflicts.length > 0 && (
        <Card className="mb-8 border-0 bg-slate-900 border-l-4 border-rose-500 text-slate-100 shadow-md">
          <CardContent className="py-4 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-rose-500 flex-shrink-0" />
            <div className="text-xs">
              <p className="font-bold text-white uppercase tracking-wider">Under Officer Review</p>
              <p className="text-slate-400 mt-0.5">
                Minor cross-department data discrepancies (such as date formats or name spellings) have been forwarded to the verification officer. No action required from citizen.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Live Pipeline Stepper */}
      <Card className="mb-8 bg-slate-900 border-slate-800 text-slate-100 shadow-xl overflow-visible">
        <CardHeader className="border-b border-slate-850 pb-4 flex flex-row items-center justify-between">
          <CardTitle className="text-sm text-white font-bold flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-gold" /> Live Interoperability Verification Track
          </CardTitle>
          <span className="text-[10px] text-slate-500 font-mono animate-pulse">Auto-refreshing every 4s</span>
        </CardHeader>
        <CardContent className="pt-6">
          <StatusTracker steps={timeline} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Application Submission Extract */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850">
              <CardTitle className="flex items-center gap-2 text-white text-sm">
                <FileText className="h-4 w-4 text-gold" /> Your Application Details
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
                  incomeGroup: 'Income Group (EWS / LIG / MIG)',
                  ownsPuccaHouse: 'Owns Pucca House',
                  carpetAreaSqMt: 'Carpet Area (sq. mt.)',
                  housingConsentGranted: 'Housing Consent',
                  businessName: 'Business / Enterprise Name',
                  loanTier: 'MUDRA Loan Tier',
                  requestedAmount: 'Requested Loan Amount (₹)',
                  businessCategory: 'Business Category',
                  udyamRegNumber: 'Udyam Registration Number',
                  financeConsentGranted: 'Finance Records Consent',
                  omcDistributor: 'OMC / LPG Distributor',
                  rationCardNumber: 'Ration Card Number',
                  cylinderSize: 'Cylinder Size',
                  socialConsentGranted: 'Social Registry Consent',
                  serviceSelected: 'Global Service Selected',
                  applicantNationality: 'Applicant Nationality',
                  passportNumber: 'Passport Number',
                  hostCountry: 'Host Country',
                  purposeDetail: 'Purpose / Category',
                  meaConsentGranted: 'MEA Consent',
                  benefitAmount: 'Benefit Amount',
                  benefitTier: 'Benefit Tier',
                };

                const iconForField = (key: string) => {
                  const k = key.toLowerCase();
                  if (k.includes('scheme') || k.includes('service')) return '🏛️';
                  if (k.includes('income') || k.includes('amount') || k.includes('loan')) return '₹';
                  if (k.includes('consent')) return '🔐';
                  if (k.includes('bank') || k.includes('ifsc') || k.includes('account')) return '🏦';
                  if (k.includes('college') || k.includes('course') || k.includes('percent') || k.includes('year')) return '🎓';
                  if (k.includes('district') || k.includes('city') || k.includes('country')) return '📍';
                  if (k.includes('passport') || k.includes('ration') || k.includes('udyam')) return '📄';
                  if (k.includes('land') || k.includes('crop') || k.includes('hectare')) return '🌾';
                  if (k.includes('category') || k.includes('family') || k.includes('member')) return '👤';
                  if (k.includes('business') || k.includes('enterprise') || k.includes('mudra')) return '🏢';
                  return '✦';
                };

                const entries = Object.entries(rawData).filter(([k, v]) =>
                  typeof v !== 'object' && v !== null && v !== undefined && v !== ''
                );

                return (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {entries.map(([key, val]) => {
                      const label = fieldLabels[key] ||
                        key.replace(/([A-Z])/g, ' $1').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                      const icon = iconForField(key);
                      let displayVal = String(val);
                      if (typeof val === 'boolean') {
                        displayVal = val ? '✅ Yes / Authorized' : '❌ No / Not Authorized';
                      }
                      return (
                        <div key={key} className="flex items-start gap-3 p-3.5 bg-slate-950 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors">
                          <span className="text-base leading-none mt-0.5 flex-shrink-0 opacity-80">{icon}</span>
                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">{label}</p>
                            <p className="text-sm font-semibold text-slate-100 break-words leading-snug">{displayVal}</p>
                          </div>
                        </div>
                      );
                    })}
                    {entries.length === 0 && (
                      <p className="col-span-2 text-slate-500 text-xs text-center py-6 italic">No application details available.</p>
                    )}
                  </div>
                );
              })()}
            </CardContent>
          </Card>

        </div>

        {/* Right Column: Immutable Audit Trail */}
        <div>
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl h-full flex flex-col">
            <CardHeader className="border-b border-slate-850">
              <CardTitle className="text-sm text-white font-bold flex items-center gap-2">
                <Shield className="h-4 w-4 text-gold" /> Interop Audit Ledger
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 flex-grow overflow-y-auto max-h-[420px]">
              <AuditTimeline events={audit} />
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
