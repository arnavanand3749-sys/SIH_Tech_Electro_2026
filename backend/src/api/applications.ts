import { Router } from 'express';
import { prisma } from '../index';
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth';
import { catchAsync } from '../middleware/error-handler';
import { WorkflowEngine } from '../core/workflow-engine';
import { AuditLogger } from '../core/audit-logger';

const router = Router();
const workflowEngine = new WorkflowEngine();
const auditLogger = AuditLogger.getInstance();

router.post('/', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const { type, submittedData } = req.body;
  const applicationNumber = `APP-${type ? type.slice(0, 4) : 'GOV'}-${Math.floor(10000 + Math.random() * 90000)}`;
  
  const application = await prisma.application.create({
    data: {
      applicationNumber,
      userId: req.user!.id,
      type: type || 'SCHOLARSHIP',
      status: 'DRAFT',
      submittedData: JSON.stringify(submittedData)
    }
  });

  await auditLogger.log({
    userId: req.user!.id,
    action: 'APPLICATION_CREATED',
    resourceType: 'APPLICATION',
    resourceId: application.id,
    details: { applicationNumber, type, status: 'DRAFT' },
    success: true
  });

  res.json(application);
}));

router.get('/', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  if (req.user!.role === 'CITIZEN') {
    const apps = await prisma.application.findMany({ 
      where: { userId: req.user!.id },
      include: { workflowExecutions: { include: { workflowDefinition: true } }, dataConflicts: true },
      orderBy: { createdAt: 'desc' }
    });
    return res.json(apps);
  }
  const apps = await prisma.application.findMany({
    include: { workflowExecutions: { include: { workflowDefinition: true } }, dataConflicts: true, user: true },
    orderBy: { createdAt: 'desc' }
  });
  res.json(apps);
}));

router.get('/:id', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const app = await prisma.application.findUnique({ 
    where: { id: req.params.id },
    include: { workflowExecutions: { include: { workflowDefinition: true } }, dataConflicts: true, exceptionQueues: true, user: true }
  });
  if (!app) return res.status(404).json({ error: 'Application not found' });
  res.json(app);
}));

router.post('/:id/submit', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const app = await prisma.application.findUnique({ where: { id: req.params.id } });
  if (!app) return res.status(404).json({ error: 'Not found' });
  
  // Find workflow definition matching the application type
  let workflowDef = await prisma.workflowDefinition.findFirst({
    where: { name: app.type }
  });

  // Fallback to first workflow definition if specific name doesn't match
  if (!workflowDef) {
    workflowDef = await prisma.workflowDefinition.findFirst();
  }

  if (!workflowDef) return res.status(400).json({ error: 'No workflow definition found' });

  await prisma.application.update({
    where: { id: app.id },
    data: { status: 'SUBMITTED' }
  });

  await auditLogger.log({
    userId: req.user!.id,
    action: 'APPLICATION_SUBMITTED',
    resourceType: 'APPLICATION',
    resourceId: app.id,
    details: { applicationNumber: app.applicationNumber, type: app.type, status: 'SUBMITTED' },
    success: true
  });

  await workflowEngine.startWorkflow(app.id, workflowDef.id);

  await auditLogger.log({
    userId: req.user!.id,
    action: 'WORKFLOW_INITIATED',
    resourceType: 'APPLICATION',
    resourceId: app.id,
    details: { workflowName: workflowDef.name, applicationNumber: app.applicationNumber },
    success: true
  });

  res.json({ message: 'Workflow started', workflowId: workflowDef.id });
}));

