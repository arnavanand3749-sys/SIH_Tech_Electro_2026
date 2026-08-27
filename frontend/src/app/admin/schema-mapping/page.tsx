'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { API } from '@/lib/api';
import {
  Sparkles,
  ArrowRight,
  Check,
  X,
  Code2,
  Database,
  ChevronRight,
  Zap,
  AlertCircle,
  CheckCircle2,
  Cpu,
  RefreshCw,
  BookOpen
} from 'lucide-react';

// ─── Department Presets ─────────────────────────────────────────────────────
const DEPT_PRESETS: { label: string; color: string; data: Record<string, string> }[] = [
  {
    label: '🆔 UIDAI Identity API',
    color: 'border-blue-500/40 text-blue-300',
    data: {
      std_name: 'Priya Sharma',
      dob_val: '15-08-2003',
      gender_code: 'F',
      residential_addr: '12, Nehru Nagar, Bhopal, MP - 462001',
      uid_number: '9876-5432-1011'
    }
  },
  {
    label: '💰 Income Tax Portal',
    color: 'border-amber-500/40 text-amber-300',
    data: {
      annual_fam_inc: '450000',
      employment_type: 'SELF_EMPLOYED',
      tax_filing_status: 'FILED',
      assessment_yr: '2024-25',
      pan_id: 'ABCDE1234F'
    }
  },
  {
    label: '🎓 NAD / DigiLocker Education',
    color: 'border-violet-500/40 text-violet-300',
    data: {
      student_name_digilocker: 'Priya Sharma',
      highest_qual: 'B.Tech',
      university_name: 'VTU Belgaum',
      year_of_passing: '2024',
      prev_percentage: '87.5',
      enrollment_no: 'VTU2024CS0091'
    }
  },
  {
    label: '🏦 NPCI Bank Bridge',
    color: 'border-emerald-500/40 text-emerald-300',
    data: {
      acc_holder: 'Priya Sharma',
      routing_code: 'SBIN0001234',
      acc_number_masked: 'XXXXXXXX9341',
      bank_full_name: 'State Bank of India',
      acct_status: 'ACTIVE'
    }
  },
  {
    label: '🌾 State Bhulekh Land Records',
    color: 'border-green-500/40 text-green-300',
    data: {
      khata_holder_name: 'Suresh Kumar',
      survey_number: 'SRV-2024-MP-4482',
      area_hectares: '1.8',
      land_classification: 'AGRICULTURAL',
      district_code: 'MP-BPL-07'
    }
  }
];

const CGS_FIELDS = [
  'aadhaarId', 'fullName', 'dob', 'gender', 'address',
  'annualIncome', 'employmentType', 'taxFilingStatus',
  'highestQualification', 'institution', 'yearOfPassing', 'percentage',
  'accountNumber', 'ifsc', 'bankName', 'accountStatus'
];

const CONFIDENCE_COLOR = (score: number) => {
  if (score >= 0.90) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
  if (score >= 0.75) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
  return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
};

