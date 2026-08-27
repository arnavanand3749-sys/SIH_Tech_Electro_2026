'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Compass,
  X,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Languages,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Landmark,
  User,
  Zap,
  Lock,
  Layers,
  FileText,
  AlertTriangle,
  Activity,
  ArrowRight,
  Search,
  BookOpen,
  GraduationCap,
  HeartPulse,
  Tractor,
  Home as HomeIcon,
  Briefcase,
  Flame,
  Globe2,
  Hammer
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SCHEMES, GovernmentScheme } from '@/lib/schemes';

export interface TourStep {
  titleEn: string;
  titleHi: string;
  badgeEn: string;
  badgeHi: string;
  descEn: string;
  descHi: string;
  icon: any;
  iconColor: string;
  tipsEn: string[];
  tipsHi: string[];
  keyHighlightEn?: string;
  keyHighlightHi?: string;
}

const CITIZEN_TOUR: TourStep[] = [
  {
    titleEn: 'Zero-Paperwork Scheme Access',
    titleHi: 'जीरो-पेपरवर्क सरकारी योजनाएं',
    badgeEn: 'Step 1 of 4 · Platform Overview',
    badgeHi: 'चरण 1 / 4 · प्लेटफॉर्म परिचय',
    descEn: 'Welcome to GovConnect! You can now explore and apply for 29+ central, state, and international welfare schemes without uploading a single physical photocopy or PDF scan.',
    descHi: 'GovConnect में आपका स्वागत है! अब आप बिना किसी फोटोकॉपी या PDF स्कैन अपलोड किए 29+ केंद्रीय, राज्य व अंतरराष्ट्रीय सरकारी योजनाओं के लिए आवेदन कर सकते हैं।',
    icon: Sparkles,
    iconColor: 'text-amber-400',
    tipsEn: [
      'No physical visits to multiple government offices required.',
      'Single-window access to Scholarships, PM-KISAN, Ayushman Bharat, PMAY, and MSME Loans.'
    ],
    tipsHi: [
      'सरकारी दफ्तरों के चक्कर काटने और कतार में खड़े रहने की आवश्यकता नहीं।',
      'छात्रवृत्ति, पीएम-किसान, आयुष्मान भारत, आवास और मुद्रा लोन का एकीकृत सिंगल-विंडो पोर्टल।'
    ],
    keyHighlightEn: '⚡ 100% Zero Document Uploads Required',
    keyHighlightHi: '⚡ 100% बिना किसी दस्तावेज को अपलोड किए अर्जी'
  },
  {
    titleEn: '1-Click DPDP Digital Consent',
    titleHi: '1-क्लिक डीपीडीपी डिजिटल सहमति',
    badgeEn: 'Step 2 of 4 · Privacy & Trust',
    badgeHi: 'चरण 2 / 4 · प्राइवेसी व सहमति',
    descEn: 'Compliant with India’s Digital Personal Data Protection (DPDP) Act, 2023. With a single click, you authorize GovConnect to query your verified records directly from UIDAI, Income Tax, DigiLocker, and NPCI.',
    descHi: 'डिजिटल पर्सनल डेटा प्रोटेक्शन (DPDP) एक्ट 2023 के तहत, आप 1-क्लिक में सहमति देते हैं जिससे सिस्टम सुरक्षित रूप से यूआईडीएआई, इनकम टैक्स और डिजीलॉकर से डेटा फेच करता है।',
    icon: Lock,
    iconColor: 'text-emerald-400',
    tipsEn: [
      'Your data is fetched directly from the issuing authority (UIDAI, CBDT, etc.).',
      'Time-bound, purpose-limited, and recorded on a tamper-proof audit ledger.'
    ],
    tipsHi: [
      'डेटा सीधे संबंधित सरकारी प्राधिकरण से सुरक्षित पाइपलाइन में आता है।',
      'हर सहमति का टाइमस्टैम्प और ऑडिट ट्रेल सुरक्षित लेज़र में दर्ज होता है।'
    ],
    keyHighlightEn: '🔐 End-to-End Cryptographic Privacy & DPDP Compliance',
    keyHighlightHi: '🔐 एंड-टू-एंड डेटा सुरक्षा व डीपीडीपी अनुपालन'
  },
  {
    titleEn: 'Live Interoperability Verification Track',
    titleHi: 'लाइव इंटरऑपरेबिलिटी सत्यापन ट्रैक',
    badgeEn: 'Step 3 of 4 · Real-Time Tracking',
    badgeHi: 'चरण 3 / 4 · रियल-टाइम लाइव ट्रैकिंग',
    descEn: 'Once submitted, watch our multi-department engine cross-verify your identity, academic degrees, tax exemptions, and bank mapping in under 5 seconds with live green checkmarks.',
    descHi: 'अर्जी सबमिट होते ही हमारा इंजन आपकी पहचान, शैक्षणिक डिग्री, आय सीमा और बैंक मैपिंग को 5 सेकंड के अंदर लाइव ग्रीन चेकमार्क के साथ वेरिफाई करता है।',
    icon: Activity,
    iconColor: 'text-blue-400',
    tipsEn: [
      'Real-time step-by-step pipeline status (0% to 100% progress).',
      'Instant notification of completion or actionable items.'
    ],
    tipsHi: [
      'स्क्रीन पर रियल-टाइम प्रोग्रेस बार (0% से 100% सत्यापन)।',
      'हर स्टेप पूरा होने पर नागरिक को तुरंत लाइव नोटिफिकेशन।'
    ],
    keyHighlightEn: '⏱️ Multi-Registry Cross-Verification in < 5 Seconds',
    keyHighlightHi: '⏱️ 5 सेकंड में सभी सरकारी विभागों से लाइव मिलान'
  },
  {
    titleEn: 'Direct Benefit Transfer (DBT) Payout',
    titleHi: 'डायरेक्ट बेनिफिट ट्रांसफर (DBT) भुगतान',
    badgeEn: 'Step 4 of 4 · Instant Disbursement',
    badgeHi: 'चरण 4 / 4 · सीधा बैंक खाता भुगतान',
    descEn: 'As soon as the verification officer approves your dossier, Direct Benefit Transfer is automatically authorized to your Aadhaar-linked NPCI bank account with zero middleman delay.',
    descHi: 'सत्यापन अधिकारी की मंजूरी मिलते ही, डीबीटी फंड बिना किसी बिचौलिए के सीधे आपके आधार-सीडेड बैंक खाते में ट्रांसफर कर दिया जाता है।',
    icon: CheckCircle2,
    iconColor: 'text-emerald-400',
    tipsEn: [
      'Pre-validated bank accounts prevent rejected bank transactions.',
      'Explore all 29+ schemes in the Schemes Summary tab anytime.'
    ],
    tipsHi: [
      'एनपीसीआई प्री-वेरिफाइड अकाउंट से ट्रांजैक्शन फेल होने का जोखिम शून्य।',
      'ऊपर "सभी 29+ योजनाएं" टैब पर क्लिक करके किसी भी योजना की जानकारी लें।'
    ],
    keyHighlightEn: '🏦 Direct Bank Disbursement with Zero Leakage',
    keyHighlightHi: '🏦 बिना किसी बिचौलिए के सीधे बैंक खाते में सहायता'
  }
];