router.patch('/:id/approve', authenticateToken, requireRole('OFFICER', 'ADMIN'), catchAsync(async (req: AuthRequest, res) => {
  const app = await prisma.application.update({
    where: { id: req.params.id },
    data: { status: 'APPROVED' }
  });
  
  // Resolve any pending conflicts for this app
  await prisma.dataConflict.updateMany({
    where: { applicationId: req.params.id, status: 'DETECTED' },
    data: { status: 'RESOLVED', resolvedBy: req.user!.id, resolvedAt: new Date() }
  });

  const exec = await prisma.workflowExecution.findFirst({
    where: { applicationId: req.params.id }
  });
  
  if (exec) {
    await prisma.workflowExecution.update({
      where: { id: exec.id },
      data: { status: 'COMPLETED', completedAt: new Date() }
    });
  }

  await auditLogger.log({
    userId: req.user!.id,
    action: 'APPLICATION_APPROVED',
    resourceType: 'APPLICATION',
    resourceId: app.id,
    details: { applicationNumber: app.applicationNumber, type: app.type, officerId: req.user!.id, sanctionedAt: new Date().toISOString() },
    success: true
  });

  // Create citizen notification
  await prisma.notification.create({
    data: {
      userId: app.userId,
      title: `🎉 Application Approved: ${app.applicationNumber}`,
      message: `Your ${app.type} application has been verified across all connected departments and sanctioned by the verification officer. Direct Benefit Transfer disbursement initiated.`,
      type: 'SUCCESS',
      relatedApplicationId: app.id
    }
  }).catch(console.error);

  res.json(app);
}));

router.patch('/:id/reject', authenticateToken, requireRole('OFFICER', 'ADMIN'), catchAsync(async (req: AuthRequest, res) => {
  const app = await prisma.application.update({
    where: { id: req.params.id },
    data: { status: 'REJECTED' }
  });

  const exec = await prisma.workflowExecution.findFirst({
    where: { applicationId: req.params.id }
  });
  
  if (exec) {
    await prisma.workflowExecution.update({
      where: { id: exec.id },
      data: { status: 'FAILED', completedAt: new Date() }
    });
  }

  await auditLogger.log({
    userId: req.user!.id,
    action: 'APPLICATION_REJECTED',
    resourceType: 'APPLICATION',
    resourceId: app.id,
    details: { applicationNumber: app.applicationNumber, type: app.type, officerId: req.user!.id, rejectedAt: new Date().toISOString() },
    success: false
  });

  // Create citizen notification
  await prisma.notification.create({
    data: {
      userId: app.userId,
      title: `⚠️ Application Rejected: ${app.applicationNumber}`,
      message: `Your ${app.type} application was rejected following cross-department record inspection. Please check the dossier details or submit a grievance.`,
      type: 'ERROR',
      relatedApplicationId: app.id
    }
  }).catch(console.error);

  res.json(app);
}));

router.get('/:id/timeline', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const app = await prisma.application.findUnique({ where: { id: req.params.id } });
  if (!app) return res.status(404).json({ error: 'Application not found' });

  const exec = await prisma.workflowExecution.findFirst({
    where: { applicationId: req.params.id },
    include: { workflowDefinition: true }
  });
  
  let def = exec?.workflowDefinition;
  if (!def) {
    def = await prisma.workflowDefinition.findFirst({ where: { name: app.type } });
  }
  if (!def) {
    def = await prisma.workflowDefinition.findFirst();
  }
  if (!def) return res.json([]);

  const steps = JSON.parse(def.steps || '[]');
  const isApproved = app.status === 'APPROVED';
  const isRejected = app.status === 'REJECTED';
  const currentStepIdx = exec ? exec.currentStepIndex : 0;
  
  const formattedSteps = steps.map((s: any, idx: number) => {
    let status = 'PENDING';
    let error = undefined;
    
    if (isApproved || (exec && exec.status === 'COMPLETED')) {
      status = 'COMPLETED';
    } else if (idx < currentStepIdx) {
      status = 'COMPLETED';
    } else if (idx === currentStepIdx) {
      if (isRejected || (exec && exec.status === 'FAILED')) {
        status = 'FAILED';
        error = 'Verification flagged discrepancy or rejected';
      } else if (exec && (exec.status === 'IN_PROGRESS' || exec.status === 'ON_HOLD' || app.status === 'IN_PROGRESS' || app.status === 'ON_HOLD')) {
        status = 'IN_PROGRESS';
      }
    }
    
    return {
      id: `step-${idx}`,
      name: s.name,
      status,
      department: s.config?.department,
      error
    };
  });
  
  res.json(formattedSteps);
}));

export default router;
