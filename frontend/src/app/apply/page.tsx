'use client';
import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  Sparkles,
  Search,
  CheckCircle2,
  Clock,
  Archive,
  Layers,
  GraduationCap,
  HeartPulse,
  Tractor,
  Home as HomeIcon,
  Briefcase,
  Flame,
  Zap,
  Hammer,
  Globe2,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { SCHEMES, GovernmentScheme } from '@/lib/schemes';

export default function SchemesCatalogPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const categories = [
    { id: 'ALL', label: 'All Sectors', icon: Sparkles },
    { id: 'INTERNATIONAL', label: 'International & Diaspora (MEA)', icon: Globe2 },
    { id: 'EDUCATION', label: 'Education & Merit', icon: GraduationCap },
    { id: 'HEALTH', label: 'Healthcare & ABHA', icon: HeartPulse },
    { id: 'AGRICULTURE', label: 'Agriculture & Land', icon: Tractor },
    { id: 'HOUSING', label: 'Urban & Housing', icon: HomeIcon },
    { id: 'FINANCE', label: 'MSME & Finance', icon: Briefcase },
    { id: 'SOCIAL', label: 'Social & Clean Energy', icon: Flame },
    { id: 'ENERGY', label: 'Solar & Renewable', icon: Zap },
    { id: 'SKILLS', label: 'Skills & Artisans', icon: Hammer }
  ];

  const filteredSchemes = SCHEMES.filter(s => {
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) ||
                        s.ministry.toLowerCase().includes(search.toLowerCase()) ||
                        s.description.toLowerCase().includes(search.toLowerCase()) ||
                        s.benefit.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'ALL' || s.category === selectedCategory;
    const matchStatus = selectedStatus === 'ALL' || s.status === selectedStatus;
    return matchSearch && matchCat && matchStatus;
  });

  const activeCount = SCHEMES.filter(s => s.status === 'ACTIVE').length;
  const upcomingCount = SCHEMES.filter(s => s.status === 'UPCOMING').length;
  const deprecatedCount = SCHEMES.filter(s => s.status === 'DEPRECATED').length;

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[10px] font-bold uppercase tracking-widest mb-2">
              <Sparkles className="h-3.5 w-3.5" /> Unified National & International Interoperability Registry (29 Schemes)
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              National & International Government Schemes Directory
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
              Complete index of national welfare schemes, international diaspora & MEA mission portals, upcoming renewable pipelines, and legacy archived programs integrated with GovConnect&apos;s DPDP consent fabric.
            </p>
          </div>
        </div>
      </div>

      {/* Search & Status Filter Bar */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by scheme, ministry, passport, or benefits..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-gold/50 transition"
            />
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedStatus('ALL')}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition whitespace-nowrap ${
                selectedStatus === 'ALL'
                  ? 'bg-gold text-slate-950 shadow-md shadow-gold/10 font-extrabold'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              All Schemes ({SCHEMES.length})
            </button>
            <button
              onClick={() => setSelectedStatus('ACTIVE')}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedStatus === 'ACTIVE'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10 font-extrabold'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Interop ({activeCount})
            </button>
            <button
              onClick={() => setSelectedStatus('UPCOMING')}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedStatus === 'UPCOMING'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10 font-extrabold'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Clock className="h-3 w-3" />
              Upcoming Missions ({upcomingCount})
            </button>
            <button
              onClick={() => setSelectedStatus('DEPRECATED')}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedStatus === 'DEPRECATED'
                  ? 'bg-slate-700 text-white shadow-md font-extrabold'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Archive className="h-3 w-3 text-slate-400" />
              Legacy / Subsumed ({deprecatedCount})
            </button>
          </div>
        </div>

        {/* 9 Sector Category Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-2 rounded-xl text-[10px] font-bold tracking-wider transition whitespace-nowrap flex items-center gap-1.5 border ${
                  selectedCategory === cat.id
                    ? 'bg-slate-800 border-gold/50 text-gold shadow-sm'
                    : 'bg-slate-950/80 border-slate-850 text-slate-400 hover:text-white hover:border-slate-800'
                }`}
              >
                <Icon className="h-3 w-3" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map((scheme) => {
          const Icon = scheme.icon;
          const isUpcoming = scheme.status === 'UPCOMING';
          const isDeprecated = scheme.status === 'DEPRECATED';

          return (
            <Card
              key={scheme.id}
              className={`bg-slate-900 border ${scheme.borderColor} text-slate-100 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative group ${
                isDeprecated ? 'opacity-70 bg-slate-950/60' : ''
              }`}
            >
              <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${scheme.accent} rounded-bl-full blur-2xl pointer-events-none`} />

              <CardHeader className="border-b border-slate-850 pb-4 relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 bg-slate-950 border border-slate-850 rounded-xl group-hover:scale-105 transition shadow-md ${isDeprecated ? 'opacity-60' : ''}`}>
                      <Icon className={`h-6 w-6 ${scheme.iconColor}`} />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono uppercase font-bold text-slate-400 block truncate max-w-[170px]">
                        {scheme.ministry}
                      </span>
                      <CardTitle className="text-sm font-black text-white mt-0.5 group-hover:text-gold transition line-clamp-1">
                        {scheme.title}
                      </CardTitle>
                    </div>
                  </div>
                  <Badge
                    variant={isDeprecated ? 'danger' : isUpcoming ? 'warning' : 'success'}
                    className="text-[8px] uppercase font-bold px-1.5 py-0.5 whitespace-nowrap"
                  >
                    {isDeprecated ? 'Legacy / Subsumed' : isUpcoming ? 'Phase 2 Mission' : 'Active Interop'}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="pt-4 space-y-3 relative z-10 flex-grow text-xs">
                {/* Benefit Callout */}
                <div className="p-2.5 bg-slate-950/90 border border-slate-850 rounded-xl">
                  <span className="text-[9px] font-black uppercase text-gold tracking-wider block mb-0.5">
                    {isDeprecated ? 'Historical Benefit' : 'Direct Citizen / Diaspora Benefit'}
                  </span>
                  <span className="text-xs font-bold text-white block line-clamp-2">{scheme.benefit}</span>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                  {scheme.description}
                </p>

                {/* Legacy Subsumed Note */}
                {isDeprecated && scheme.legacyNote && (
                  <div className="p-2 bg-rose-950/20 border border-rose-500/20 rounded-lg text-[10px] text-rose-300">
                    ℹ️ <strong>Status Note:</strong> {scheme.legacyNote}
                  </div>
                )}

                {/* Connected Department Registries */}
                <div>
                  <span className="text-[9px] font-extrabold uppercase text-slate-500 tracking-wider block mb-1.5">
                    {isDeprecated ? 'Historical Data Sources' : 'Connected Registries & Foreign Missions'}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {scheme.connectedDepts.map((dept) => (
                      <span
                        key={dept}
                        className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-850 text-[9px] font-mono text-slate-300"
                      >
                        ⚡ {dept}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>

              <div className="p-4 pt-0 relative z-10">
                {isDeprecated ? (
                  <div className="w-full py-2 px-3 bg-slate-950 border border-slate-850 rounded-xl text-center text-[10px] text-slate-400 font-bold flex items-center justify-center gap-1.5">
                    <Archive className="h-3 w-3" />
                    <span>Archived — Migrated into OCI / Modern Stack</span>
                  </div>
                ) : isUpcoming ? (
                  <div className="w-full py-2 px-3 bg-slate-950 border border-amber-500/20 rounded-xl text-center text-[10px] text-amber-400 font-bold flex items-center justify-center gap-1.5">
                    <Clock className="h-3 w-3" />
                    <span>Connector in National Sandbox Testing</span>
                  </div>
                ) : (
                  <Link href={`${scheme.applyUrl}?scheme=${scheme.id}&title=${encodeURIComponent(scheme.title)}`} className="block w-full">
                    <Button className="w-full bg-gradient-to-r from-gold via-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-gold text-slate-950 font-black py-2 rounded-xl shadow-lg border-0 text-xs flex items-center justify-center gap-1.5 transition active:scale-[0.98]">
                      <span>Apply with 1-Click DPDP Consent</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
