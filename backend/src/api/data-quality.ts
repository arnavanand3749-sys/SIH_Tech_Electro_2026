import { Router } from 'express';
import { prisma } from '../index';
import { authenticateToken, requireRole } from '../middleware/auth';
import { catchAsync } from '../middleware/error-handler';

const router = Router();

router.get('/conflicts', authenticateToken, requireRole('ADMIN', 'OFFICER'), catchAsync(async (req, res) => {
  const conflicts = await prisma.dataConflict.findMany({ include: { application: true } });
  res.json(conflicts);
}));

router.patch('/conflicts/:id/resolve', authenticateToken, requireRole('ADMIN', 'OFFICER'), catchAsync(async (req: any, res) => {
  const conflict = await prisma.dataConflict.update({
    where: { id: req.params.id },
    data: { status: 'RESOLVED', resolvedBy: req.user.id, resolvedAt: new Date() }
  });

  // Check if all conflicts for this app are resolved
  const unresolvedCount = await prisma.dataConflict.count({
    where: { applicationId: conflict.applicationId, status: 'DETECTED' }
  });

  if (unresolvedCount === 0) {
    const app = await prisma.application.findUnique({
      where: { id: conflict.applicationId },
      include: { workflowExecutions: true }
    });

    if (app && app.status === 'ON_HOLD') {
      const activeExec = app.workflowExecutions.find(e => e.status === 'ON_HOLD');
      if (activeExec) {
        console.log(`[Quality Audit] Conflicts resolved. Resuming workflow ${activeExec.id} for app ${app.id}`);
        
        await prisma.workflowExecution.update({
          where: { id: activeExec.id },
          data: { status: 'IN_PROGRESS' }
        });

        await prisma.application.update({
          where: { id: app.id },
          data: { status: 'IN_PROGRESS' }
        });

        const { WorkflowEngine } = require('../core/workflow-engine');
        const engine = new WorkflowEngine();
        setImmediate(() => engine.executeStep(activeExec.id, activeExec.currentStepIndex));
      }
    }
  }

  res.json(conflict);
}));

router.get('/conflicts/application/:id', authenticateToken, catchAsync(async (req, res) => {
  const conflicts = await prisma.dataConflict.findMany({ where: { applicationId: req.params.id } });
  res.json(conflicts);
}));

export default router;
