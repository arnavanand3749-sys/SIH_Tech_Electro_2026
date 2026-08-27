import { callGemini } from './gemini';
import { prisma } from '../index';

export class SlaPredictor {
  async predictBreachRisk(applicationId: string) {
    // Gather system health and step statistics to feed into the prediction model
    const app = await prisma.application.findUnique({
      where: { id: applicationId },
      include: { workflowExecutions: true }
    });

    const activeDepts = await prisma.departmentSystem.findMany();
    const systemHealthSummary = activeDepts.map(d => `${d.code}: status=${d.status}, latency=${d.avgLatency}ms, success=${d.successRate * 100}%`).join('\n');
    
    const bankSys = activeDepts.find(d => d.code === 'BANK');
    const isBankSlowOrDown = bankSys ? (bankSys.status !== 'HEALTHY' || bankSys.successRate < 0.8) : false;

    const prompt = `You are a Government Workflow SLA Auditor AI. Predict the probability (0-100) of a service level agreement (SLA) deadline breach for Application #${applicationId}.
    
Application status: ${app?.status || 'SUBMITTED'}
Current step: Step #${app?.currentStep || 0}
Connected Systems Status:
${systemHealthSummary}

Return a JSON object containing:
- riskScore: Integer between 0 and 100
- predictedDelay: Delay estimation string (e.g. "3 days", "None")
- bottleneck: Name of system/step causing the bottleneck
- recommendation: Audit recommendation to clear the bottleneck.`;

    const schema = {
      type: 'OBJECT',
      properties: {
        riskScore: { type: 'INTEGER' },
        predictedDelay: { type: 'STRING' },
        bottleneck: { type: 'STRING' },
        recommendation: { type: 'STRING' }
      },
      required: ['riskScore', 'predictedDelay', 'bottleneck', 'recommendation']
    };

    const geminiResult = await callGemini(prompt, schema);
    if (geminiResult) return geminiResult;

    // Smart fallback calculations based on system health data
    let riskScore = 15;
    let bottleneck = 'None';
    let predictedDelay = 'None';
    let recommendation = 'Workflow running on track. Normal automated processing.';

    if (isBankSlowOrDown && app?.currentStep && app.currentStep >= 3) {
      riskScore = 85;
      bottleneck = 'Bank Verification System';
      predictedDelay = '3.5 days';
      recommendation = 'Bank Integration API is experiencing severe latency and error spikes. Route application to fallback manual banking portal or escalate for officer override.';
    } else if (app?.status === 'ON_HOLD') {
      riskScore = 70;
      bottleneck = 'Manual Document Review';
      predictedDelay = '2.0 days';
      recommendation = 'Resolve outstanding citizen data conflicts (DOB/Name mismatch) in the officer panel to resume automated processing.';
    } else if (isBankSlowOrDown) {
      riskScore = 45;
      bottleneck = 'Bank Routing check (Queued)';
      predictedDelay = '1 day';
      recommendation = 'API health degraded. Monitor response logs; system queue auto-retry is running.';
    }

    return {
      riskScore,
      predictedDelay,
      bottleneck,
      recommendation
    };
  }
}
