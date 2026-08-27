import { Router } from 'express';
import { bankService } from '../mock-services/bank-service';
import { SlaPredictor } from '../ai/sla-predictor';
import { WorkflowEngine } from '../core/workflow-engine';
import { prisma } from '../index';
import { catchAsync } from '../middleware/error-handler';
import { seedDb } from '../core/seed-db';

const router = Router();
const slaPredictor = new SlaPredictor();
const workflowEngine = new WorkflowEngine();

let isFailureSimulated = false;

router.post('/reset', catchAsync(async (req, res) => {
  try {
    await seedDb(prisma);
    res.json({ message: 'Database reset successfully to seed state' });
  } catch (error) {
    console.error('Reset error:', error);
    res.status(500).json({ error: 'Failed to reset demo data' });
  }
}));

router.post('/simulate-failure', catchAsync(async (req, res) => {
  isFailureSimulated = !isFailureSimulated;
  bankService.configure(isFailureSimulated ? 0.0 : 0.75); // 0% success if down, else 75%
  
  // Also update Bank department status in database
  await prisma.departmentSystem.updateMany({
    where: { code: 'BANK' },
    data: {
      status: isFailureSimulated ? 'DOWN' : 'HEALTHY',
      successRate: isFailureSimulated ? 0.0 : 0.75
    }
  });

  res.json({
    message: isFailureSimulated 
      ? 'Bank Server SIMULATION DOWN: Circuit breaker & retry queue activated' 
      : 'Bank Server Restored: Operational (HEALTHY)',
    isFailureSimulated
  });
}));

router.post('/run-scholarship', catchAsync(async (req, res) => {
  let citizen = await prisma.user.findFirst({ where: { role: 'CITIZEN' } });
  if (!citizen) {
    await seedDb(prisma);
    citizen = await prisma.user.findFirst({ where: { role: 'CITIZEN' } });
  }
  
  let workflowDef = await prisma.workflowDefinition.findFirst({ where: { name: 'SCHOLARSHIP' } });
  if (!workflowDef) {
    workflowDef = await prisma.workflowDefinition.findFirst();
  }
  
  if (!workflowDef) return res.status(400).json({ error: 'Workflow definition not found' });
  
  const application = await prisma.application.create({
    data: {
      applicationNumber: `APP-SCHO-${Math.floor(10000 + Math.random() * 90000)}`,
      userId: citizen!.id,
      type: 'SCHOLARSHIP',
      status: 'SUBMITTED',
      submittedData: JSON.stringify({
        scheme: 'National Merit Scholarship Scheme (NSP)',
        category: 'Higher Education Merit Grant',
        applicantName: citizen!.fullName,
        aadhaarId: citizen!.aadhaarId,
        annualFamilyIncome: '₹4,50,000',
        universityName: 'Visvesvaraya Technological University',
        course: 'B.Tech Computer Science & Engineering',
        percentage: '82.5%'
      })
    }
  });

  await workflowEngine.startWorkflow(application.id, workflowDef.id);
  res.json({ 
    message: 'Demo scholarship workflow started successfully', 
    applicationId: application.id,
    applicationNumber: application.applicationNumber 
  });
}));

router.get('/sla-prediction', catchAsync(async (req, res) => {
  const { applicationId } = req.query;
  const prediction = await slaPredictor.predictBreachRisk(applicationId as string || 'test-id');
  res.json(prediction);
}));

export default router;
