'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  FileText,
  Clock,
  AlertTriangle,
  ShieldCheck,
  Check,
  X,
  RefreshCw,
  GraduationCap,
  HeartPulse,
  Tractor,
  Home as HomeIcon,
  Search,
  Filter,
  CheckCircle,
  Eye
} from 'lucide-react';
import { API } from '@/lib/api';
import { formatDate, getSchemeName } from '@/lib/utils';
import Link from 'next/link';
import { PlatformTourButton } from '@/components/shared/guided-tour-modal';

export default function OfficerDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [allApps, setAllApps] = useState<any[]>([]);
  const [conflicts, setConflicts] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [schemeFilter, setSchemeFilter] = useState('ALL');
  const [successMsg, setSuccessMsg] = useState('');

  const loadData = async () => {
    try {
      const statsData = await API.get('/dashboard/officer');
      setStats(statsData);

      const apps = await API.get('/applications');
      setAllApps(apps);

      const conflictsData = await API.get('/data-quality/conflicts');
      setConflicts(conflictsData.filter((c: any) => c.status === 'DETECTED'));
    } catch (e) {
      console.error('Error loading officer dashboard:', e);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const approveApplication = async (id: string, appNum: string) => {
    try {
      await API.patch(`/applications/${id}/approve`, {});
      setSuccessMsg(`Application ${appNum} successfully APPROVED and payout sanctioned.`);
      await loadData();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (e) {
      console.error(e);
    }
  };

  const rejectApplication = async (id: string, appNum: string) => {
    try {
      await API.patch(`/applications/${id}/reject`, {});
      setSuccessMsg(`Application ${appNum} has been REJECTED.`);
      await loadData();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (e) {
      console.error(e);
    }
  };

  const resolveConflict = async (conflictId: string, approvedValue: string) => {
    try {
      await API.patch(`/data-quality/conflicts/${conflictId}/resolve`, { approvedValue });
      setSuccessMsg('Data conflict resolved successfully. Workflow engine auto-resumed.');
      await loadData();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (e) {
      console.error(e);
    }
  };

  const schemeIcon = (type: string) => {
    const t = type?.toUpperCase() || '';
    if (t.includes('HEALTH') || t.includes('AYUSHMAN') || t.includes('JAY')) return <HeartPulse className="h-4 w-4 text-emerald-400" />;
    if (t.includes('AGRI') || t.includes('KISAN') || t.includes('LAND')) return <Tractor className="h-4 w-4 text-green-400" />;
    if (t.includes('HOUSING') || t.includes('PMAY') || t.includes('AWAS')) return <HomeIcon className="h-4 w-4 text-blue-400" />;
    if (t.includes('MUDRA') || t.includes('LOAN') || t.includes('FINANCE')) return <FileText className="h-4 w-4 text-amber-400" />;
    if (t.includes('UJJWALA') || t.includes('LPG')) return <Check className="h-4 w-4 text-orange-400" />;
    return <GraduationCap className="h-4 w-4 text-gold" />;
  };

  const filteredApps = allApps.filter(app => {
    if (schemeFilter === 'ALL') return true;
    if (schemeFilter === 'SCHOLARSHIP') return app.type === 'SCHOLARSHIP' || app.type === 'STUDY_IN_INDIA';
    if (schemeFilter === 'AYUSHMAN_BHARAT') return app.type === 'AYUSHMAN_BHARAT' || app.type?.includes('HEALTH') || app.type?.includes('AYUSH');
    if (schemeFilter === 'PM_KISAN') return app.type === 'PM_KISAN' || app.type?.includes('KISAN') || app.type?.includes('AGRI');
    if (schemeFilter === 'PMAY_HOUSING') return app.type === 'PMAY_HOUSING' || app.type?.includes('HOUSING') || app.type?.includes('AWAS');
    if (schemeFilter === 'MUDRA_LOAN') return app.type === 'MUDRA_LOAN' || app.type?.includes('MUDR') || app.type?.includes('LOAN');
    return app.type === schemeFilter;
  });

  const pendingApps = filteredApps.filter(a => a.status === 'SUBMITTED' || a.status === 'ON_HOLD' || a.status === 'IN_PROGRESS');

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
              Government Verification & Payout Authority
            </span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white">Officer Verification Console</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            Audit unmasked records across 7 department registries, resolve data discrepancies, and sanction payouts.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <PlatformTourButton role="OFFICER" />
          <Button onClick={handleRefresh} disabled={refreshing} className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs">
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} /> Refresh Pipeline
          </Button>
        </div>
      </div>

      {/* Success Notification Alert */}
      {successMsg && (
        <div className="mb-6 p-4 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 rounded-2xl text-xs leading-relaxed animate-pulse flex items-center gap-2">
          <CheckCircle className="h-4 w-4 flex-shrink-0" /> {successMsg}
        </div>
      )}

      {/* Stats Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Files Ingested" value={allApps.length} icon={<FileText className="h-5 w-5 text-gold" />} />
        <StatCard title="Awaiting Sanction" value={pendingApps.length} icon={<Clock className="h-5 w-5 text-amber-400" />} />
        <StatCard title="Active Data Conflicts" value={conflicts.length} icon={<AlertTriangle className="h-5 w-5 text-rose-500" />} />
        <StatCard title="Total Sanctioned" value={allApps.filter(a => a.status === 'APPROVED').length} icon={<ShieldCheck className="h-5 w-5 text-emerald-400" />} />
      </div>

      {/* Scheme Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {[
          { id: 'ALL', label: 'All Schemes' },
          { id: 'SCHOLARSHIP', label: 'Scholarships' },
          { id: 'AYUSHMAN_BHARAT', label: 'Ayushman Bharat' },
          { id: 'PM_KISAN', label: 'PM-KISAN' },
          { id: 'PMAY_HOUSING', label: 'PMAY Housing' },
          { id: 'MUDRA_LOAN', label: 'MUDRA Loans' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSchemeFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              schemeFilter === tab.id
                ? 'bg-gold text-slate-950 shadow-md shadow-gold/10'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
        <span className="ml-auto text-xs text-slate-500 font-mono">
          Showing {filteredApps.length} application(s)
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Applications Awaiting Action */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850 flex flex-row items-center justify-between">
              <CardTitle className="text-sm text-white font-bold flex items-center gap-2">
                <FileText className="h-4 w-4 text-gold" /> Pending Verification Queue
                <span className="ml-2 text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full font-bold">
                  {pendingApps.length} Awaiting Action
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              {pendingApps.length > 0 ? (
                <div className="divide-y divide-slate-850">
                  {pendingApps.map((app: any) => (
                    <div key={app.id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 first:pt-0 last:pb-0">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="p-1.5 bg-slate-950 border border-slate-800 rounded-lg">
                            {schemeIcon(app.type)}
                          </span>
                          <Link href={`/officer/application/${app.id}`} className="font-bold text-white hover:text-gold hover:underline text-xs sm:text-sm">
                            {getSchemeName(app.type, app.submittedData)}
                          </Link>
                          <Badge
                            variant={app.status === 'ON_HOLD' ? 'danger' : 'warning'}
                            className="text-[8px] uppercase font-bold py-0.5 px-1.5"
                          >
                            {app.status === 'ON_HOLD' ? '🚩 Flagged' : app.status === 'IN_PROGRESS' ? '⚙ Processing' : '📋 Pending'}
                          </Badge>
                        </div>
                        <p className="text-[10px] text-slate-500 font-mono">
                          Ref: <span className="text-slate-300 font-bold">{app.applicationNumber}</span> • Submitted: {formatDate(app.createdAt)}
                        </p>
                        {app.status === 'ON_HOLD' && (
                          <p className="text-[10px] text-amber-400 flex items-center gap-1 mt-0.5">
                            <AlertTriangle className="h-3 w-3" /> Data conflict detected — resolve discrepancy on the right panel to unblock
                          </p>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2 flex-wrap">
                        <Link href={`/officer/application/${app.id}`}>
                          <Button size="sm" variant="outline" className="border-slate-800 hover:bg-slate-950 text-slate-300 text-[11px] py-1 px-3 rounded-lg">
                            <Eye className="h-3.5 w-3.5 mr-1" /> View Dossier
                          </Button>
                        </Link>
                        <>
                          <Button 
                            size="sm" 
                            onClick={() => approveApplication(app.id, app.applicationNumber)}
                            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-1 px-3 text-[11px] border-0 rounded-lg"
                          >
                            <Check className="h-3.5 w-3.5 mr-1" /> Approve
                          </Button>
                          <Button 
                            size="sm" 
                            onClick={() => rejectApplication(app.id, app.applicationNumber)}
                            className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 font-bold py-1 px-3 text-[11px] rounded-lg"
                          >
                            <X className="h-3.5 w-3.5 mr-1" /> Reject
                          </Button>
                        </>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-500 text-xs bg-slate-950/40 border border-dashed border-slate-850 rounded-2xl">
                  <CheckCircle className="h-8 w-8 text-emerald-500/50 mx-auto mb-3" />
                  <p className="font-bold text-white text-sm mb-1">Queue Clear</p>
                  <p>All submitted applications have been processed. No pending sanction required.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recently Sanctioned / Rejected History */}
          {filteredApps.filter(a => a.status === 'APPROVED' || a.status === 'REJECTED').length > 0 && (
            <Card className="bg-slate-900/50 border-slate-800 text-slate-100 shadow-xl">
              <CardHeader className="border-b border-slate-850">
                <CardTitle className="text-sm text-slate-400 font-bold flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500/70" /> Recently Processed ({filteredApps.filter(a => a.status === 'APPROVED' || a.status === 'REJECTED').length})
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="divide-y divide-slate-850/50">
                  {filteredApps.filter(a => a.status === 'APPROVED' || a.status === 'REJECTED').map((app: any) => (
                    <div key={app.id} className="py-3 flex justify-between items-center first:pt-0 last:pb-0">
                      <div className="flex items-center gap-2">
                        <span className="p-1 bg-slate-950 border border-slate-800 rounded-lg">
                          {schemeIcon(app.type)}
                        </span>
                        <div>
                          <Link href={`/officer/application/${app.id}`} className="text-xs font-semibold text-slate-300 hover:text-white">
                            {getSchemeName(app.type, app.submittedData)}
                          </Link>
                          <p className="text-[10px] text-slate-600 font-mono">{app.applicationNumber}</p>
                        </div>
                      </div>
                      <Badge
                        variant={app.status === 'APPROVED' ? 'success' : 'danger'}
                        className="text-[8px] uppercase font-bold py-0.5 px-1.5"
                      >
                        {app.status === 'APPROVED' ? '✓ Sanctioned' : '✗ Rejected'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column: Data Quality Mismatches */}
        <div>
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl h-full flex flex-col">
            <CardHeader className="border-b border-slate-850">
              <CardTitle className="text-sm text-white font-bold flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-rose-500" /> Active Discrepancy Audits ({conflicts.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 flex-grow">
              <p className="text-xs text-slate-400 leading-relaxed">
                GovConnect detected field variations across disparate databases. Click either verified value below to resolve and auto-resume the pipeline:
              </p>

              {conflicts.length > 0 ? (
                <div className="space-y-4">
                  {conflicts.map((c: any) => (
                    <div key={c.id} className="p-3.5 bg-slate-950 border border-slate-850 rounded-xl space-y-3 text-xs leading-normal">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] uppercase font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded">
                          Field: {c.field}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">App #{c.application?.applicationNumber || c.applicationId?.slice(0, 8)}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[10px] pt-1">
                        <button 
                          onClick={() => resolveConflict(c.id, c.value1)}
                          className="text-left p-2.5 bg-slate-900 border border-slate-850 rounded-xl hover:border-gold/50 transition group"
                        >
                          <span className="text-slate-500 uppercase font-bold block mb-1">{c.department1}</span>
                          <span className="text-slate-200 font-mono font-bold group-hover:text-gold transition">{c.value1}</span>
                          <span className="text-[8px] text-slate-600 block mt-1">Accept this value</span>
                        </button>
                        <button 
                          onClick={() => resolveConflict(c.id, c.value2)}
                          className="text-left p-2.5 bg-slate-900 border border-slate-850 rounded-xl hover:border-gold/50 transition group"
                        >
                          <span className="text-slate-500 uppercase font-bold block mb-1">{c.department2}</span>
                          <span className="text-slate-200 font-mono font-bold group-hover:text-gold transition">{c.value2}</span>
                          <span className="text-[8px] text-slate-600 block mt-1">Accept this value</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-slate-500 text-xs italic bg-slate-950/40 border border-dashed border-slate-850 rounded-2xl">
                  All cross-department data records are synchronized with 100% confidence.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