const OFFICER_TOUR: TourStep[] = [
  {
    titleEn: 'Officer Verification & Payout Authority',
    titleHi: 'सत्यापन अधिकारी कंसोल परिचय',
    badgeEn: 'Step 1 of 4 · Operational Overview',
    badgeHi: 'चरण 1 / 4 · कंसोल कार्यप्रणाली',
    descEn: 'Welcome, Verification Officer. This console empowers you to review pre-verified digital dossiers, resolve cross-registry data conflicts, and sanction welfare payouts across 7 connected ministries.',
    descHi: 'स्वागत है अधिकारी महोदय! यह कंसोल आपको 7 मंत्रालयों से स्वतः सत्यापित डोजियर की समीक्षा करने, डेटा विसंगतियों को सुलझाने और डीबीटी फंड मंजूर करने की शक्ति देता है।',
    icon: Landmark,
    iconColor: 'text-amber-400',
    tipsEn: [
      'No physical files or manual document stamping needed.',
      'Pre-verified data points are extracted directly from authoritative government databases.'
    ],
    tipsHi: [
      'कागजी फाइलों या मैन्युअल सील-हस्ताक्षर की आवश्यकता समाप्त।',
      'सभी डेटा बिंदु सीधे आधिकारिक सरकारी डेटाबेस से सत्यापित आते हैं।'
    ],
    keyHighlightEn: '⚡ 90% Reduction in Administrative Paperwork',
    keyHighlightHi: '⚡ प्रशासनिक फाइलों के काम में 90% की बचत'
  },
  {
    titleEn: 'Pending Verification Queue',
    titleHi: 'लंबित सत्यापन कतार',
    badgeEn: 'Step 2 of 4 · Prioritized Queue',
    badgeHi: 'चरण 2 / 4 · प्राथमिकता कतार',
    descEn: 'The queue isolates only actionable files requiring your decision (SUBMITTED, IN_PROGRESS, ON_HOLD). Fully sanctioned and rejected files are archived separately for clarity.',
    descHi: 'यह कतार केवल उन फाइलों को प्राथमिकता से दिखाती है जिन पर आपको निर्णय लेना है। पूरी हो चुकी अर्जियां अलग से आर्काइव में दिखती हैं।',
    icon: FileText,
    iconColor: 'text-blue-400',
    tipsEn: [
      'Filter by Scheme (Scholarship, Ayushman, PM-KISAN, Housing, MSME Loans).',
      'Click "View Dossier" to inspect unmasked citizen registry data.'
    ],
    tipsHi: [
      'योजना अनुसार फ़िल्टर करें (छात्रवृत्ति, किसान सम्मान, आवास, मुद्रा)।',
      '"View Dossier" पर क्लिक करके नागरिक की संपूर्ण सत्यापित जानकारी देखें।'
    ],
    keyHighlightEn: '📋 Clean, Focused & High-Velocity Queue Management',
    keyHighlightHi: '📋 साफ, व्यवस्थित और त्वरित फाइल निस्तारण'
  },
  {
    titleEn: 'AI Conflict Resolver (Discrepancy Audits)',
    titleHi: 'एआई डेटा विसंगति समाधान (कन्फ्लिक्ट्स)',
    badgeEn: 'Step 3 of 4 · Fraud & Error Prevention',
    badgeHi: 'चरण 3 / 4 · त्रुटि व फर्जीवाड़ा रोकथाम',
    descEn: 'When cross-registry differences occur (e.g. Aadhaar DOB vs Income Tax DOB), the AI pauses the file at ON_HOLD. You can inspect side-by-side values and resolve with 1 click to auto-resume the pipeline.',
    descHi: 'जब 2 विभागों के डेटा में अंतर आता है (जैसे आधार और इनकम टैक्स में जन्मतिथि), तो एआई फाइल को ON_HOLD करता है। आप दोनों वैल्यू देखकर 1 क्लिक में सही वैल्यू चुनकर पाइपलाइन आगे बढ़ा सकते हैं।',
    icon: AlertTriangle,
    iconColor: 'text-rose-400',
    tipsEn: [
      'Eliminates blanket rejections for minor clerical or spelling variations.',
      'Resolving automatically resumes the workflow without starting over.'
    ],
    tipsHi: [
      'मामूली स्पेलिंग या फॉर्मेट अंतर के कारण पात्र नागरिक की अर्जी खारिज नहीं होती।',
      'समाधान होते ही वर्कफ्लो अपने आप अगले स्टेप पर बढ़ जाता है।'
    ],
    keyHighlightEn: '🔍 AI-Assisted Discrepancy Reconciliation in 1-Click',
    keyHighlightHi: '🔍 1-क्लिक में एआई सहायता से डेटा विसंगति समाधान'
  },
  {
    titleEn: '1-Click Sanction & Immutable Audit Trail',
    titleHi: '1-क्लिक स्वीकृति व ऑडिट लेज़र',
    badgeEn: 'Step 4 of 4 · Payout Authorization',
    badgeHi: 'चरण 4 / 4 · भुगतान संस्वीकृति',
    descEn: 'Clicking "Approve" immediately sanctions the benefit, triggers real-time citizen notification, and records your officer identity and timestamp on the tamper-proof Audit Trail.',
    descHi: '"Approve" दबाते ही लाभ स्वीकृत हो जाता है, नागरिक को तुरंत संदेश जाता है और आपका ऑफिसर आईडी व टाइमस्टैम्प ऑडिट ट्रेल में हमेशा के लिए दर्ज हो जाता है।',
    icon: ShieldCheck,
    iconColor: 'text-emerald-400',
    tipsEn: [
      'All officer decisions are cryptographically logged with timestamps.',
      'Direct integration with NPCI DBT gateway for immediate disbursement.'
    ],
    tipsHi: [
      'हर निर्णय का सुरक्षित ऑडिट लेज़र रिकॉर्ड भविष्य की जांच के लिए उपलब्ध।',
      'एनपीसीआई डीबीटी गेटवे के साथ तुरंत भुगतान जारी करने की सुविधा।'
    ],
    keyHighlightEn: '🏛️ 100% Forensic Accountability & SLA Tracking',
    keyHighlightHi: '🏛️ 100% पारदर्शी और जवाबदेह प्रशासनिक व्यवस्था'
  }
];

