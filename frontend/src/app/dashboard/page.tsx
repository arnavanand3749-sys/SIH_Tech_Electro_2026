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
  CheckCircle,
  Shield,
  Plus,
  ArrowRight,
  ExternalLink,
  Layers,
  Search,
  CheckCircle2,
  Lock,
  ArrowUpRight,
  TrendingUp,
  AlertCircle,
  Building2
} from 'lucide-react';
import Link from 'next/link';
import { API } from '@/lib/api';
import { formatDate, getSchemeName } from '@/lib/utils';
import { SCHEMES, GovernmentScheme } from '@/lib/schemes';
import { PlatformTourButton } from '@/components/shared/guided-tour-modal';

export default function CitizenDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const loadDashboard = async () => {
    try {
      const res = await API.get('/dashboard/citizen');
      setData(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const categories = [
    { id: 'ALL', label: 'All Schemes (29)' },
    { id: 'INTERNATIONAL', label: '🌍 MEA & Diaspora (5)' },
    { id: 'EDUCATION', label: '🎓 Education & Merit (4)' },
    { id: 'HEALTH', label: '🏥 Healthcare & ABHA (4)' },
    { id: 'AGRICULTURE', label: '🌾 Agriculture (4)' },
    { id: 'HOUSING', label: '🏡 Housing (3)' },
    { id: 'FINANCE', label: '💼 MSME & Loans (4)' },
    { id: 'ENERGY', label: '⚡ Solar & Energy (4)' },
    { id: 'SKILLS', label: '🛠️ Skills & Artisans (4)' },
  ];

  const filteredSchemes = SCHEMES.filter((s) => {
    const matchesCategory = selectedCategory === 'ALL' || s.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.benefit.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.ministry.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <DashboardLayout>
      {/* ── Official Citizen Header Banner ── */}
      <div className="mb-6 p-6 rounded-xl bg-[#0E1A30] border border-[#1C2F50] shadow-sm">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded flex items-center gap-1">
                <Shield className="h-3 w-3" /> DPDP Sovereign Consent Active
              </span>
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 px-2 py-0.5 rounded flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> Aadhaar Seeded e-KYC Verified
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              National Citizen Services Portal
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-0.5 max-w-2xl leading-relaxed">
              Unified Single Window for Central & State Welfare Schemes. Identity, academic, and income credentials auto-verified across 7 government departments.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <PlatformTourButton role="CITIZEN" />
            <Link href="/consent">
              <Button className="bg-[#0A1426] hover:bg-[#101E38] border border-[#182845] text-slate-200 text-xs py-2 px-3.5 rounded-lg flex items-center gap-1.5 shadow-sm">
                <Lock className="h-3.5 w-3.5 text-slate-400" /> Manage DPDP Consents
              </Button>
            </Link>
            <Link href="/apply">
              <Button className="bg-[#E65100] hover:bg-[#CC4400] text-white font-bold px-4 py-2 rounded-lg border-0 shadow-sm flex items-center gap-1.5 text-xs transition active:scale-[0.99]">
                <Plus className="h-4 w-4" /> Browse 29 Schemes
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Official Metrics ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Active Applications"
          value={data?.appsCount || 0}
          icon={<FileText className="h-5 w-5" />}
          trend="up"
          trendValue="In-progress"
        />
        <StatCard
          title="DPDP Active Consents"
          value={data?.consentsCount || 0}
          icon={<Shield className="h-5 w-5 text-emerald-400" />}
          trend="up"
          trendValue="Valid"
        />
        <StatCard
          title="Connected Depts"
          value="7 Registries"
          icon={<Layers className="h-5 w-5 text-blue-400" />}
        />
        <StatCard
          title="Official Notices"
          value={data?.unreadNotifications || 0}
          icon={<CheckCircle className="h-5 w-5 text-amber-400" />}
        />
      </div>

      {/* ── Application Tracking Dossiers ── */}
      <div className="mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-sm text-white font-bold flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-400" /> Active Application Pipeline Trackers
            </CardTitle>
            <span className="text-[10px] text-slate-400 font-mono">Real-time Step Progression</span>
          </CardHeader>
          <CardContent className="pt-4">
            {loading ? (
              <div className="text-center py-6 text-slate-400 text-xs">Querying National Gateway Log...</div>
            ) : data?.appsCount > 0 ? (
              <ApplicationsFeed />
            ) : (
              <div className="text-center py-8 text-slate-400 text-xs bg-[#070D18] border border-dashed border-[#182845] rounded-xl max-w-md mx-auto p-5">
                <p className="font-bold text-white text-sm mb-1">No Active Applications</p>
                <p className="mb-3 text-slate-400 text-xs">
                  Apply for any central or state scheme to initiate automated verification.
                </p>
                <Link href="/apply/scholarship">
                  <Button size="sm" className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-xs py-1.5 px-3 rounded-lg">
                    Apply for Higher Education Scholarship →
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* ── Scheme Catalog & Fast Apply ── */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Building2 className="h-4.5 w-4.5 text-[#FF8833]" /> National & International Government Schemes Registry
            </h2>
            <p className="text-xs text-slate-400">
              Direct verification across 29 central and international diaspora schemes.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scheme or ministry..."
              className="w-full bg-[#070D18] border border-[#182845] rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 mb-4 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#1D4ED8] text-white shadow-sm font-bold'
                  : 'bg-[#0E1A30] border border-[#182845] text-slate-300 hover:text-white hover:bg-[#13223E]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Schemes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSchemes.slice(0, 9).map((scheme) => {
            const Icon = scheme.icon;
            const isClickable = scheme.applyUrl && scheme.applyUrl !== '#';

            return (
              <div
                key={scheme.id}
                className="p-4 bg-[#0E1A30] border border-[#182845] hover:border-blue-500/60 rounded-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="p-2 bg-[#070D18] border border-[#182845] rounded-lg">
                      <Icon className="h-4.5 w-4.5 text-blue-400" />
                    </div>
                    <span className="text-[9px] uppercase font-bold text-slate-300 bg-[#070D18] border border-[#182845] px-2 py-0.5 rounded">
                      {scheme.badge}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-white line-clamp-1">
                    {scheme.title}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-medium line-clamp-1 mt-0.5">
                    {scheme.ministry}
                  </p>

                  <div className="mt-2.5 p-2 bg-[#070D18] border border-[#182845] rounded-lg">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block mb-0.5">Entitlement / Benefit</span>
                    <p className="text-xs font-semibold text-emerald-400 line-clamp-1">{scheme.benefit}</p>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#182845] flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400">
                    {scheme.connectedDepts.length} Depts Connected
                  </span>

                  {isClickable ? (
                    <Link
                      href={scheme.applyUrl}
                      className="text-xs font-bold text-blue-400 hover:underline flex items-center gap-1"
                    >
                      <span>1-Click Apply</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  ) : (
                    <span className="text-[10px] text-slate-500 font-mono">Modernized</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredSchemes.length > 9 && (
          <div className="mt-4 text-center">
            <Link href="/apply">
              <Button className="bg-[#0E1A30] hover:bg-[#142442] border border-[#182845] text-slate-200 text-xs py-2 px-5 rounded-lg font-semibold">
                View All {filteredSchemes.length} Schemes in National Directory →
              </Button>
            </Link>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

function ApplicationsFeed() {
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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

  const schemeTitle = (type: string) => {
    switch (type) {
      case 'AYUSHMAN_BHARAT':
        return 'Ayushman Bharat (PM-JAY) Golden Card';
      case 'PM_KISAN':
        return 'PM-KISAN Samman Nidhi Income Support';
      case 'PMAY_HOUSING':
        return 'PMAY Credit-Linked Housing Subsidy';
      default:
        return 'National Merit Scholarship (Higher Education)';
    }
  };

  if (loading && apps.length === 0) {
    return <div className="text-center py-4 text-slate-400 text-xs font-mono">Loading active applications...</div>;
  }

  if (apps.length === 0) {
    return (
      <div className="text-center py-8 text-slate-400 text-xs bg-[#070D18] border border-dashed border-[#182845] rounded-xl max-w-md mx-auto p-5">
        <p className="font-bold text-white text-sm mb-1">No Active Applications</p>
        <p className="mb-3 text-slate-400 text-xs">
          Apply for any central or state scheme below to initiate automated verification.
        </p>
        <Link href="/apply/scholarship">
          <Button size="sm" className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-xs py-1.5 px-3 rounded-lg">
            Apply for Higher Education Scholarship →
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {apps.map((app: any) => {
        const exec = app.workflowExecutions?.[0];
        const steps = exec?.workflowDefinition?.steps ? JSON.parse(exec.workflowDefinition.steps) : [];
        const totalSteps = steps.length || 6;
        const isApproved = app.status === 'APPROVED';
        const currentStep = isApproved ? totalSteps : (exec?.currentStepIndex || app.currentStep || 0);
        const percent = Math.min(100, Math.round((currentStep / totalSteps) * 100));

        return (
          <div
            key={app.id}
            className="p-4 bg-[#070D18] border border-[#182845] hover:border-[#2D4A77] rounded-xl transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/application/${app.id}`}
                  className="font-bold text-white text-sm hover:text-blue-400 transition flex items-center gap-1.5"
                >
                  {getSchemeName(app.type, app.submittedData)} <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                </Link>
                <Badge
                  variant={isApproved ? 'success' : app.status === 'REJECTED' ? 'danger' : 'warning'}
                  className="text-[9px] uppercase font-bold py-0.5 px-2 rounded"
                >
                  {app.status === 'ON_HOLD' ? 'Action Required' : app.status}
                </Badge>
              </div>

              <p className="text-[11px] text-slate-400 font-mono">
                Ref: <span className="text-slate-200 font-bold">{app.applicationNumber}</span> • Filed: {formatDate(app.createdAt)}
              </p>

              {/* Progress Indicator */}
              <div className="flex items-center gap-3 pt-1">
                <div className="w-36 h-1.5 bg-slate-900 rounded-full border border-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isApproved ? 'bg-emerald-400 w-full' : app.status === 'REJECTED' ? 'bg-rose-500 w-full' : 'bg-blue-500'
                    }`}
                    style={{ width: `${isApproved ? 100 : percent}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono text-slate-400 font-bold">
                  {isApproved ? 'All 6 Steps Verified (100%)' : `${currentStep} of ${totalSteps} Steps (${percent}%)`}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <Link href={`/application/${app.id}`}>
                <Button
                  size="sm"
                  className="bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-bold py-1.5 px-4 rounded-lg flex items-center gap-1.5 shadow-sm"
                >
                  <span>Track Pipeline</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
