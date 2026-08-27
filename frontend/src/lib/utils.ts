import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { SCHEMES } from "./schemes";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

export function formatStatus(status: string) {
  return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

export function getSchemeName(type: string, submittedDataRaw?: any): string {
  if (submittedDataRaw) {
    try {
      const parsed = typeof submittedDataRaw === 'string' ? JSON.parse(submittedDataRaw) : submittedDataRaw;
      if (parsed?.scheme) return parsed.scheme;
      if (parsed?.schemeName) return parsed.schemeName;
      if (parsed?.title) return parsed.title;
    } catch {}
  }
  
  if (type) {
    const found = SCHEMES.find(s => s.id === type || s.id.toLowerCase() === type.toLowerCase());
    if (found) return found.title;

    switch (type.toUpperCase()) {
      case 'SCHOLARSHIP':
      case 'NATIONAL_SCHOLARSHIP':
        return 'National Merit Scholarship Scheme (NSP)';
      case 'AYUSHMAN_BHARAT':
      case 'PM_JAY':
      case 'HEALTH':
        return 'Ayushman Bharat (PM-JAY) Golden Card';
      case 'PM_KISAN':
      case 'AGRICULTURE':
        return 'PM-KISAN Samman Nidhi Direct Support';
      case 'PMAY_HOUSING':
      case 'PMAY':
      case 'HOUSING':
        return 'PMAY Affordable Housing Subsidy';
      case 'PM_MUDRA':
      case 'MUDRA':
      case 'MUDRA_LOAN':
        return 'Pradhan Mantri MUDRA Yojana (PMMY) MSME Loan';
      case 'PM_UYJAWALA':
      case 'PM_UJJWALA':
      case 'UJJWALA':
        return 'Pradhan Mantri Ujjwala Yojana (PMUY 2.0) LPG';
      case 'STUDY_IN_INDIA':
        return 'Study in India (SII) Global Education Portal';
      case 'MADAD_CONSULAR':
      case 'MADAD':
        return 'e-MADAD: Consular Grievances & Diaspora Relief';
      case 'ITEC_GLOBAL_SKILLS':
      case 'ITEC':
        return 'ITEC (Indian Technical & Economic Cooperation)';
      case 'INTERNATIONAL':
        return 'MEA Global Citizen & Diaspora Interoperability Gateway';
      default:
        return type.replace(/_/g, ' ');
    }
  }

  return 'National Merit Scholarship Scheme (NSP)';
}