const ADMIN_TOUR: TourStep[] = [
  {
    titleEn: 'Admin Telemetry & National Monitoring',
    titleHi: 'प्रशासक टेलीमेट्री व राष्ट्रीय मॉनिटरिंग',
    badgeEn: 'Step 1 of 4 · System Health',
    badgeHi: 'चरण 1 / 4 · सिस्टम टेलीमेट्री',
    descEn: 'Welcome, Administrator. Monitor live health, response latencies, and transaction success rates across all connected ministries (UIDAI, CBDT, DigiLocker, NPCI, Housing, MEA).',
    descHi: 'स्वागत है प्रशासक महोदय! सभी जुड़े मंत्रालयों (UIDAI, इनकम टैक्स, डिजीलॉकर, NPCI बैंक, आवास, MEA) के सर्वर की लाइव स्थिति, लेटेंसी और सफलता दर का निरीक्षण करें।',
    icon: Activity,
    iconColor: 'text-cyan-400',
    tipsEn: [
      'Real-time heartbeat indicators for all central and state department APIs.',
      'Automated Circuit Breakers isolate failing department endpoints to prevent cascade failures.'
    ],
    tipsHi: [
      'सभी केंद्रीय व राज्य एपीआई की रियल-टाइम हार्टबीट व लेटेंसी।',
      'सर्वर धीमा होने पर सर्किट ब्रेकर ऑटो-रीट्राई व फॉलबैक संभालता है।'
    ],
    keyHighlightEn: '⚡ 24/7 Resilience & Zero-Downtime Governance',
    keyHighlightHi: '⚡ 24/7 सुरक्षित और निरंतर चलने वाला सिस्टम'
  },
  {
    titleEn: 'AI Schema Copilot (Data Normalizer)',
    titleHi: 'एआई स्कीमा कोपायलट (डेटा ट्रांसलेशन)',
    badgeEn: 'Step 2 of 4 · Database Unification',
    badgeHi: 'चरण 2 / 4 · डेटाबेस एकीकरण',
    descEn: 'When onboarding new state registries with non-standard formats (e.g. annual_income vs yearly_salary), the AI Schema Copilot analyzes the schema and maps it to National Standards with 95%+ confidence.',
    descHi: 'जब कोई नया राज्य या विभाग जुड़ता है, तो एआई स्कीमा कोपायलट उसके अलग-अलग डेटा फील्ड्स को समझकर 95%+ सटीकता के साथ राष्ट्रीय सरकारी स्कीमा में स्वतः मैप कर देता है।',
    icon: Layers,
    iconColor: 'text-amber-400',
    tipsEn: [
      'Reduces new department onboarding time from 6 months of coding to 10 seconds.',
      'Admin reviews confidence score and approves mappings with 1 click.'
    ],
    tipsHi: [
      'नए विभाग को जोड़ने का 6 महीने का कोडिंग समय घटकर 10 सेकंड।',
      'एडमिन एआई कॉन्फिडेंस देखकर 1 क्लिक में स्कीमा मैप अप्रूव कर सकता है।'
    ],
    keyHighlightEn: '🤖 Autonomous Schema Mapping & Semantic Translation',
    keyHighlightHi: '🤖 स्वचालित डेटाबेस मैपिंग व एआई ट्रांसलेशन'
  },
  {
    titleEn: 'AI Workflow Generator (Prompt-to-Pipeline)',
    titleHi: 'एआई वर्कफ्लो जनरेटर (प्रॉम्प्ट से पाइपलाइन)',
    badgeEn: 'Step 3 of 4 · Instant Policy Deployment',
    badgeHi: 'चरण 3 / 4 · त्वरित योजना शुरुआत',
    descEn: 'Deploy a brand-new welfare pipeline by simply typing a natural language prompt (e.g. "Create a zero-paperwork pipeline for Solar Rooftop"). The AI compiles the 6-step verification workflow in 5 seconds.',
    descHi: 'नई सरकारी योजना का विवरण सामान्य भाषा में लिखें (जैसे "सोलर रूफटॉप योजना के लिए पाइपलाइन बनाओ"), एआई 5 सेकंड में पूरा 6-स्टेप्स का वेरिफिकेशन वर्कफ्लो तैयार कर देगा।',
    icon: Zap,
    iconColor: 'text-purple-400',
    tipsEn: [
      'Eliminates custom software development cycles for new welfare policies.',
      'Generates department verification sequences, timeout limits, and fallback rules automatically.'
    ],
    tipsHi: [
      'नई नीतियों के लिए अलग से सॉफ्टवेयर बनवाने का खर्च व समय खत्म।',
      'वेरिफिकेशन स्टेप्स, टाइमआउट और नियम स्वतः कॉन्फ़िगर हो जाते हैं।'
    ],
    keyHighlightEn: '🚀 Natural Language to Production-Ready Workflow in 5s',
    keyHighlightHi: '🚀 सामान्य भाषा से 5 सेकंड में सरकारी वर्कफ्लो तैयार'
  },
  {
    titleEn: 'Predictive SLA Engine & Audit Ledger',
    titleHi: 'प्रेडिक्टिव एसएलए इंजन व ऑडिट लेज़र',
    badgeEn: 'Step 4 of 4 · Governance & Analytics',
    badgeHi: 'चरण 4 / 4 · अनुपालन व ऑडिट',
    descEn: 'Our predictive SLA engine analyzes queue depth and API latencies to alert officers before deadlines are breached, while the immutable Audit Ledger logs every transaction for compliance.',
    descHi: 'हमारा प्रेडिक्टिव एसएलए इंजन कतार और सर्वर लेटेंसी देखकर समय सीमा बीतने से पहले ही अलर्ट जारी करता है, और ऑडिट लेज़र हर डेटा एक्सेस को सुरक्षित रखता है।',
    icon: ShieldCheck,
    iconColor: 'text-emerald-400',
    tipsEn: [
      'Proactive bottleneck prevention ensures 99.8% on-time application processing.',
      'Searchable forensic audit ledger meeting DPDP Act & CAG requirements.'
    ],
    tipsHi: [
      '99.8% अर्जियों का समय सीमा के अंदर अनिवार्य निस्तारण।',
      'डीपीडीपी एक्ट व कैग (CAG) मानकों के अनुरूप फुल ऑडिट ट्रेल।'
    ],
    keyHighlightEn: '📊 Complete Transparency & Anti-Corruption Oversight',
    keyHighlightHi: '📊 100% पारदर्शी, सुरक्षित और भ्रष्टाचार-मुक्त शासन'
  }
];

