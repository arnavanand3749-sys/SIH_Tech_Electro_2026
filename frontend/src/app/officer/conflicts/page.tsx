'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { API } from '@/lib/api';
import { AlertTriangle, CheckCircle, RefreshCw, ShieldAlert } from 'lucide-react';

export default function OfficerConflictsPage() {
  const [conflicts, setConflicts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [resolving, setResolving] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchConflicts = async () => {
    setLoading(true);
    try {
      const data = await API.get('/data-quality/conflicts');
      setConflicts(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConflicts();
    const interval = setInterval(fetchConflicts, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleResolve = async (id: string, approvedValue: string) => {
    setResolving(id);
    try {
      await API.patch(`/data-quality/conflicts/${id}/resolve`, { approvedValue });
      setSuccessMsg('Conflict resolved. Workflow auto-resumed if all blocks cleared.');
      fetchConflicts();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (e) {
      console.error(e);
    } finally {
      setResolving(null);
    }
  };

  const active = conflicts.filter((c: any) => c.status === 'DETECTED');
  const resolved = conflicts.filter((c: any) => c.status === 'RESOLVED');

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1">Cross-Department Data Conflicts</h1>
          <p className="text-slate-400 text-sm">Investigate and resolve field-level discrepancies flagged by the interop layer.</p>
        </div>
        <Button onClick={fetchConflicts} disabled={loading} className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs">
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} /> Refresh
        </Button>
      </div>

      {/* Success Alert */}
      {successMsg && (
        <div className="mb-6 p-4 bg-emerald-950/30 border border-emerald-800/30 text-emerald-400 rounded-xl text-xs leading-relaxed animate-pulse flex items-center gap-2">
          <CheckCircle className="h-4 w-4 flex-shrink-0" /> {successMsg}
        </div>
      )}

      {/* Stats Bar */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl">
            <AlertTriangle className="h-6 w-6 text-rose-500" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Active Conflicts</p>
            <p className="text-2xl font-extrabold text-white">{active.length}</p>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
            <CheckCircle className="h-6 w-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Resolved</p>
            <p className="text-2xl font-extrabold text-white">{resolved.length}</p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16 text-slate-500 text-sm">Loading conflict queue...</div>
      ) : active.length === 0 && resolved.length === 0 ? (
        <Card className="bg-slate-900 border-slate-800 text-slate-100">
          <CardContent className="py-16 text-center">
            <ShieldAlert className="h-12 w-12 text-slate-700 mx-auto mb-4" />
            <p className="text-slate-500 text-sm">No data conflicts in queue. Cross-department registries are in sync.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {/* Active Conflicts */}
          {active.length > 0 && (
            <div>
              <h2 className="text-xs uppercase tracking-widest text-rose-500 font-bold mb-4 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" /> Requires Resolution ({active.length})
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {active.map((c: any) => (
                  <Card key={c.id} className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl hover:border-rose-500/20 transition">
                    <CardContent className="p-5 space-y-4">
                      {/* Conflict Header */}
                      <div className="flex justify-between items-start">
                        <div>
                          <Badge variant="danger" className="text-[9px] uppercase font-bold py-0.5 px-2 mb-2">Mismatch</Badge>
                          <p className="text-white font-bold text-sm">Field: <span className="text-gold font-mono">{c.field}</span></p>
                          <p className="text-[10px] text-slate-500 mt-0.5">
                            App: <span className="font-mono">{c.application?.applicationNumber || c.applicationId}</span>
                          </p>
                        </div>
                      </div>

                      {/* Value Comparison */}
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => handleResolve(c.id, c.value1)}
                          disabled={resolving === c.id}
                          className="text-left p-3 bg-slate-950 border border-slate-850 rounded-xl hover:border-emerald-500/30 hover:bg-emerald-950/10 transition group"
                        >
                          <span className="text-[9px] uppercase font-bold text-slate-500 block mb-1 tracking-wider">{c.department1}</span>
                          <span className="text-slate-200 font-mono font-bold text-sm block group-hover:text-emerald-400 transition">{c.value1}</span>
                          <span className="text-[8px] text-slate-600 mt-1 block">Click to accept</span>
                        </button>
                        <button
                          onClick={() => handleResolve(c.id, c.value2)}
                          disabled={resolving === c.id}
                          className="text-left p-3 bg-slate-950 border border-slate-850 rounded-xl hover:border-emerald-500/30 hover:bg-emerald-950/10 transition group"
                        >
                          <span className="text-[9px] uppercase font-bold text-slate-500 block mb-1 tracking-wider">{c.department2}</span>
                          <span className="text-slate-200 font-mono font-bold text-sm block group-hover:text-emerald-400 transition">{c.value2}</span>
                          <span className="text-[8px] text-slate-600 mt-1 block">Click to accept</span>
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Resolved Conflicts */}
          {resolved.length > 0 && (
            <div>
              <h2 className="text-xs uppercase tracking-widest text-emerald-500 font-bold mb-4 flex items-center gap-2">
                <CheckCircle className="h-4 w-4" /> Previously Resolved ({resolved.length})
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {resolved.map((c: any) => (
                  <div key={c.id} className="bg-slate-950 border border-slate-850 rounded-xl p-4 flex items-center justify-between opacity-60">
                    <div>
                      <p className="text-xs text-slate-400 font-bold">
                        <span className="font-mono text-slate-500">{c.field}</span> — {c.department1} vs {c.department2}
                      </p>
                      <p className="text-[10px] text-slate-600 mt-0.5">App: {c.application?.applicationNumber || c.applicationId}</p>
                    </div>
                    <Badge variant="success" className="text-[8px] uppercase py-0.5 px-2">Resolved</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
