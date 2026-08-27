'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { API } from '@/lib/api';
import { formatDate, getSchemeName } from '@/lib/utils';
import Link from 'next/link';
import { FileText, Search, Filter, ArrowUpRight } from 'lucide-react';

export default function OfficerApplicationsPage() {
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  const fetchApps = () => {
    API.get('/applications')
      .then(setApps)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchApps();
    const interval = setInterval(fetchApps, 3000);
    return () => clearInterval(interval);
  }, []);

  const filtered = filter === 'ALL' ? apps : apps.filter((a: any) => a.status === filter);

  const statusColor = (status: string) => {
    switch (status) {
      case 'APPROVED': return 'success';
      case 'REJECTED': return 'danger';
      case 'ON_HOLD': return 'warning';
      default: return 'warning';
    }
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1">Application Registry</h1>
        <p className="text-slate-400 text-sm">Full inventory of all submitted citizen files across departments.</p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {['ALL', 'SUBMITTED', 'IN_PROGRESS', 'ON_HOLD', 'APPROVED', 'REJECTED'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-[10px] uppercase font-bold tracking-wider border transition ${
              filter === s
                ? 'bg-gold/10 border-gold/30 text-gold'
                : 'bg-slate-950 border-slate-850 text-slate-500 hover:text-slate-300 hover:border-slate-800'
            }`}
          >
            {s === 'ALL' ? 'All Files' : s.replace('_', ' ')}
          </button>
        ))}
        <span className="ml-auto text-[10px] text-slate-600 font-mono">{filtered.length} record(s)</span>
      </div>

      {/* Table Card */}
      <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
        <CardContent className="p-0">
          {loading ? (
            <div className="text-center py-16 text-slate-500 text-sm">Loading records...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-600 text-xs italic">No applications match the selected filter.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-850">
                    <th className="text-left py-3.5 px-5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Ref #</th>
                    <th className="text-left py-3.5 px-5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Type</th>
                    <th className="text-left py-3.5 px-5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Status</th>
                    <th className="text-left py-3.5 px-5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Filed On</th>
                    <th className="text-right py-3.5 px-5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  {filtered.map((app: any) => (
                    <tr key={app.id} className="hover:bg-slate-950/50 transition">
                      <td className="py-3.5 px-5">
                        <span className="font-mono text-slate-300 font-bold">{app.applicationNumber}</span>
                      </td>
                      <td className="py-3.5 px-5 text-slate-300 font-semibold">{getSchemeName(app.type, app.submittedData)}</td>
                      <td className="py-3.5 px-5">
                        <Badge variant={statusColor(app.status)} className="text-[9px] uppercase font-bold py-0.5 px-2">
                          {app.status === 'ON_HOLD' ? 'Action Needed' : app.status}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-5 text-slate-500 font-mono text-[10px]">{formatDate(app.createdAt)}</td>
                      <td className="py-3.5 px-5 text-right">
                        <Link href={`/officer/application/${app.id}`}>
                          <Button size="sm" variant="outline" className="border-slate-850 hover:bg-slate-900 text-slate-400 hover:text-gold text-[10px] font-bold py-1 px-3 flex items-center gap-1 ml-auto">
                            Review <ArrowUpRight className="h-3 w-3" />
                          </Button>
                        </Link>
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