const SCHEME_CATEGORY_MAP: Record<string, { labelEn: string; labelHi: string; icon: any }> = {
  ALL: { labelEn: 'All Schemes (29)', labelHi: 'सभी 29 योजनाएं', icon: Sparkles },
  EDUCATION: { labelEn: 'Education & Merit', labelHi: 'शिक्षा व छात्रवृत्ति', icon: GraduationCap },
  HEALTH: { labelEn: 'Health & ABHA', labelHi: 'स्वास्थ्य व आयुष्मान', icon: HeartPulse },
  AGRICULTURE: { labelEn: 'Agriculture & Land', labelHi: 'कृषि व किसान', icon: Tractor },
  HOUSING: { labelEn: 'Urban & Rural Housing', labelHi: 'आवास योजनाएं', icon: HomeIcon },
  FINANCE: { labelEn: 'MSME & Loans', labelHi: 'मुद्रा लोन व वित्त', icon: Briefcase },
  SOCIAL: { labelEn: 'Clean Energy & LPG', labelHi: 'उज्ज्वला व गैस', icon: Flame },
  ENERGY: { labelEn: 'Solar & Rooftop', labelHi: 'सोलर व ऊर्जा', icon: Zap },
  SKILLS: { labelEn: 'Artisans & Skills', labelHi: 'कौशल व कारीगर', icon: Hammer },
  INTERNATIONAL: { labelEn: 'MEA & Diaspora', labelHi: 'विदेश व वैश्विक छात्र', icon: Globe2 }
};

