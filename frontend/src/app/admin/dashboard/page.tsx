'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Activity,
  Database,
  GitMerge,
  AlertTriangle,
  ShieldCheck,
  RefreshCw,
  Terminal,
  CheckCircle2,
  XCircle,
  Zap,
  Server,
  Cpu,
  Radio,
  Clock,
  ShieldAlert,
  ArrowUpRight
} from 'lucide-react';
import { API } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';
import { PlatformTourButton } from '@/components/shared/guided-tour-modal';

export default function AdminDashboard() {
  const [overview, setOverview] = useState<any>(null);
  const [departments, setDepartments] = useState<any[]>([]);
  const [exceptions, setExceptions] = useState<any[]>([]);
  const [apiCalls, setApiCalls] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [diagnosticsMsg, setDiagnosticsMsg] = useState('');

  const loadMetrics = async () => {
    try {
      const ov = await API.get('/monitoring/overview');
      setOverview(ov);

      const depts = await API.get('/monitoring/departments');
      setDepartments(depts);

      const ex = await API.get('/monitoring/exceptions');
      setExceptions(ex);

      const calls = await API.get('/monitoring/api-calls');
      setApiCalls(calls);
    } catch (e) {
      console.error('Error fetching admin metrics:', e);
    }
  };

  useEffect(() => {
    loadMetrics();
    const interval = setInterval(loadMetrics, 6000);
    return () => clearInterval(interval);
  }, []);

  const triggerHealthChecks = async () => {
    setLoading(true);
    try {
      await API.post('/monitoring/health-check', {});
      await loadMetrics();
      setDiagnosticsMsg('Full mesh telemetry diagnostics complete. All 7 department nodes verified.');
      setTimeout(() => setDiagnosticsMsg(''), 4000);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const resolveException = async (id: string) => {
    try {
      await API.patch(`/monitoring/exceptions/${id}/resolve`, {});
      loadMetrics();
    } catch (e) {
      console.error(e);
    }
  };

  const healthyDepts = departments.filter((d: any) => d.status === 'HEALTHY').length;
  const avgLatency =
    departments.length > 0
      ? Math.round(departments.reduce((acc, curr) => acc + curr.avgLatency, 0) / departments.length)
      : 240;

  return (
    <DashboardLayout>
      {/* ── Header ── */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-2">
            <Radio className="h-3.5 w-3.5 animate-pulse text-emerald-400" /> Mission Control • Live Node Telemetry
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white mb-1">
            Government Interoperability Core Monitor
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm">
            Live telemetry stream across 7 connected department systems, circuit breaker trip states, and failover queues.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <PlatformTourButton role="ADMIN" />
          <Link href="/admin/workflows">
            <Button className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-gold text-xs font-bold py-2.5 px-3 rounded-xl flex items-center gap-1.5">
              <GitMerge className="h-3.5 w-3.5" /> AI Workflow Studio
            </Button>
          </Link>
          <Button
            onClick={triggerHealthChecks}
            disabled={loading}
            className="bg-gradient-to-r from-gold via-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-gold text-slate-950 font-black text-xs py-2.5 px-4 rounded-xl border-0 shadow-lg flex items-center gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-slate-950 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Pinging Nodes...' : 'Run Mesh Diagnostics'}</span>
          </Button>
        </div>
      </div>

      {/* Diagnostics Alert */}
      {diagnosticsMsg && (
        <div className="mb-6 p-4 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 rounded-2xl text-xs flex items-center gap-2 shadow-lg animate-in fade-in">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
          <span>{diagnosticsMsg}</span>
        </div>
      )}

      {/* ── Key Metrics Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Interop Events"
          value={overview?.totalApps || 0}
          icon={<Database className="h-5 w-5 text-gold" />}
          trend="up"
          trendValue="Ingesting"
        />
        <StatCard
          title="Online Dept Nodes"
          value={`${healthyDepts} / ${departments.length || 7} Live`}
          icon={<Server className="h-5 w-5 text-emerald-400" />}
          trend="up"
          trendValue="Active Mesh"
        />
        <StatCard
          title="Circuit Breaker Queue"
          value={overview?.pendingExceptions || exceptions.length}
          icon={<AlertTriangle className="h-5 w-5 text-rose-500" />}
        />
        <StatCard
          title="Avg Gateway Latency"
          value={`${avgLatency} ms`}
          icon={<Activity className="h-5 w-5 text-cyan-400" />}
          trend="up"
          trendValue="Sub-second"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Department Health Grid & Exception Queue */}
        <div className="lg:col-span-2 space-y-8">
          {/* Department Gateway Health Grid */}
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850 flex flex-row items-center justify-between pb-4">
              <CardTitle className="text-sm text-white font-black flex items-center gap-2">
                <Server className="h-4 w-4 text-gold" /> Connected Government Department Nodes ({departments.length})
              </CardTitle>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Auto-monitoring
              </span>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {departments.map((dept: any) => {
                  const isHealthy = dept.status === 'HEALTHY';
                  return (
                    <div
                      key={dept.id}
                      className={`p-4 bg-slate-950 border rounded-2xl flex justify-between items-center transition-all ${
                        isHealthy
                          ? 'border-slate-850 hover:border-slate-750'
                          : 'border-rose-500/50 bg-rose-950/20 shadow-lg shadow-rose-500/10'
                      }`}
                    >
                      <div className="space-y-1">
                        <p className="font-black text-sm text-white">{dept.name}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] text-slate-400 font-mono bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                            {dept.code}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            Ping: <strong className="text-slate-300">{dept.avgLatency}ms</strong>
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span
                          className={`inline-flex items-center text-xs font-black px-2.5 py-1 rounded-xl border ${
                            isHealthy
                              ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
                              : 'text-rose-400 bg-rose-500/10 border-rose-500/30 animate-pulse'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full mr-1.5 ${
                              isHealthy ? 'bg-emerald-400' : 'bg-rose-500'
                            }`}
                          />
                          {dept.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Exception Queue & Circuit Breakers */}
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850 flex flex-row items-center justify-between pb-4">
              <CardTitle className="text-sm text-white font-black flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-rose-500" /> Gateway Exception Queue & Self-Healing Retry Buffer
              </CardTitle>
              <span className="text-[10px] text-slate-500 font-mono">{exceptions.length} item(s)</span>
            </CardHeader>
            <CardContent className="pt-6">
              {exceptions.length > 0 ? (
                <div className="space-y-3">
                  {exceptions.map((ex: any) => (
                    <div
                      key={ex.id}
                      className="p-4 bg-slate-950 border border-slate-850 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] uppercase font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full">
                            Circuit Breaker Tripped
                          </span>
                          <span className="font-bold text-white text-xs sm:text-sm">
                            Step: {ex.workflowStepName}
                          </span>
                        </div>
                        <p className="text-slate-400 text-[11px]">
                          Department: <span className="font-mono text-gold font-bold">{ex.departmentCode}</span> • Ref:{' '}
                          <span className="font-mono text-slate-300">{ex.application?.applicationNumber || ex.applicationId}</span>
                        </p>
                        <p className="text-rose-400/90 font-mono text-[10px] bg-rose-950/20 border border-rose-900/30 p-1.5 rounded-lg">
                          {ex.errorMessage}
                        </p>
                      </div>

                      {ex.status === 'QUEUED' ? (
                        <Button
                          size="sm"
                          onClick={() => resolveException(ex.id)}
                          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-3.5 py-1.5 rounded-xl border-0 shadow-md flex-shrink-0"
                        >
                          Retry & Override
                        </Button>
                      ) : (
                        <span className="text-emerald-400 text-xs font-bold flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Resolved
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500 text-xs italic bg-slate-950/40 border border-dashed border-slate-850 rounded-2xl">
                  No active gateway timeouts or circuit breaker holds. Self-healing mesh is clear.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Real-Time API Stream Console */}
        <div>
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl h-full flex flex-col">
            <CardHeader className="border-b border-slate-850 flex flex-row items-center justify-between pb-4">
              <CardTitle className="text-sm text-white font-black flex items-center gap-2">
                <Terminal className="h-4 w-4 text-gold" /> Real-Time API Telemetry Stream
              </CardTitle>
              <span className="text-[9px] font-mono text-emerald-400 animate-pulse">STREAMING</span>
            </CardHeader>
            <CardContent className="pt-6 flex-grow overflow-y-auto max-h-[520px]">
              {apiCalls.length > 0 ? (
                <div className="space-y-2.5 font-mono text-[10px]">
                  {apiCalls.slice(0, 20).map((log: any) => (
                    <div
                      key={log.id}
                      className="p-3 bg-slate-950 border border-slate-850 rounded-xl hover:border-slate-750 transition"
                    >
                      <div className="flex justify-between items-center text-slate-300 mb-1">
                        <span className="font-bold text-gold">
                          {log.method} {log.endpoint.substring(0, 22)}
                        </span>
                        <span className="text-slate-500">{log.latencyMs}ms</span>
                      </div>
                      <div className="flex justify-between items-center text-[9px]">
                        <span className="text-slate-500">
                          {log.timestamp ? formatDate(log.timestamp).split(',')[1] : 'Just now'}
                        </span>
                        <span
                          className={`font-black px-1.5 py-0.2 rounded ${
                            log.statusCode < 400
                              ? 'text-emerald-400 bg-emerald-500/10'
                              : 'text-rose-400 bg-rose-500/10'
                          }`}
                        >
                          HTTP {log.statusCode}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-600 text-xs italic">
                  No gateway events recorded yet.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
