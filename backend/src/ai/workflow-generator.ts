import { callGemini } from './gemini';

export class WorkflowGenerator {
  async generateWorkflow(description: string) {
    const prompt = `You are an elite Government Interoperability Platform Architect for India's Digital Public Infrastructure (DPI).
A department administrator or ministry official describes their service delivery / verification requirements:
"${description}"

Generate an optimal, secure, step-by-step interoperable workflow pipeline.
Each step must have:
- name: Clear descriptive title (e.g. "UIDAI Identity Authentication", "State Land Title RoR Verification", "ABHA Digital Health Record Query", "NPCI Direct Benefit Transfer Bridge", "Cross-Department Conflict Audit", "Automated Eligibility Engine", "Officer Final Sanction & Digital Signature")
- type: API_CALL, CONSENT_CHECK, DATA_QUALITY, ELIGIBILITY_CHECK, MANUAL_APPROVAL, or NOTIFICATION
- config: Object. For API_CALL, department must be one of: ["IDENTITY", "INCOME", "EDUCATION", "BANK", "HEALTH", "AGRICULTURE", "HOUSING"]
- estimatedLatency: e.g. "250ms", "400ms"
- dpdpConsentRequired: boolean

Return a clean JSON object containing:
- name: Formal Scheme / Process Name
- description: Executive summary of what this automated interop pipeline accomplishes
- steps: Array of configured steps
- confidenceScore: number (0.90 to 0.99)
- estimatedProcessingTime: e.g. "1.8 seconds total"
- fallbackStrategy: e.g. "Circuit breaker with exponential backoff & officer exception queue"`;

    const schema = {
      type: 'OBJECT',
      properties: {
        name: { type: 'STRING' },
        description: { type: 'STRING' },
        confidenceScore: { type: 'NUMBER' },
        estimatedProcessingTime: { type: 'STRING' },
        fallbackStrategy: { type: 'STRING' },
        steps: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              name: { type: 'STRING' },
              type: { type: 'STRING', enum: ['API_CALL', 'CONSENT_CHECK', 'DATA_QUALITY', 'ELIGIBILITY_CHECK', 'MANUAL_APPROVAL', 'NOTIFICATION'] },
              config: {
                type: 'OBJECT',
                properties: {
                  department: { type: 'STRING', enum: ['IDENTITY', 'INCOME', 'EDUCATION', 'BANK', 'HEALTH', 'AGRICULTURE', 'HOUSING'] }
                }
              },
              estimatedLatency: { type: 'STRING' },
              dpdpConsentRequired: { type: 'BOOLEAN' }
            },
            required: ['name', 'type', 'config']
          }
        }
      },
      required: ['name', 'description', 'steps']
    };

    const geminiResult = await callGemini(prompt, schema);
    if (geminiResult) {
      return {
        name: geminiResult.name,
        description: geminiResult.description,
        confidenceScore: geminiResult.confidenceScore || 0.98,
        estimatedProcessingTime: geminiResult.estimatedProcessingTime || '1.8s',
        fallbackStrategy: geminiResult.fallbackStrategy || 'Automated Circuit-Breaker with Officer Exception Queue',
        steps: JSON.stringify(geminiResult.steps)
      };
    }

    // Heuristic AI workflow generator fallback (100% offline resilient)
    const steps: any[] = [];
    const descLower = description.toLowerCase();

    // 1. Identity Gate
    steps.push({
      name: 'UIDAI Aadhaar e-KYC Verification',
      type: 'API_CALL',
      config: { department: 'IDENTITY' },
      estimatedLatency: '240ms',
      dpdpConsentRequired: true
    });

    // 2. Domain-specific department integrations
    if (descLower.includes('health') || descLower.includes('hospital') || descLower.includes('ayushman') || descLower.includes('abha') || descLower.includes('medical') || descLower.includes('doctor')) {
      steps.push({
        name: 'ABHA / NHA Digital Health Record Sync',
        type: 'API_CALL',
        config: { department: 'HEALTH' },
        estimatedLatency: '280ms',
        dpdpConsentRequired: true
      });
    }

    if (descLower.includes('land') || descLower.includes('farmer') || descLower.includes('kisan') || descLower.includes('agri') || descLower.includes('crop') || descLower.includes('bhulekh')) {
      steps.push({
        name: 'State Bhulekh / Bhoomi Land Records Audit',
        type: 'API_CALL',
        config: { department: 'AGRICULTURE' },
        estimatedLatency: '320ms',
        dpdpConsentRequired: true
      });
    }

    if (descLower.includes('house') || descLower.includes('housing') || descLower.includes('pmay') || descLower.includes('urban') || descLower.includes('slum') || descLower.includes('property')) {
      steps.push({
        name: 'PMAY Urban Property & Cadastral Survey Check',
        type: 'API_CALL',
        config: { department: 'HOUSING' },
        estimatedLatency: '360ms',
        dpdpConsentRequired: true
      });
    }

    if (descLower.includes('education') || descLower.includes('college') || descLower.includes('degree') || descLower.includes('scholarship') || descLower.includes('student') || descLower.includes('school')) {
      steps.push({
        name: 'NAD / DigiLocker University Degree Check',
        type: 'API_CALL',
        config: { department: 'EDUCATION' },
        estimatedLatency: '410ms',
        dpdpConsentRequired: true
      });
    }

    if (descLower.includes('income') || descLower.includes('tax') || descLower.includes('salary') || descLower.includes('bpl') || descLower.includes('financial') || descLower.includes('scholarship') || descLower.includes('pmay')) {
      steps.push({
        name: 'Income Tax Return & SECC Bracket Audit',
        type: 'API_CALL',
        config: { department: 'INCOME' },
        estimatedLatency: '350ms',
        dpdpConsentRequired: true
      });
    }

    // 3. Bank Account DBT Gateway
    steps.push({
      name: 'NPCI Aadhaar-Seeded Bank Escrow / DBT Gateway',
      type: 'API_CALL',
      config: { department: 'BANK' },
      estimatedLatency: '820ms',
      dpdpConsentRequired: true
    });

    // 4. Data Quality Conflict Resolution Engine
    steps.push({
      name: 'AI Cross-Department Data Integrity & Conflict Audit',
      type: 'DATA_QUALITY',
      config: {},
      estimatedLatency: '110ms',
      dpdpConsentRequired: false
    });

    // 5. Automated Rules Eligibility
    steps.push({
      name: 'Automated Rules Eligibility & Scoring Matrix',
      type: 'ELIGIBILITY_CHECK',
      config: {},
      estimatedLatency: '90ms',
      dpdpConsentRequired: false
    });

    // 6. Officer Final Sanction
    steps.push({
      name: 'Verification Officer Digital Signature & Payout Sanction',
      type: 'MANUAL_APPROVAL',
      config: {},
      estimatedLatency: 'Manual',
      dpdpConsentRequired: false
    });

    let workflowTitle = 'Custom Digital Interoperability Pipeline';
    if (descLower.includes('solar') || descLower.includes('surya')) workflowTitle = 'PM Surya Ghar Rooftop Solar Interop Pipeline';
    else if (descLower.includes('health') || descLower.includes('ayushman')) workflowTitle = 'Ayushman Bharat Digital Health Card Pipeline';
    else if (descLower.includes('kisan') || descLower.includes('farmer')) workflowTitle = 'PM-KISAN DBT Agrarian Support Pipeline';
    else if (descLower.includes('mudra') || descLower.includes('msme') || descLower.includes('business')) workflowTitle = 'PMMY Collateral-Free MSME Loan Pipeline';
    else if (descLower.includes('scholarship')) workflowTitle = 'National Merit Scholarship Verification Pipeline';

    return {
      name: workflowTitle,
      description: `Automated end-to-end multi-department verification generated for: "${description.substring(0, 90)}..."`,
      confidenceScore: 0.97,
      estimatedProcessingTime: `${(steps.length * 0.35).toFixed(1)}s automated execution`,
      fallbackStrategy: 'Circuit-Breaker Failover + Auto Officer Escalation Queue',
      steps: JSON.stringify(steps)
    };
  }
}
