'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { API } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import { ScrollText, Search, Filter, RefreshCw } from 'lucide-react';

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('ALL');

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const data = await API.get('/audit/logs');
      setLogs(data);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  useEffect(() => { fetchLogs(); }, []);

  const filtered = logs.filter((log: any) => {
    const matchSearch = !search || 
      (log.action || '').toLowerCase().includes(search.toLowerCase()) ||
      (log.resourceType || '').toLowerCase().includes(search.toLowerCase()) ||
      (log.departmentName || '').toLowerCase().includes(search.toLowerCase());
    const matchAction = actionFilter === 'ALL' || log.action === actionFilter;
    return matchSearch && matchAction;
  });

  const uniqueActions = Array.from(new Set(logs.map((l: any) => l.action).filter(Boolean)));

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1">System Audit Trail</h1>
          <p className="text-slate-400 text-sm">Immutable, tamper-proof log of all operations and data access across the platform.</p>
        </div>
        <Button onClick={fetchLogs} disabled={loading} className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs">
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} /> Refresh
        </Button>
      </div>

      {/* Filter Bar */}
      <Card className="mb-6 bg-slate-900 border-slate-800 text-slate-100 shadow-lg">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg pl-9 pr-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-gold/40 transition"
                  placeholder="Search actions, resources, departments..."
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">Action Filter</label>
              <select
                value={actionFilter}
                onChange={(e) => setActionFilter(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-gold/40 transition appearance-none"
              >
                <option value="ALL">All Actions</option>
                {uniqueActions.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-600 font-mono">{filtered.length} record(s) matching</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Table */}
      <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
        <CardContent className="p-0">
          {loading ? (
            <div className="text-center py-16 text-slate-500 text-sm">Loading audit trail...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-600 text-xs italic">No audit entries match your query.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-850">
                    <th className="text-left py-3.5 px-5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Timestamp</th>
                    <th className="text-left py-3.5 px-5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Action</th>
                    <th className="text-left py-3.5 px-5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Resource</th>
                    <th className="text-left py-3.5 px-5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Department</th>
                    <th className="text-left py-3.5 px-5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  {filtered.map((log: any, idx: number) => (
                    <tr key={log.id || idx} className="hover:bg-slate-950/50 transition">
                      <td className="py-3 px-5 text-slate-500 font-mono text-[10px]">{formatDate(log.timestamp || log.createdAt)}</td>
                      <td className="py-3 px-5">
                        <span className="text-slate-300 font-semibold">{log.action}</span>
                      </td>
                      <td className="py-3 px-5 text-slate-400">
                        {log.resourceType && <span className="font-mono">{log.resourceType}</span>}
                        {log.resourceId && <span className="text-slate-600 ml-1">#{log.resourceId.slice(0, 8)}</span>}
                      </td>
                      <td className="py-3 px-5 text-slate-500">{log.departmentName || '—'}</td>
                      <td className="py-3 px-5">
                        <Badge variant={log.success ? 'success' : 'danger'} className="text-[8px] uppercase py-0.5 px-2">
                          {log.success ? 'OK' : 'FAIL'}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
