'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Shield,
  Zap,
  CheckCircle2,
  Activity,
  Lock,
  ArrowRight,
  Server,
  AlertTriangle,
  Sparkles,
  User,
  Landmark,
  ShieldCheck,
  Cpu,
  Globe2,
  ChevronRight,
  Layers,
  Database,
  GitMerge,
  KeyRound,
  Check,
  Building2,
  FileCheck,
  PhoneCall,
  ExternalLink,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlatformTourButton } from '@/components/shared/guided-tour-modal';
import { useAuth } from '@/lib/auth-context';
import { API } from '@/lib/api';
import { SCHEMES } from '@/lib/schemes';

export default function LandingPage() {
  const { login } = useAuth();
  const router = useRouter();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredSuggestions = SCHEMES.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.ministry.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      // Just redirect to the apply/schemes page (you can pass query later if you want)
      router.push('/apply');
    }
  };

  const launchPortal = async (role: 'CITIZEN' | 'OFFICER' | 'ADMIN') => {
    const creds = {
      CITIZEN: { email: 'raj.kumar@email.com', password: 'password123' },
      OFFICER: { email: 'officer@gov.in', password: 'password123' },
      ADMIN: { email: 'admin@gov.in', password: 'password123' }
    };
    try {
      const res = await API.post('/auth/login', creds[role]);
      login(res.token, res.user);
    } catch (e) {
      console.error(e);
      window.location.href = '/login';
    }
  };

  return (
    <div className="min-h-screen bg-[#070D18] text-slate-100 font-sans antialiased overflow-x-hidden">
      {/* ── National Tricolor Stripe ── */}
      <div className="h-1 bg-gradient-to-r from-[#FF671F] via-[#FFFFFF] to-[#046A38]" />

      {/* ── Official Gov Header Strip ── */}
      <div className="bg-[#050A14] border-b border-[#14223A] px-6 md:px-12 py-1.5 flex justify-between items-center text-[11px] text-slate-400 font-medium">
        <div className="flex items-center gap-3">
          <span className="text-slate-300 font-bold tracking-wide">भारत सरकार | Government of India</span>
          <span className="hidden md:inline text-slate-600">|</span>
          <span className="hidden md:inline text-slate-400">इलेक्ट्रॉनिकी और सूचना प्रौद्योगिकी मंत्रालय | Ministry of Electronics & IT</span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="text-slate-300 font-mono">Toll-Free Helpline: 1800-111-555</span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="text-slate-400">English / हिन्दी</span>
        </div>
      </div>

      {/* ── Main Government Portal Header ── */}
      <header className="border-b border-[#182845] bg-[#0A1426] sticky top-0 z-50 py-3 px-6 md:px-12 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#0E1E38] border border-[#1E3A66] rounded-lg shadow-sm">
            <Shield className="h-6 w-6 text-[#FF671F]" />
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-white">
                GovConnect
              </span>
              <span className="hidden sm:inline-block text-[9px] uppercase font-mono font-bold tracking-wider text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded">
                National Gateway
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-normal">
              National Federated Service Delivery Architecture
            </span>
          </div>
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-3">
          <PlatformTourButton role="CITIZEN" />
          <Link
            href="/apply"
            className="hidden md:inline-flex text-xs font-semibold text-slate-300 hover:text-white transition px-3 py-1.5 rounded-md hover:bg-[#101E38]"
          >
            29 National Schemes
          </Link>
          <Link
            href="/login"
            className="text-xs font-semibold text-slate-300 hover:text-white transition px-3 py-1.5"
          >
            Official Login
          </Link>
          <button
            onClick={() => launchPortal('CITIZEN')}
            className="bg-[#E65100] hover:bg-[#CC4400] text-white font-bold px-4 py-2 text-xs rounded-lg shadow-sm transition active:scale-[0.99] flex items-center gap-1.5 cursor-pointer"
          >
            <span>Citizen Portal Access</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      <main>
        {/* ── National Banner Section ── */}
        <section 
          className="relative border-b border-[#182845] py-16 px-6 md:px-12 text-center"
          style={{
            backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/India_Gate_in_New_Delhi_03-2016.jpg/1920px-India_Gate_in_New_Delhi_03-2016.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        >
          {/* Dark Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1426]/90 via-[#070D18]/85 to-[#070D18]"></div>
          
          <div className="relative z-10 max-w-4xl mx-auto">
            {/* ── National Emblem & Portal Branding ── */}
            <div className="flex flex-col items-center justify-center mb-8">
              {/* Using Wikimedia Commons for the State Emblem SVG */}
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" 
                alt="State Emblem of India" 
                className="h-24 sm:h-28 mb-4 brightness-0 invert opacity-90 drop-shadow-md"
              />
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-4xl sm:text-5xl font-bold tracking-tight text-white" style={{ fontFamily: "Arial, sans-serif" }}>govconnect.gov.in</span>
                <span className="bg-[#FFCC00] text-[#000000] text-[10px] sm:text-xs font-black px-1.5 py-0.5 rounded-sm uppercase tracking-wider relative -top-3 sm:-top-4">BETA</span>
              </div>
              <h2 className="text-sm sm:text-base font-semibold text-slate-200 tracking-wide mb-1">National Federated Service Delivery Gateway</h2>
              <p className="text-xs text-slate-400">Where Government Infrastructure Converges</p>
            </div>

            {/* ── Global Search Bar ── */}
            <div className="max-w-3xl mx-auto w-full mb-6 relative" ref={searchRef}>
              <div className="flex flex-col sm:flex-row shadow-2xl rounded-lg overflow-visible border border-[#2D4A77] focus-within:border-[#4A72B2] transition">
                <div className="bg-white flex items-center px-4 py-3 flex-1 relative">
                  <Search className="h-5 w-5 text-slate-400 mr-2 flex-shrink-0" />
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
                    onFocus={() => setShowSuggestions(true)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleSearchSubmit(); }}
                    placeholder="Search for Services, Schemes, Departments..." 
                    className="w-full bg-transparent border-none outline-none text-slate-800 text-sm font-medium placeholder:text-slate-400 placeholder:font-normal"
                  />
                </div>
                <div className="bg-white border-t sm:border-t-0 sm:border-l border-slate-200 flex items-center px-2 py-2 sm:w-48">
                  <select className="w-full bg-transparent border-none outline-none text-slate-600 text-sm cursor-pointer px-2">
                    <option>All Categories</option>
                    <option>Citizen Services</option>
                    <option>Business</option>
                    <option>Departments</option>
                  </select>
                </div>
                <button onClick={handleSearchSubmit} className="bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold px-8 py-3 sm:py-0 text-sm transition cursor-pointer">
                  Search
                </button>
              </div>

              {/* Suggestions Dropdown */}
              {showSuggestions && searchQuery.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-lg shadow-2xl z-50 overflow-hidden">
                  {filteredSuggestions.length > 0 ? (
                    filteredSuggestions.map((scheme) => {
                      const Icon = scheme.icon;
                      return (
                        <Link
                          key={scheme.id}
                          href={scheme.applyUrl || '/apply'}
                          onClick={() => setShowSuggestions(false)}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition border-b border-slate-100 last:border-b-0"
                        >
                          <div className="p-1.5 bg-slate-100 rounded-lg flex-shrink-0">
                            <Icon className="h-4 w-4 text-slate-600" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-slate-800 truncate">{scheme.title}</p>
                            <p className="text-[10px] text-slate-400 truncate">{scheme.ministry}</p>
                          </div>
                          <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded flex-shrink-0 ${
                            scheme.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 
                            scheme.status === 'UPCOMING' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {scheme.status === 'ACTIVE' ? '● Active' : scheme.status === 'UPCOMING' ? 'Upcoming' : 'Legacy'}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-300 flex-shrink-0" />
                        </Link>
                      );
                    })
                  ) : (
                    <div className="px-4 py-4 text-center text-sm text-slate-400">
                      No schemes found for &ldquo;{searchQuery}&rdquo;
                    </div>
                  )}
                  <Link
                    href="/apply"
                    onClick={() => setShowSuggestions(false)}
                    className="block px-4 py-2.5 bg-slate-50 text-center text-xs font-bold text-blue-600 hover:bg-slate-100 transition"
                  >
                    View All {SCHEMES.length} Schemes →
                  </Link>
                </div>
              )}
            </div>

            {/* ── Trending Searches ── */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-12 text-[11px] sm:text-xs">
              <span className="text-slate-300 font-semibold mb-2 sm:mb-0">Trending Searches :</span>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {['Scholarship', 'PM-KISAN', 'Ayushman Bharat', 'Passport'].map((term) => (
                  <span
                    key={term}
                    onClick={() => { setSearchQuery(term); setShowSuggestions(true); }}
                    className="px-3 py-1 bg-transparent border border-[#2D4A77] rounded hover:bg-[#101E38] text-slate-300 hover:text-white cursor-pointer transition"
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>

            {/* Technical Subtitle */}
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-200 mb-3 leading-tight border-t border-[#1C2F50] pt-12">
              Single-Window Federated Architecture for Seamless Citizen Service Delivery
            </h1>
            <p className="text-xs text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Enabling secure, standards-based interoperability across UIDAI, Income Tax, DigiLocker, NPCI Bank, ABDM Health, Bhulekh Land Records & MEA with DPDP Act compliance without requiring the replacement of existing infrastructure.
            </p>

            {/* ── 3 Role Perspectives ── */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left mb-6">
              {/* Citizen Card */}
              <button
                onClick={() => launchPortal('CITIZEN')}
                className="p-5 bg-[#0E1A30] border border-[#1C2F50] hover:border-blue-500 rounded-xl transition-all group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="p-2.5 bg-[#070D18] border border-[#182845] rounded-lg w-fit mb-3 group-hover:border-blue-500">
                    <User className="h-5 w-5 text-blue-400" />
                  </div>
                  <h3 className="font-bold text-white text-sm group-hover:text-blue-400 transition">
                    Citizen Services Portal
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-normal">
                    Single-window application, 1-click DPDP consent, automated e-KYC, and real-time tracking.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#182845] flex items-center justify-between text-xs font-semibold text-blue-400">
                  <span>Enter Portal</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
                </div>
              </button>

              {/* Officer Card */}
              <button
                onClick={() => launchPortal('OFFICER')}
                className="p-5 bg-[#0E1A30] border border-[#1C2F50] hover:border-emerald-500 rounded-xl transition-all group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="p-2.5 bg-[#070D18] border border-[#182845] rounded-lg w-fit mb-3 group-hover:border-emerald-500">
                    <Landmark className="h-5 w-5 text-emerald-400" />
                  </div>
                  <h3 className="font-bold text-white text-sm group-hover:text-emerald-400 transition">
                    Officer Verification Console
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-normal">
                    Unified multi-department dossier, cross-department data conflict resolution, and DBT sanction.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#182845] flex items-center justify-between text-xs font-semibold text-emerald-400">
                  <span>Enter Console</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
                </div>
              </button>

              {/* Admin Card */}
              <button
                onClick={() => launchPortal('ADMIN')}
                className="p-5 bg-[#0E1A30] border border-[#1C2F50] hover:border-amber-500 rounded-xl transition-all group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="p-2.5 bg-[#070D18] border border-[#182845] rounded-lg w-fit mb-3 group-hover:border-amber-500">
                    <ShieldCheck className="h-5 w-5 text-amber-400" />
                  </div>
                  <h3 className="font-bold text-white text-sm group-hover:text-amber-400 transition">
                    Gateway Telemetry & Admin
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-normal">
                    AI Schema Normalizer, department API health monitoring, circuit breaker queues, and immutable audit.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#182845] flex items-center justify-between text-xs font-semibold text-amber-400">
                  <span>Enter Telemetry</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* ── Connected Department Registries Ribbon ── */}
        <section className="bg-[#050A14] border-b border-[#14223A] py-8 px-6 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6">
              <span className="text-[10px] uppercase font-mono font-bold text-slate-400 tracking-wider block mb-1">
                Connected Core Government Registries
              </span>
              <h2 className="text-lg font-bold text-white">7 Department Gateway Adapters Integrated in Standard Mesh</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { name: 'UIDAI', desc: 'Identity & e-KYC', code: 'Aadhaar' },
                { name: 'CBDT Income Tax', desc: 'Income & SECC', code: 'Tax Records' },
                { name: 'NAD DigiLocker', desc: 'Higher Education', code: 'Academic Certs' },
                { name: 'NPCI PFMS', desc: 'DBT Payout Gateway', code: 'Bank Accounts' },
                { name: 'NHA ABDM', desc: 'Health Authority', code: 'ABHA Records' },
                { name: 'Bhulekh', desc: 'Land Revenue Dept', code: 'Land Records' },
                { name: 'MEA Global', desc: 'Consular & Passports', code: 'Foreign Missions' }
              ].map((dept, i) => (
                <div
                  key={i}
                  className="p-3 bg-[#0B1528] border border-[#182845] rounded-lg text-center flex flex-col justify-center items-center shadow-sm"
                >
                  <span className="font-bold text-xs text-white block">{dept.name}</span>
                  <span className="text-[10px] text-slate-400 font-medium mt-0.5">{dept.desc}</span>
                  <div className="mt-2 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[9px] text-emerald-400 font-mono font-bold">OPERATIONAL</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Spotlight: National Infrastructure & Initiatives ── */}
        <section className="bg-[#070D18] border-b border-[#182845] py-16 px-6 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-8">
              <div>
                <span className="text-[10px] uppercase font-mono font-bold text-slate-400 tracking-wider block mb-1">
                  National Spotlight
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white">Government Infrastructure & Initiatives</h2>
              </div>
              <button className="text-xs text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1 transition">
                View All <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Photo Card 1 */}
              <div className="group relative rounded-xl overflow-hidden border border-[#1C2F50] aspect-[4/3] cursor-pointer bg-[#0A1426]">
                <img 
                  src="/digital-india-map.jpg" 
                  alt="Democracy & Nation" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-5">
                  <div className="inline-block px-2 py-0.5 bg-blue-600/80 backdrop-blur-md text-white text-[9px] font-bold uppercase rounded mb-2">
                    Democracy
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">Digital India Framework</h3>
                  <p className="text-xs text-slate-300 line-clamp-2">The foundation of modern legislation and governance, shaping the future of digital policies.</p>
                </div>
              </div>

              {/* Photo Card 2 */}
              <div className="group relative rounded-xl overflow-hidden border border-[#1C2F50] aspect-[4/3] cursor-pointer bg-[#0A1426]">
                <img 
                  src="https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=800" 
                  alt="Science & Technology" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-5">
                  <div className="inline-block px-2 py-0.5 bg-emerald-600/80 backdrop-blur-md text-white text-[9px] font-bold uppercase rounded mb-2">
                    Science & Tech
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">ISRO Space Missions</h3>
                  <p className="text-xs text-slate-300 line-clamp-2">Pioneering satellite-based connectivity and deep space exploration for national advancement.</p>
                </div>
              </div>

              {/* Photo Card 3 */}
              <div className="group relative rounded-xl overflow-hidden border border-[#1C2F50] aspect-[4/3] cursor-pointer bg-[#0A1426]">
                <img 
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800" 
                  alt="Digital Infrastructure" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-5">
                  <div className="inline-block px-2 py-0.5 bg-[#FF671F]/80 backdrop-blur-md text-white text-[9px] font-bold uppercase rounded mb-2">
                    Digital India
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">IT & Digital Infrastructure</h3>
                  <p className="text-xs text-slate-300 line-clamp-2">Expanding broadband connectivity and IT networks to fuel the world's largest digital economy.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Problem Statement & Federated Middleware Architecture ── */}
        <section className="py-16 px-6 md:px-12 bg-[#050A14] border-b border-[#182845]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-xs font-semibold text-[#FF8833] uppercase tracking-wider block mb-1">
                Architectural Modernization
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Addressing Siloed Systems in Digital Governance
              </h2>
              <p className="text-slate-300 max-w-2xl mx-auto text-xs sm:text-sm">
                Independent registries across departments result in repetitive submissions, processing delays, and fragmented verification. GovConnect provides an interoperable middleware layer without replacing legacy systems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Legacy Siloed State */}
              <div className="bg-[#0B1528] border border-rose-900/40 p-6 rounded-xl text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-rose-950/60 border border-rose-800/40 text-rose-300 text-xs font-bold uppercase mb-3">
                  <AlertTriangle className="h-3.5 w-3.5 text-rose-400" /> Traditional Siloed Workflow
                </div>
                <ul className="space-y-3 text-slate-300 text-xs leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="text-rose-400 font-bold text-sm">✕</span>
                    <span><strong>Repeated Submissions:</strong> Citizens submit identity, income, and banking documents separately to every single department.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-rose-400 font-bold text-sm">✕</span>
                    <span><strong>Unrecoverable API Timeouts:</strong> When an upstream bank or registry server fails, the entire application fails without retry buffers.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-rose-400 font-bold text-sm">✕</span>
                    <span><strong>Silent Rejections:</strong> Slight format discrepancies across databases result in lengthy delays or unfair rejections.</span>
                  </li>
                </ul>
              </div>

              {/* GovConnect Federated Solution */}
              <div className="bg-[#0B1528] border border-emerald-800/40 p-6 rounded-xl text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-950/60 border border-emerald-800/40 text-emerald-300 text-xs font-bold uppercase mb-3">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> GovConnect Federated Gateway
                </div>
                <ul className="space-y-3 text-slate-300 text-xs leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold text-sm">✓</span>
                    <span><strong>DPDP Consent Vault:</strong> Unified citizen consent triggers automated background verification across all 7 departments.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold text-sm">✓</span>
                    <span><strong>Circuit Breakers & Retries:</strong> Outages route requests into an exponential backoff retry queue without failing the application.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold text-sm">✓</span>
                    <span><strong>AI Schema Normalization:</strong> Data discrepancies are flagged for intelligent officer audit and single-click reconciliation.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Enterprise Pillars ── */}
        <section className="py-16 px-6 md:px-12 bg-[#0A1426] border-b border-[#182845]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider block mb-1">
                Core System Modules
              </span>
              <h2 className="text-2xl font-bold text-white mb-2">Technical Standards Compliance</h2>
              <p className="text-slate-400 text-xs max-w-xl mx-auto">
                Built according to MeitY Open API and Data Protection guidelines for enterprise scalability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
              {[
                {
                  icon: <GitMerge className="h-5 w-5 text-blue-400" />,
                  title: 'AI Workflow Engine',
                  desc: 'Configurable step-based Directed Acyclic Graph (DAG) for multi-department verification pipelines.'
                },
                {
                  icon: <Database className="h-5 w-5 text-emerald-400" />,
                  title: 'Schema Normalizer',
                  desc: 'Maps disparate department JSON/XML payloads into canonical Common Government Standards.'
                },
                {
                  icon: <KeyRound className="h-5 w-5 text-amber-400" />,
                  title: 'DPDP Consent Manager',
                  desc: 'Cryptographically signed, purpose-bound tokens complying with India DPDP Act 2023.'
                },
                {
                  icon: <Server className="h-5 w-5 text-rose-400" />,
                  title: 'Failover Circuit Breakers',
                  desc: 'Automated state detection (Closed, Open, Half-Open) with exponential retry buffer.'
                },
                {
                  icon: <Shield className="h-5 w-5 text-emerald-400" />,
                  title: 'Immutable Audit Log',
                  desc: 'Append-only ledger recording all cross-department queries, access logs, and officer approvals.'
                },
                {
                  icon: <Activity className="h-5 w-5 text-indigo-400" />,
                  title: 'Predictive SLA Monitor',
                  desc: 'Real-time bottleneck telemetry predicting breach risks to ensure timely citizen service delivery.'
                }
              ].map((f, i) => (
                <div
                  key={i}
                  className="bg-[#0E1A30] border border-[#182845] hover:border-[#2D4A77] p-5 rounded-xl transition-colors"
                >
                  <div className="p-2.5 bg-[#070D18] border border-[#182845] w-fit rounded-lg mb-3">
                    {f.icon}
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1.5">{f.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── Official Government Footer ── */}
      <footer className="bg-[#050A14] border-t border-[#182845] py-10 px-6 md:px-12 text-slate-400 text-xs">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div>
            <p className="font-bold text-white text-sm mb-1">🏛️ GovConnect — National Interoperability Gateway</p>
            <p className="text-[11px] text-slate-400">
              Government of India • Ministry of Electronics and Information Technology (MeitY)
            </p>
            <p className="text-[10px] text-slate-500 mt-1">
              National Informatics Centre (NIC) Compatible Federated Data Exchange Architecture
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400 text-[11px]">
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">DPDP Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Citizen Charter</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Helpdesk Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
