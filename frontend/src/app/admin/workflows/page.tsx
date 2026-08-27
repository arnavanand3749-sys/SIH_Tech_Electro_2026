'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { API } from '@/lib/api';
import {
  Sparkles,
  Save,
  Settings2,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Clock,
  ArrowRight,
  Cpu,
  Layers,
  Database,
  Building,
  RefreshCw,
  Sliders,
  Check,
  AlertTriangle,
  Play,
  Share2,
  Compass
} from 'lucide-react';

const PRESET_TEMPLATES = [
  {
    title: '🎓 National Scholarship & Fee Waiver',
    prompt: 'Create a zero-paperwork pipeline for National Merit Scholarship that verifies UIDAI identity, queries DigiLocker university degrees, checks income tax exemption limits, and validates NPCI bank account for direct fee disbursement.'
  },
  {
    title: '🏥 Ayushman Bharat PM-JAY Cashless Health Card',
    prompt: 'Design an automated health insurance card verification workflow connecting ABHA Health Records, SECC BPL Socio-Economic census, Aadhaar biometric authentication, and hospital claim pre-authorization.'
  },
  {
    title: '🌾 PM-KISAN Landholding Direct Benefit Transfer',
    prompt: 'Build an automated pipeline for PM-KISAN that queries State Land Records (Bhulekh / Bhoomi) for land title ownership, confirms small farmer area limit (under 2 hectares), and triggers DBT direct credit.'
  },
  {
    title: '☀️ PM Surya Ghar Rooftop Solar Subsidy',
    prompt: 'Configure a clean energy verification pipeline that queries State DISCOM electricity connection consumer IDs, checks rooftop solar feasibility on National Solar Portal, and sanctions capital subsidy into bank escrow.'
  },
  {
    title: '💼 PMMY MUDRA Collateral-Free Business Loan',
    prompt: 'Generate an instant MSME micro-credit workflow linking Udyam MSME certificate, GSTN turnover return filings, Credit Bureau CIBIL check, and automated bank disbursement with zero collateral.'
  }
];

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<any[]>([]);
  const [prompt, setPrompt] = useState(PRESET_TEMPLATES[0].prompt);
  const [generatedWorkflow, setGeneratedWorkflow] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [generatingPhase, setGeneratingPhase] = useState(0);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const loadWorkflows = () => {
    API.get('/workflows')
      .then((res) => {
        const parsed = res.map((w: any) => ({
          ...w,
          parsedSteps: typeof w.steps === 'string' ? JSON.parse(w.steps) : w.steps
        }));
        setWorkflows(parsed);
      })
      .catch(console.error);
  };

  useEffect(() => {
    loadWorkflows();
  }, []);

  const generateWorkflow = async () => {
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    setGeneratedWorkflow(null);
    setGeneratingPhase(1);

    const phaseTimer1 = setTimeout(() => setGeneratingPhase(2), 700);
    const phaseTimer2 = setTimeout(() => setGeneratingPhase(3), 1400);

    try {
      const res = await API.post('/workflows/generate', { description: prompt });
      const parsedSteps = typeof res.steps === 'string' ? JSON.parse(res.steps) : res.steps;

      setTimeout(() => {
        setGeneratedWorkflow({
          name: res.name || 'AI Generated Interop Pipeline',
          description: res.description || prompt,
          confidenceScore: res.confidenceScore || 0.98,
          estimatedProcessingTime: res.estimatedProcessingTime || '1.6s automated execution',
          fallbackStrategy: res.fallbackStrategy || 'Circuit-Breaker Failover + Officer Exception Queue',
          steps: parsedSteps
        });
        setActiveStepIndex(0);
        setGeneratingPhase(0);
      }, 1800);
    } catch (e: any) {
      console.error(e);
      setErrorMsg('Failed to generate workflow. Please verify your prompt.');
      setGeneratingPhase(0);
    } finally {
      setTimeout(() => setLoading(false), 1800);
    }
  };

  const saveWorkflow = async () => {
    if (!generatedWorkflow) return;
    setSaving(true);
    setErrorMsg('');

    try {
      await API.post('/workflows', {
        name: generatedWorkflow.name,
        description: generatedWorkflow.description,
        steps: generatedWorkflow.steps
      });
      setSuccessMsg(`Workflow "${generatedWorkflow.name}" deployed to Active Registry!`);
      setGeneratedWorkflow(null);
      loadWorkflows();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (e) {
      console.error(e);
      setErrorMsg('Failed to save workflow definition.');
    } finally {
      setSaving(false);
    }
  };

  const getStepIcon = (deptOrType: string) => {
    switch (deptOrType) {
      case 'IDENTITY': return '🆔';
      case 'INCOME': return '💰';
      case 'EDUCATION': return '🎓';
      case 'BANK': return '🏦';
      case 'HEALTH': return '🏥';
      case 'AGRICULTURE': return '🌾';
      case 'HOUSING': return '🏠';
      case 'DATA_QUALITY': return '⚖️';
      case 'ELIGIBILITY_CHECK': return '⚡';
      default: return '✍️';
    }
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-[10px] font-mono font-bold uppercase tracking-widest mb-2">
              <Cpu className="h-3.5 w-3.5" /> Generative DPI Workflow Orchestrator
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              AI Process & Interop Workflow Studio
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
              Synthesize multi-department verification pipelines using natural language. The AI engine auto-detects dependencies, configures DPDP consent gates, and wires circuit breakers.
            </p>
          </div>
        </div>
      </div>

      {/* Preset Quick-Fill Templates Bar */}
      <div className="mb-6">
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-extrabold block mb-2 flex items-center gap-1.5">
          <Compass className="h-3.5 w-3.5 text-gold" /> One-Click Flagship Scheme Prompts:
        </span>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {PRESET_TEMPLATES.map((tmpl, idx) => (
            <button
              key={idx}
              onClick={() => setPrompt(tmpl.prompt)}
              className="px-3 py-2 bg-slate-900 border border-slate-800 hover:border-gold/40 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition whitespace-nowrap flex items-center gap-1.5 group active:scale-95 shadow-sm"
            >
              <span>{tmpl.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
        {/* Left Column (5 cols): AI Prompt Builder */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <Card className="bg-slate-900 border-slate-800 text-slate-100 shadow-2xl relative overflow-hidden flex-grow flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gold/5 rounded-bl-full blur-3xl pointer-events-none" />

            <CardHeader className="border-b border-slate-850 pb-4">
              <CardTitle className="flex items-center justify-between text-white text-base">
                <span className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-gold animate-pulse" /> Architecture Description
                </span>
                <span className="text-[9px] uppercase font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Gemini 1.5 DPI Engine
                </span>
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-6 flex-grow flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs text-slate-400 mb-3 leading-relaxed">
                  Describe your target citizen service in plain English or Hinglish. The AI will configure department API queries, latency budgets, and conflict resolvers.
                </p>

                <div className="relative">
                  <textarea
                    rows={6}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g. Design a welfare verification for rural farmers that checks Bhulekh land survey numbers, queries Aadhaar e-KYC, runs conflict resolution on mismatched names, and wires direct bank transfer..."
                    className="w-full p-4 bg-slate-950 border border-slate-800 focus:border-gold/60 rounded-xl text-slate-200 text-xs focus:outline-none resize-none leading-relaxed transition shadow-inner font-sans"
                  />
                  <span className="absolute bottom-3 right-3 text-[10px] text-slate-600 font-mono">
                    {prompt.length} chars
                  </span>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-950/40 border border-rose-500/30 text-rose-300 rounded-xl text-xs flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-rose-500 flex-shrink-0" /> {errorMsg}
                </div>
              )}
              {successMsg && (
                <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 rounded-xl text-xs flex items-center gap-2 animate-pulse">
                  <Check className="h-4 w-4 text-emerald-400 flex-shrink-0" /> {successMsg}
                </div>
              )}

              <Button
                onClick={generateWorkflow}
                disabled={loading || !prompt.trim()}
                className="w-full bg-gradient-to-r from-gold via-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-gold text-slate-950 font-black py-3 rounded-xl border-0 shadow-lg shadow-gold/10 transition flex items-center justify-center gap-2 text-xs"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin text-slate-950" />
                    <span>Synthesizing Interoperability Graph...</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4 fill-slate-950 text-slate-950" />
                    <span>Generate Orchestration Pipeline</span>
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column (7 cols): Animated Interactive Preview */}
        <div className="lg:col-span-7">
          {loading ? (
            /* Animated Loading Generation Simulation */
            <Card className="bg-slate-900 border-gold/30 text-slate-100 shadow-2xl h-full flex flex-col justify-center items-center p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,168,67,0.08)_0,transparent_70%)] animate-pulse" />

              <div className="relative z-10 flex flex-col items-center text-center max-w-md space-y-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-4 border-slate-800 border-t-gold animate-spin flex items-center justify-center shadow-2xl" />
                  <Sparkles className="h-8 w-8 text-gold absolute inset-0 m-auto animate-pulse" />
                </div>

                <div>
                  <h3 className="text-lg font-black text-white">
                    {generatingPhase === 1 && 'Parsing Natural Language Requirements...'}
                    {generatingPhase === 2 && 'Mapping 7 Department Registry Connectors...'}
                    {generatingPhase === 3 && 'Injecting DPDP Consent Gates & Circuit Breakers...'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Analyzing schema transforms, latency limits, and conflict resolution rules.
                  </p>
                </div>

                <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-850">
                  <div
                    className="bg-gradient-to-r from-gold to-yellow-500 h-full transition-all duration-500 rounded-full"
                    style={{ width: generatingPhase === 1 ? '35%' : generatingPhase === 2 ? '70%' : '95%' }}
                  />
                </div>
              </div>
            </Card>
          ) : generatedWorkflow ? (
            /* Interactive Generated Workflow Pipeline */
            <Card className="bg-slate-900 border-gold/40 text-slate-100 shadow-2xl flex flex-col justify-between relative overflow-hidden animate-in fade-in zoom-in-95 duration-300">
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-gold/10 to-transparent rounded-bl-full blur-3xl pointer-events-none" />

              <CardHeader className="border-b border-slate-850 pb-4 relative z-10">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-mono font-bold text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/30">
                        ⚡ AI Synthesized Blueprint
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">
                        Confidence: {(generatedWorkflow.confidenceScore * 100).toFixed(0)}%
                      </span>
                    </div>
                    <CardTitle className="text-lg font-black text-white mt-1">
                      {generatedWorkflow.name}
                    </CardTitle>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                      {generatedWorkflow.description}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={saveWorkflow}
                    disabled={saving}
                    className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black px-4 py-2 text-xs rounded-xl shadow-lg border-0 flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Save className="h-4 w-4 text-slate-950" />
                    <span>{saving ? 'Deploying...' : 'Deploy to Registry'}</span>
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="pt-6 relative z-10 space-y-6">
                {/* Telemetry Metrics Bar */}
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-slate-950/80 border border-slate-850 rounded-xl">
                    <span className="text-[9px] uppercase font-bold text-slate-500 block">Total Pipeline Steps</span>
                    <span className="text-sm font-extrabold text-white">{generatedWorkflow.steps.length} Automated Nodes</span>
                  </div>
                  <div className="p-3 bg-slate-950/80 border border-slate-850 rounded-xl">
                    <span className="text-[9px] uppercase font-bold text-slate-500 block">Estimated Latency</span>
                    <span className="text-sm font-extrabold text-gold">{generatedWorkflow.estimatedProcessingTime}</span>
                  </div>
                  <div className="p-3 bg-slate-950/80 border border-slate-850 rounded-xl">
                    <span className="text-[9px] uppercase font-bold text-slate-500 block">Fault Tolerance</span>
                    <span className="text-sm font-extrabold text-emerald-400">Circuit-Breaker Active</span>
                  </div>
                </div>

                {/* Interactive Step-by-Step Flow Animation */}
                <div>
                  <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400 block mb-3">
                    Execution Node Graph (Click any node to inspect details)
                  </span>

                  <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                    {generatedWorkflow.steps.map((step: any, idx: number) => {
                      const isSelected = activeStepIndex === idx;
                      const deptCode = step.config?.department || step.type;

                      return (
                        <div
                          key={idx}
                          onClick={() => setActiveStepIndex(idx)}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            isSelected
                              ? 'bg-slate-950 border-gold shadow-lg shadow-gold/5 scale-[1.01]'
                              : 'bg-slate-950/60 border-slate-850 hover:border-slate-700 hover:bg-slate-950'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono font-bold flex items-center justify-center text-slate-400">
                              {idx + 1}
                            </span>
                            <span className="text-base">{getStepIcon(deptCode)}</span>
                            <div>
                              <p className={`text-xs font-bold ${isSelected ? 'text-gold' : 'text-slate-200'}`}>
                                {step.name}
                              </p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[9px] uppercase font-mono px-1.5 py-0.2 rounded bg-slate-900 text-slate-400 border border-slate-800">
                                  Type: {step.type}
                                </span>
                                {step.config?.department && (
                                  <span className="text-[9px] uppercase font-mono text-emerald-400">
                                    Target: {step.config.department}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="text-right flex-shrink-0">
                            <span className="text-[10px] font-mono text-slate-500 block">
                              {step.estimatedLatency || '300ms'}
                            </span>
                            {step.dpdpConsentRequired && (
                              <span className="text-[8px] uppercase font-bold text-amber-400 bg-amber-400/10 px-1 py-0.2 rounded">
                                Consent Required
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            /* Empty State Prompt */
            <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-800 rounded-2xl bg-slate-900/30 text-center h-full min-h-[380px]">
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl mb-4 shadow-xl">
                <Cpu className="h-10 w-10 text-slate-700" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">
                AI Orchestrator Engine Ready
              </h3>
              <p className="text-slate-400 text-xs max-w-sm leading-relaxed mb-6">
                Type your service specification or choose a flagship scheme preset on the left, then click &quot;Generate Orchestration Pipeline&quot;.
              </p>
              <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                <span>⚡ Auto-configured for 7 Government Registries</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Active Workflows Registry */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-gold" /> Active Deployment Registry ({workflows.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {workflows.map((wf) => (
            <Card
              key={wf.id}
              className="bg-slate-900 border-slate-800 text-slate-100 hover:border-gold/40 transition shadow-lg flex flex-col justify-between"
            >
              <CardContent className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="success" className="text-[8px] uppercase font-bold py-0.5 px-1.5">
                    Live Engine
                  </Badge>
                  <span className="text-[10px] font-mono text-slate-500">
                    {wf.parsedSteps?.length || 0} Steps
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-sm text-white line-clamp-1">{wf.name}</h3>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {wf.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-850 flex flex-wrap gap-1">
                  {wf.parsedSteps?.slice(0, 4).map((s: any, idx: number) => (
                    <span
                      key={idx}
                      className="px-1.5 py-0.5 bg-slate-950 border border-slate-850 text-[8px] font-mono text-slate-300 rounded"
                    >
                      {s.config?.department || s.type.slice(0, 4)}
                    </span>
                  ))}
                  {wf.parsedSteps?.length > 4 && (
                    <span className="px-1.5 py-0.5 text-[8px] font-mono text-gold">
                      +{wf.parsedSteps.length - 4} more
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
