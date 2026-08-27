'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { API } from '@/lib/api';
import {
  Shield,
  ShieldCheck,
  ShieldOff,
  Lock,
  Unlock,
  RefreshCw,
  PlusCircle,
  Clock,
  FileCheck,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Send,
  Sparkles,
  Info
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

const DEPT_OPTIONS = [
  { value: 'UIDAI Identity Authority', label: '🆔 UIDAI Identity Authority (Demographics & Biometric Hash)' },
  { value: 'Income Tax Department (CBDT)', label: '💰 Income Tax Department (CBDT) (Annual Income & Tax Filing)' },
  { value: 'National Academic Depository (NAD)', label: '🎓 National Academic Depository (NAD) (Degrees & Marks)' },
  { value: 'National Payments Corporation of India (NPCI)', label: '🏦 NPCI Public PFMS Bank Bridge (Bank Verification)' },
  { value: 'National Health Authority (ABDM)', label: '🏥 National Health Authority (ABDM) (Health & Ayushman Records)' },
  { value: 'State Bhulekh Land Records', label: '🌾 State Bhulekh Land Records (Khasra/Khatauni Land Ownership)' },
  { value: 'Ministry of External Affairs (MEA)', label: '🌍 Ministry of External Affairs (Passport & Emigration)' },
];

export default function ConsentPage() {
  const [consents, setConsents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [showRequestModal, setShowRequestModal] = useState(false);

  // Form for requesting new DPDP consent
  const [selectedDept, setSelectedDept] = useState(DEPT_OPTIONS[0].value);
  const [dataCategory, setDataCategory] = useState('Demographics & Address');
  const [purpose, setPurpose] = useState('Verification for Direct Benefit Transfer and Scheme Eligibility');
  const [creating, setCreating] = useState(false);

  const fetchConsents = async () => {
    setLoading(true);
    try {
      const data = await API.get('/consent');
      setConsents(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConsents();
  }, []);

  const handleGrant = async (id: string, deptName: string) => {
    setActing(id);
    try {
      await API.patch(`/consent/${id}/grant`, {});
      setSuccessMsg(`✅ DPDP Consent granted for "${deptName}". Real-time query token generated and alert sent.`);
      fetchConsents();
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (e) {
      console.error(e);
    } finally {
      setActing(null);
    }
  };

  const handleRevoke = async (id: string, deptName: string) => {
    setActing(id);
    try {
      await API.patch(`/consent/${id}/revoke`, {});
      setSuccessMsg(`🛑 DPDP Consent revoked for "${deptName}". Department access purged.`);
      fetchConsents();
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (e) {
      console.error(e);
    } finally {
      setActing(null);
    }
  };

  const handleCreateConsentRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await API.post('/consent', {
        departmentName: selectedDept,
        dataCategory,
        purpose
      });
      setShowRequestModal(false);
      setSuccessMsg(`🔒 New DPDP Consent request issued for "${selectedDept}". Alert notification generated.`);
      fetchConsents();
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (e) {
      console.error(e);
    } finally {
      setCreating(false);
    }
  };

  const pending = consents.filter((c: any) => c.status === 'PENDING');
  const granted = consents.filter((c: any) => c.status === 'GRANTED');
  const other = consents.filter((c: any) => !['PENDING', 'GRANTED'].includes(c.status));

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[10px] font-bold uppercase tracking-widest mb-2">
            <ShieldCheck className="h-3.5 w-3.5" /> Digital Personal Data Protection (DPDP Act, 2023) Compliant
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white mb-1">DPDP Consent Vault</h1>
          <p className="text-slate-400 text-xs max-w-2xl leading-relaxed">
            Manage granular, purpose-bound digital consent. Department systems cannot exchange personal data without your cryptographic token. Revocable anytime.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => setShowRequestModal(true)}
            className="bg-gradient-to-r from-gold via-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-gold text-slate-950 font-black text-xs py-2 px-4 rounded-xl border-0 shadow-lg flex items-center gap-1.5"
          >
            <PlusCircle className="h-4 w-4 text-slate-950" /> Request New Consent Gate
          </Button>
          <Button
            onClick={fetchConsents}
            disabled={loading}
            className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 text-xs py-2 px-3 rounded-xl"
          >
            <RefreshCw className={`h-3.5 w-3.5 mr-1.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </Button>
        </div>
      </div>

      {/* Success Notification Banner */}
      {successMsg && (
        <div className="mb-6 p-4 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 rounded-2xl text-xs leading-relaxed flex items-center gap-2.5 shadow-lg animate-in fade-in">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4 shadow-xl">
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">Awaiting Grant</p>
            <p className="text-2xl font-black text-white mt-0.5">{pending.length}</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4 shadow-xl">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">Active Tokens</p>
            <p className="text-2xl font-black text-white mt-0.5">{granted.length}</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4 shadow-xl">
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400">
            <ShieldOff className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">Revoked / Expired</p>
            <p className="text-2xl font-black text-white mt-0.5">{other.length}</p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16 text-slate-500 text-xs">Loading DPDP consent vault records...</div>
      ) : consents.length === 0 ? (
        <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
          <CardContent className="py-16 text-center">
            <Shield className="h-12 w-12 text-slate-700 mx-auto mb-4" />
            <h3 className="text-base font-bold text-white mb-1">No Active Consent Requests</h3>
            <p className="text-slate-400 text-xs max-w-md mx-auto mb-4">
              Click &quot;Request New Consent Gate&quot; or submit any government scheme to trigger purpose-bound data sharing.
            </p>
            <Button
              onClick={() => setShowRequestModal(true)}
              className="bg-gold text-slate-950 font-bold text-xs py-2 px-4 rounded-xl hover:bg-yellow-500"
            >
              <PlusCircle className="h-4 w-4 mr-1.5" /> Issue First Consent Request
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {/* Action Required / Pending Consents */}
          {pending.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xs uppercase tracking-widest text-amber-400 font-black flex items-center gap-2">
                  <Lock className="h-4 w-4" /> Action Required — Pending Authorization ({pending.length})
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pending.map((consent: any) => (
                  <Card
                    key={consent.id}
                    className="bg-slate-900 border-slate-800 border-l-4 border-l-amber-500 text-slate-100 shadow-xl hover:border-slate-700 transition"
                  >
                    <CardContent className="p-5 space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[9px] uppercase font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                            Awaiting Digital Signature
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">30d validity</span>
                        </div>
                        <p className="text-white font-extrabold text-sm leading-tight">{consent.departmentName}</p>
                        <div className="mt-2.5 p-2.5 bg-slate-950 border border-slate-850 rounded-xl space-y-1">
                          <p className="text-[10px] text-slate-400 font-mono">
                            <span className="text-slate-500 font-bold uppercase">Data Scope:</span> {consent.dataCategory}
                          </p>
                          <p className="text-[10px] text-slate-400 font-mono truncate">
                            <span className="text-slate-500 font-bold uppercase">Purpose:</span> {consent.purpose}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-1">
                        <Button
                          onClick={() => handleGrant(consent.id, consent.departmentName)}
                          disabled={acting === consent.id}
                          className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black py-2 text-xs rounded-xl shadow-md border-0 flex items-center justify-center gap-1.5"
                        >
                          <Unlock className="h-3.5 w-3.5 text-slate-950" />
                          <span>{acting === consent.id ? 'Granting...' : 'Grant Digital Consent'}</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Active Granted Consents */}
          {granted.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xs uppercase tracking-widest text-emerald-400 font-black flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> Active DPDP Authorizations ({granted.length})
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {granted.map((consent: any) => (
                  <Card
                    key={consent.id}
                    className="bg-slate-900 border-slate-800 border-l-4 border-l-emerald-500 text-slate-100 shadow-xl"
                  >
                    <CardContent className="p-5 space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[9px] uppercase font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <KeyRound className="h-3 w-3" /> Token Active
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            {consent.grantedAt ? formatDate(consent.grantedAt) : 'Active'}
                          </span>
                        </div>
                        <p className="text-white font-extrabold text-sm leading-tight">{consent.departmentName}</p>
                        <div className="mt-2.5 p-2.5 bg-slate-950 border border-slate-850 rounded-xl space-y-1">
                          <p className="text-[10px] text-slate-400 font-mono">
                            <span className="text-slate-500 font-bold uppercase">Data Scope:</span> {consent.dataCategory}
                          </p>
                          <p className="text-[10px] text-slate-400 font-mono truncate">
                            <span className="text-slate-500 font-bold uppercase">Purpose:</span> {consent.purpose}
                          </p>
                        </div>
                      </div>

                      <Button
                        onClick={() => handleRevoke(consent.id, consent.departmentName)}
                        disabled={acting === consent.id}
                        className="w-full bg-rose-500/10 hover:bg-rose-500 border border-rose-500/30 hover:border-rose-500 text-rose-400 hover:text-slate-950 font-bold py-2 text-xs rounded-xl transition flex items-center justify-center gap-1.5"
                      >
                        <ShieldOff className="h-3.5 w-3.5" />
                        <span>{acting === consent.id ? 'Revoking...' : 'Revoke Department Access'}</span>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Revoked / Expired Consents */}
          {other.length > 0 && (
            <div>
              <h2 className="text-xs uppercase tracking-widest text-slate-500 font-black mb-4 flex items-center gap-2">
                <Clock className="h-4 w-4" /> Revoked / Expired Audit Ledger ({other.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {other.map((consent: any) => (
                  <div key={consent.id} className="bg-slate-950 border border-slate-850 rounded-2xl p-4 opacity-60">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[8px] uppercase font-bold text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full">
                        {consent.status}
                      </span>
                      <span className="text-[9px] text-slate-500 font-mono">Revoked</span>
                    </div>
                    <p className="text-slate-300 text-xs font-bold">{consent.departmentName}</p>
                    <p className="text-[10px] text-slate-500 mt-1">{consent.dataCategory}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Modal: Request New DPDP Consent ── */}
      <Modal
        isOpen={showRequestModal}
        onClose={() => setShowRequestModal(false)}
        title="🔒 Request Granular DPDP Consent Gate"
      >
        <form onSubmit={handleCreateConsentRequest} className="space-y-4">
          <p className="text-xs text-slate-400 leading-relaxed">
            Create a standardized digital consent challenge for any government department. Once created, a high-priority alert is generated in the citizen notifications center.
          </p>

          <Select
            label="Target Government Department"
            options={DEPT_OPTIONS}
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
          />

          <Input
            label="Data Category Scope"
            value={dataCategory}
            onChange={(e) => setDataCategory(e.target.value)}
            placeholder="e.g. Demographics, Income Records, Academic Marks"
            required
          />

          <div className="w-full">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              DPDP Explicit Purpose Specification
            </label>
            <textarea
              className="w-full h-20 p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 resize-none font-mono"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              required
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button
              type="button"
              onClick={() => setShowRequestModal(false)}
              className="bg-slate-950 border border-slate-800 text-slate-400 hover:text-white text-xs px-4 py-2 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={creating}
              className="bg-gradient-to-r from-gold to-yellow-600 hover:from-yellow-500 hover:to-gold text-slate-950 font-black text-xs px-5 py-2 rounded-xl border-0 shadow-md flex items-center gap-1.5"
            >
              <Send className="h-3.5 w-3.5 text-slate-950" />
              <span>{creating ? 'Creating Gate...' : 'Issue Consent Challenge'}</span>
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