interface GuidedTourModalProps {
  role?: 'CITIZEN' | 'OFFICER' | 'ADMIN';
  isOpen: boolean;
  onClose: () => void;
}

export function GuidedTourModal({ role = 'CITIZEN', isOpen, onClose }: GuidedTourModalProps) {
  const [activeTab, setActiveTab] = useState<'WALKTHROUGH' | 'SCHEMES'>('WALKTHROUGH');
  const [currentStep, setCurrentStep] = useState(0);
  const [lang, setLang] = useState<'EN' | 'HI'>('HI');
  const [schemeSearch, setSchemeSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('ALL');

  const tourData = role === 'OFFICER' ? OFFICER_TOUR : role === 'ADMIN' ? ADMIN_TOUR : CITIZEN_TOUR;

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0);
      setActiveTab('WALKTHROUGH');
      setSchemeSearch('');
      setSelectedCat('ALL');
    }
  }, [isOpen, role]);

  if (!isOpen) return null;

  const step = tourData[currentStep];
  const Icon = step.icon;
  const isLast = currentStep === tourData.length - 1;

  const handleNext = () => {
    if (isLast) {
      if (role === 'CITIZEN' && activeTab === 'WALKTHROUGH') {
        setActiveTab('SCHEMES');
      } else {
        onClose();
      }
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  };

  const filteredSchemes = SCHEMES.filter(s => {
    const matchCat = selectedCat === 'ALL' || s.category === selectedCat;
    const matchSearch =
      !schemeSearch ||
      s.title.toLowerCase().includes(schemeSearch.toLowerCase()) ||
      s.benefit.toLowerCase().includes(schemeSearch.toLowerCase()) ||
      s.ministry.toLowerCase().includes(schemeSearch.toLowerCase()) ||
      s.description.toLowerCase().includes(schemeSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#091122] border border-[#1E3A66] rounded-3xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[92vh]">
        {/* Top Tricolor Accent Line */}
        <div className="h-1 bg-gradient-to-r from-[#FF671F] via-[#FFFFFF] to-[#046A38]" />

        {/* Modal Header */}
        <div className="p-4 sm:p-5 pb-3 border-b border-[#14223A] flex flex-wrap items-center justify-between gap-3 bg-[#060D1A]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#0E1E38] border border-[#1E3A66] rounded-xl text-gold">
              <Compass className="h-5 w-5 animate-spin" style={{ animationDuration: '12s' }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-bold text-white tracking-wide">
                  {role === 'OFFICER'
                    ? lang === 'HI' ? 'सत्यापन अधिकारी टूर' : 'Officer Console Guided Tour'
                    : role === 'ADMIN'
                    ? lang === 'HI' ? 'प्रशासक टेलीमेट्री टूर' : 'Admin Telemetry Guided Tour'
                    : lang === 'HI' ? 'नागरिक पोर्टल गाइड' : 'Citizen Services Guide'}
                </span>
                <Badge className="bg-gold/10 text-gold border-gold/30 text-[9px] uppercase font-bold py-0.5 px-2">
                  {role} Mode
                </Badge>
              </div>
              <p className="text-[11px] text-slate-400">
                {lang === 'HI' ? 'GovConnect की मुख्य विशेषताएं और योजनाओं का संपूर्ण विवरण' : 'Interactive guide to GovConnect features and 29+ welfare schemes'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Switcher Button */}
            <button
              onClick={() => setLang(l => l === 'HI' ? 'EN' : 'HI')}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0E1A30] border border-[#1E3A66] hover:border-gold text-slate-200 text-xs font-bold transition shadow-sm cursor-pointer"
            >
              <Languages className="h-3.5 w-3.5 text-gold" />
              <span>{lang === 'HI' ? 'English' : 'हिन्दी'}</span>
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-[#0E1A30] hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 border border-[#1E3A66] transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Tab Switcher (Citizen Role Only) */}
        {role === 'CITIZEN' && (
          <div className="px-5 pt-3 border-b border-[#14223A] bg-[#070E1E] flex items-center gap-2">
            <button
              onClick={() => setActiveTab('WALKTHROUGH')}
              className={`pb-2.5 px-3 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'WALKTHROUGH'
                  ? 'border-gold text-gold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{lang === 'HI' ? '1. प्रक्रिया व कार्यप्रणाली' : '1. How It Works Guide'}</span>
            </button>
            <button
              onClick={() => setActiveTab('SCHEMES')}
              className={`pb-2.5 px-3 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'SCHEMES'
                  ? 'border-gold text-gold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{lang === 'HI' ? '2. सभी 29+ योजनाओं का विवरण (Directory)' : '2. All 29+ Schemes Summary'}</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-gold/20 text-gold font-mono font-bold">29</span>
            </button>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {activeTab === 'WALKTHROUGH' ? (
            <>
              {/* Step Badge & Step Dots */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gold bg-gold/10 px-2.5 py-1 rounded-full border border-gold/20">
                  {lang === 'HI' ? step.badgeHi : step.badgeEn}
                </span>

                <div className="flex items-center gap-1.5">
                  {tourData.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentStep(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === currentStep
                          ? 'w-6 bg-gold'
                          : 'w-2 bg-slate-700 hover:bg-slate-500'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Title & Icon Header */}
              <div className="flex items-start gap-4">
                <div className={`p-3.5 bg-[#050A14] border border-[#182845] rounded-2xl ${step.iconColor} shadow-md`}>
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                    {lang === 'HI' ? step.titleHi : step.titleEn}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed font-normal">
                    {lang === 'HI' ? step.descHi : step.descEn}
                  </p>
                </div>
              </div>

              {/* Key Feature Highlight Pill */}
              <div className="p-3 bg-[#050C1A] border border-[#1D4ED8]/30 rounded-xl flex items-center gap-2.5 text-xs text-blue-300 font-semibold shadow-inner">
                <Zap className="h-4 w-4 text-gold flex-shrink-0" />
                <span>{lang === 'HI' ? step.keyHighlightHi : step.keyHighlightEn}</span>
              </div>

              {/* Core Takeaways Checklist */}
              <div className="space-y-2 pt-1">
                <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 block">
                  {lang === 'HI' ? 'महत्वपूर्ण बिंदु (Key Takeaways):' : 'Key Highlights & Tips:'}
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {(lang === 'HI' ? step.tipsHi : step.tipsEn).map((tip, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-2.5 bg-[#070D1A] border border-[#14223A] rounded-xl text-xs text-slate-200">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Jump to Schemes Directory Button (For Citizen Tour) */}
              {role === 'CITIZEN' && (
                <div className="p-3.5 bg-gradient-to-r from-gold/10 via-amber-500/5 to-transparent border border-gold/20 rounded-2xl flex items-center justify-between gap-3 mt-4">
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="h-5 w-5 text-gold flex-shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-white">
                        {lang === 'HI' ? 'सभी 29+ योजनाओं का संक्षिप्त विवरण देखना चाहते हैं?' : 'Want to explore all 29+ Government Schemes?'}
                      </h4>
                      <p className="text-[10px] text-slate-400">
                        {lang === 'HI' ? 'छात्रवृत्ति, स्वास्थ्य, कृषि, आवास, मुद्रा लोन और सौर ऊर्जा योजनाओं का विवरण' : 'Higher Education, PM-KISAN, Ayushman, PMAY, MUDRA & Solar schemes.'}
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => setActiveTab('SCHEMES')}
                    className="bg-gold text-slate-950 font-bold text-xs py-1 px-3 rounded-lg border-0 shadow-sm hover:bg-yellow-400 flex-shrink-0 cursor-pointer"
                  >
                    {lang === 'HI' ? 'योजनाएं देखें →' : 'View Schemes →'}
                  </Button>
                </div>
              )}
            </>
          ) : (
            /* ── ALL 29+ SCHEMES EXPLORER TAB ── */
            <div className="space-y-4">
              {/* Search Bar & Stats */}
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    value={schemeSearch}
                    onChange={(e) => setSchemeSearch(e.target.value)}
                    placeholder={lang === 'HI' ? 'योजना का नाम, मंत्रालय या लाभ खोजें...' : 'Search by scheme name, ministry, or benefit...'}
                    className="w-full bg-[#050A14] border border-[#182845] focus:border-gold rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition"
                  />
                  {schemeSearch && (
                    <button
                      onClick={() => setSchemeSearch('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <span className="text-[11px] text-slate-400 font-mono self-center">
                  {lang === 'HI' ? `कुल उपलब्ध: ${filteredSchemes.length} योजनाएं` : `Showing ${filteredSchemes.length} of 29 Schemes`}
                </span>
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1">
                {Object.entries(SCHEME_CATEGORY_MAP).map(([catKey, catMeta]) => {
                  const CatIcon = catMeta.icon;
                  const isSelected = selectedCat === catKey;
                  return (
                    <button
                      key={catKey}
                      onClick={() => setSelectedCat(catKey)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-gold text-slate-950 shadow-sm'
                          : 'bg-[#0E1A30] border border-[#182845] text-slate-300 hover:text-white hover:border-slate-600'
                      }`}
                    >
                      <CatIcon className="h-3 w-3" />
                      <span>{lang === 'HI' ? catMeta.labelHi : catMeta.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              {/* Schemes Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {filteredSchemes.map((scheme) => {
                  const SchemeIcon = scheme.icon;
                  const isDeprecated = scheme.status === 'DEPRECATED';
                  const isUpcoming = scheme.status === 'UPCOMING';

                  return (
                    <div
                      key={scheme.id}
                      className="p-3.5 bg-[#060D1A] border border-[#182845] hover:border-[#2A4D80] rounded-2xl transition flex flex-col justify-between gap-3 text-xs relative group"
                    >
                      <div>
                        {/* Ministry & Category */}
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <span className="text-[9px] uppercase font-mono font-bold text-slate-400 truncate max-w-[190px]">
                            {scheme.ministry}
                          </span>
                          <span className="text-[8px] uppercase font-bold px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-emerald-400">
                            {isDeprecated ? 'Archived' : isUpcoming ? 'Sandbox' : 'Active Interop'}
                          </span>
                        </div>

                        {/* Title */}
                        <div className="flex items-center gap-2 mb-2">
                          <div className="p-1.5 bg-[#0A1426] border border-[#182845] rounded-lg text-gold flex-shrink-0">
                            <SchemeIcon className="h-4 w-4" />
                          </div>
                          <h4 className="text-xs font-extrabold text-white group-hover:text-gold transition leading-tight">
                            {scheme.title}
                          </h4>
                        </div>

                        {/* Direct Benefit Box */}
                        <div className="p-2 bg-[#040812] border border-[#14223A] rounded-xl text-[11px] mb-2">
                          <span className="text-[9px] font-black uppercase text-gold block mb-0.5">
                            {lang === 'HI' ? '⚡ मुख्य लाभ (Direct Benefit):' : '⚡ Key Direct Benefit:'}
                          </span>
                          <span className="text-slate-200 font-semibold leading-snug block">
                            {scheme.benefit}
                          </span>
                        </div>

                        {/* Description Summary */}
                        <p className="text-[10px] text-slate-400 leading-relaxed line-clamp-2 mb-2">
                          {scheme.description}
                        </p>

                        {/* Connected Department Registries */}
                        <div className="flex flex-wrap gap-1">
                          {scheme.connectedDepts.slice(0, 3).map((dept) => (
                            <span
                              key={dept}
                              className="px-1.5 py-0.5 rounded bg-[#0A1426] border border-[#14223A] text-[8px] font-mono text-slate-400"
                            >
                              ⚡ {dept}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Direct Apply Button */}
                      <div className="pt-2 border-t border-[#14223A] flex items-center justify-between">
                        <span className="text-[9px] text-slate-500 font-mono">
                          {lang === 'HI' ? '1-क्लिक DPDP सहमति' : '1-Click DPDP Verification'}
                        </span>

                        <Link
                          href={`${scheme.applyUrl}?scheme=${scheme.id}&title=${encodeURIComponent(scheme.title)}`}
                          onClick={onClose}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-[11px] rounded-lg transition"
                        >
                          <span>{lang === 'HI' ? 'अप्लाई करें' : 'Apply Now'}</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  );
                })}

                {filteredSchemes.length === 0 && (
                  <div className="col-span-2 text-center py-10 bg-[#060D1A] border border-dashed border-[#182845] rounded-2xl text-slate-400 text-xs">
                    {lang === 'HI' ? 'कोई योजना नहीं मिली। कृपया अलग कीवर्ड खोजें।' : 'No schemes match your search filter.'}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#14223A] bg-[#060D1A] flex items-center justify-between">
          {activeTab === 'WALKTHROUGH' ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrev}
                disabled={currentStep === 0}
                className="border-[#1E3A66] hover:bg-[#0E1A30] text-slate-300 text-xs py-1.5 px-3 rounded-xl disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5 mr-1" />
                {lang === 'HI' ? 'पिछला' : 'Previous'}
              </Button>

              <span className="text-[11px] text-slate-500 font-mono">
                {currentStep + 1} / {tourData.length}
              </span>

              <Button
                size="sm"
                onClick={handleNext}
                className="bg-gradient-to-r from-gold via-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-gold text-slate-950 font-extrabold text-xs py-1.5 px-4 rounded-xl shadow-lg border-0 cursor-pointer flex items-center gap-1.5"
              >
                <span>
                  {isLast
                    ? role === 'CITIZEN'
                      ? lang === 'HI' ? '29+ योजनाएं देखें →' : 'View 29+ Schemes →'
                      : lang === 'HI' ? 'टूर समाप्त करें ✓' : 'Finish Tour ✓'
                    : lang === 'HI' ? 'अगला' : 'Next'}
                </span>
                {!isLast && <ChevronRight className="h-3.5 w-3.5" />}
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveTab('WALKTHROUGH')}
                className="border-[#1E3A66] hover:bg-[#0E1A30] text-slate-300 text-xs py-1.5 px-3 rounded-xl cursor-pointer flex items-center gap-1.5"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>{lang === 'HI' ? '← वापस गाइड पर जाएं' : '← Back to How It Works'}</span>
              </Button>

              <Button
                size="sm"
                onClick={onClose}
                className="bg-gold hover:bg-yellow-400 text-slate-950 font-extrabold text-xs py-1.5 px-4 rounded-xl shadow-lg border-0 cursor-pointer"
              >
                {lang === 'HI' ? 'समझ गया / बंद करें ✓' : 'Got it / Close ✓'}
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function PlatformTourButton({ role = 'CITIZEN' }: { role?: 'CITIZEN' | 'OFFICER' | 'ADMIN' }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-gold/20 via-yellow-500/10 to-amber-500/20 hover:from-gold/30 hover:to-amber-500/30 border border-gold/40 text-gold text-xs font-bold transition shadow-sm cursor-pointer group active:scale-95"
      >
        <Compass className="h-3.5 w-3.5 text-gold group-hover:rotate-45 transition-transform" />
        <span>Platform Tour / गाइड (EN/HI)</span>
        <span className="flex h-1.5 w-1.5 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-gold"></span>
        </span>
      </button>

      <GuidedTourModal role={role} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