export default function SchemaMappingPage() {
  const [mappings, setMappings] = useState<any[]>([]);
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [rawFields, setRawFields] = useState<Record<string, string>>(DEPT_PRESETS[0].data);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [approvedIds, setApprovedIds] = useState<Set<number>>(new Set());
  const [rejectedIds, setRejectedIds] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const loadMappings = () => {
    API.get('/schema/mappings')
      .then((res) => setMappings(res.filter((m: any) => m.isApproved)))
      .catch(console.error);
  };

  useEffect(() => { loadMappings(); }, []);

  // Apply preset
  const applyPreset = (idx: number) => {
    setSelectedPreset(idx);
    setRawFields(DEPT_PRESETS[idx].data);
    setSuggestions([]);
    setApprovedIds(new Set());
    setRejectedIds(new Set());
    setError('');
  };

  const analyzeSchema = async () => {
    setLoading(true);
    setError('');
    setSuccessMsg('');
    setSuggestions([]);
    setApprovedIds(new Set());
    setRejectedIds(new Set());

    try {
      const analysisResult = await API.post('/schema/analyze', { sampleData: rawFields });
      const sourceFields = analysisResult.fields;

      const suggestionsResult = await API.post('/schema/suggest', {
        sourceFields,
        targetSchema: 'CommonGovernmentStandard'
      });

      setSuggestions(suggestionsResult);
    } catch (e: any) {
      setError(e.message || 'AI Mapping failed.');
    } finally {
      setLoading(false);
    }
  };

  const approveMapping = async (suggestion: any, index: number) => {
    try {
      await API.post('/schema/mappings', {
        sourceDepartment: DEPT_PRESETS[selectedPreset].label.replace(/^[^ ]+ /, '').trim(),
        sourceField: suggestion.sourceField,
        targetField: suggestion.targetField,
        confidence: suggestion.confidence
      });
      setApprovedIds((prev) => new Set(Array.from(prev).concat(index)));
      setSuccessMsg(`Mapping saved: "${suggestion.sourceField}" → "${suggestion.targetField}"`);
      setTimeout(() => setSuccessMsg(''), 3000);
      loadMappings();
    } catch {
      setError('Failed to save mapping rule.');
    }
  };

  const rejectMapping = (index: number) => {
    setRejectedIds((prev) => new Set(Array.from(prev).concat(index)));
  };

  const activeSuggestions = suggestions.filter((_, i) => !rejectedIds.has(i));
  const pendingCount = suggestions.filter((_, i) => !approvedIds.has(i) && !rejectedIds.has(i)).length;

  return (
    <DashboardLayout>
      {/* ── Header ── */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[10px] font-bold uppercase tracking-widest mb-2">
          <Cpu className="h-3.5 w-3.5" /> Gemini-Powered Schema Intelligence
        </div>
        <h1 className="text-3xl font-black tracking-tight text-white">AI Schema Copilot</h1>
        <p className="text-slate-400 text-sm mt-1 max-w-2xl">
          Paste or select raw department API payloads. The AI detects every field, predicts canonical mappings to the Common Government Standard (CGS), and lets you approve with one click.
        </p>
      </div>

      {/* ── Top Row ─ Presets + Field Inspector + CGS Target ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">

        {/* LEFT: Department Preset Selector + Field Pills */}
        <div className="lg:col-span-5 space-y-4">
          {/* Preset chips */}
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl">
            <CardHeader className="border-b border-slate-850 pb-3">
              <CardTitle className="flex items-center gap-2 text-sm text-white">
                <BookOpen className="h-4 w-4 text-gold" /> Select Department API Payload
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <div className="space-y-2">
                {DEPT_PRESETS.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => applyPreset(idx)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-between ${
                      selectedPreset === idx
                        ? `bg-slate-800 ${p.color} shadow-md`
                        : 'bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <span>{p.label}</span>
                    {selectedPreset === idx && <Zap className="h-3.5 w-3.5 text-gold" />}
                  </button>
                ))}
              </div>

              {/* Detected Field Pills */}
              <div className="pt-2 border-t border-slate-850">
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-500 block mb-2">
                  Detected Source Fields ({Object.keys(rawFields).length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(rawFields).map(([key, val]) => (
                    <div key={key} className="group relative">
                      <span className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg text-[10px] font-mono text-slate-300 cursor-default hover:border-gold/40 hover:text-gold transition block">
                        {key}
                      </span>
                      {/* Tooltip with value */}
                      <div className="absolute bottom-full left-0 mb-1.5 hidden group-hover:block z-10">
                        <div className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-[10px] font-mono text-slate-200 whitespace-nowrap shadow-xl max-w-48 truncate">
                          {String(val)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Analyze Button */}
              <Button
                onClick={analyzeSchema}
                disabled={loading}
                className="w-full bg-gradient-to-r from-gold via-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-gold text-slate-950 font-black py-2.5 rounded-xl border-0 shadow-lg text-xs flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin text-slate-950" />
                    <span>Running AI Schema Analysis...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 fill-slate-950 text-slate-950" />
                    <span>Run Schema Copilot Analysis</span>
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT: CGS Target Standard Viewer */}
        <div className="lg:col-span-7">
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-xl h-full">
            <CardHeader className="border-b border-slate-850 pb-3">
              <CardTitle className="flex items-center justify-between text-sm text-white">
                <span className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-gold" /> Common Government Standard (CGS) Target Schema
                </span>
                <span className="text-[9px] font-mono uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold">
                  16 Canonical Fields
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
                All department-specific field names are normalized into this canonical schema, enabling cross-department data comparisons and conflict detection.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {CGS_FIELDS.map((field) => {
                  const isMapped = mappings.some((m) => m.targetField === field);
                  return (
                    <div
                      key={field}
                      className={`px-3 py-2 rounded-xl border text-[10px] font-mono flex items-center gap-1.5 ${
                        isMapped
                          ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400'
                          : 'bg-slate-950 border-slate-850 text-slate-400'
                      }`}
                    >
                      {isMapped && <CheckCircle2 className="h-3 w-3 text-emerald-500 flex-shrink-0" />}
                      <span className="truncate">{field}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ── Alerts ── */}
      {error && (
        <div className="mb-4 p-3 bg-rose-950/40 border border-rose-500/30 text-rose-300 rounded-xl text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-rose-400 flex-shrink-0" /> {error}
        </div>
      )}
      {successMsg && (
        <div className="mb-4 p-3 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 rounded-xl text-xs flex items-center gap-2 animate-pulse">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" /> {successMsg}
        </div>
      )}

      {/* ── Mapping Suggestions — Visual Arrow Cards ── */}
      {suggestions.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-gold" />
              AI Mapping Predictions
              <span className="text-xs font-mono text-slate-400 font-normal">
                ({pendingCount} pending review)
              </span>
            </h2>
            {pendingCount > 0 && (
              <button
                onClick={async () => {
                  for (let i = 0; i < suggestions.length; i++) {
                    if (!approvedIds.has(i) && !rejectedIds.has(i)) {
                      await approveMapping(suggestions[i], i);
                    }
                  }
                }}
                className="text-xs font-bold text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl transition flex items-center gap-1.5"
              >
                <Check className="h-3.5 w-3.5" /> Approve All
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {suggestions.map((s, index) => {
              const isApproved = approvedIds.has(index);
              const isRejected = rejectedIds.has(index);
              const score = Math.round(s.confidence * 100);

              if (isRejected) return null;

              return (
                <div
                  key={index}
                  className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-4 py-3.5 rounded-2xl border transition-all duration-200 ${
                    isApproved
                      ? 'bg-emerald-950/20 border-emerald-500/30 opacity-70'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {/* Source → Target Visual Mapping */}
                  <div className="flex items-center gap-3 flex-wrap flex-grow">
                    {/* Source Field Pill */}
                    <div className="flex flex-col items-start">
                      <span className="text-[8px] uppercase font-bold text-slate-500 mb-1">Source Field</span>
                      <span className="px-3 py-1.5 bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs rounded-xl">
                        {s.sourceField}
                      </span>
                    </div>

                    {/* Arrow */}
                    <div className="flex flex-col items-center pt-4">
                      <ArrowRight className="h-4 w-4 text-gold" />
                    </div>

                    {/* Target Field Pill */}
                    <div className="flex flex-col items-start">
                      <span className="text-[8px] uppercase font-bold text-slate-500 mb-1">CGS Target</span>
                      <span className="px-3 py-1.5 bg-gold/10 border border-gold/30 text-gold font-mono text-xs rounded-xl font-bold">
                        {s.targetField}
                      </span>
                    </div>

                    {/* Confidence Badge */}
                    <div className="flex flex-col items-start ml-2">
                      <span className="text-[8px] uppercase font-bold text-slate-500 mb-1">Confidence</span>
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[10px] font-bold ${CONFIDENCE_COLOR(s.confidence)}`}>
                        <div className="w-12 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-current rounded-full transition-all"
                            style={{ width: `${score}%` }}
                          />
                        </div>
                        {score}%
                      </div>
                    </div>

                    {/* Reason */}
                    <div className="hidden lg:flex flex-col items-start ml-2">
                      <span className="text-[8px] uppercase font-bold text-slate-500 mb-1">AI Reason</span>
                      <span className="text-[10px] text-slate-400 italic leading-tight max-w-48">{s.reason}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {isApproved ? (
                      <span className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-bold px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Saved to Registry
                      </span>
                    ) : (
                      <>
                        <button
                          onClick={() => approveMapping(s, index)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500 border border-emerald-500/30 hover:border-emerald-500 text-emerald-400 hover:text-slate-950 rounded-xl transition text-[10px] font-bold"
                        >
                          <Check className="h-3.5 w-3.5" /> Approve
                        </button>
                        <button
                          onClick={() => rejectMapping(index)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500 border border-rose-500/30 hover:border-rose-500 text-rose-400 hover:text-slate-950 rounded-xl transition text-[10px] font-bold"
                        >
                          <X className="h-3.5 w-3.5" /> Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Active Schema Registry ── */}
      {mappings.length > 0 && (
        <div>
          <h2 className="text-base font-black text-white flex items-center gap-2 mb-4">
            <Database className="h-4 w-4 text-gold" />
            Active Schema Registry
            <span className="text-[10px] font-mono text-slate-400 font-normal">({mappings.length} live rules)</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {mappings.map((m: any) => (
              <div
                key={m.id}
                className="px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-3 hover:border-slate-700 transition"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[10px] text-slate-300 font-bold">{m.sourceField}</span>
                    <ArrowRight className="h-3 w-3 text-slate-600 flex-shrink-0" />
                    <span className="font-mono text-[10px] text-gold font-bold">{m.targetField}</span>
                  </div>
                  <span className="text-[8px] uppercase font-bold text-slate-500">{m.sourceDepartment}</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded-lg flex-shrink-0">
                  {Math.round((m.confidence ?? 1) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
