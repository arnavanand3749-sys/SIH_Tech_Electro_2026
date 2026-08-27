import { Router } from 'express';
import { prisma } from '../index';
import { authenticateToken, requireRole } from '../middleware/auth';
import { catchAsync } from '../middleware/error-handler';
import { WorkflowGenerator } from '../ai/workflow-generator';
import { WorkflowEngine } from '../core/workflow-engine';

const router = Router();
const workflowGenerator = new WorkflowGenerator();
const workflowEngine = new WorkflowEngine();

router.get('/', authenticateToken, requireRole('ADMIN'), catchAsync(async (req, res) => {
  const workflows = await prisma.workflowDefinition.findMany();
  res.json(workflows);
}));

router.post('/', authenticateToken, requireRole('ADMIN'), catchAsync(async (req, res) => {
  const { name, description, steps } = req.body;
  const workflow = await prisma.workflowDefinition.create({
    data: { name, description, steps: JSON.stringify(steps) }
  });
  res.json(workflow);
}));

router.post('/generate', authenticateToken, requireRole('ADMIN'), catchAsync(async (req, res) => {
  const { description } = req.body;
  const generated = await workflowGenerator.generateWorkflow(description);
  res.json(generated);
}));

router.get('/:id/status', authenticateToken, catchAsync(async (req, res) => {
  const status = await workflowEngine.getWorkflowStatus(req.params.id);
  res.json(status);
}));

router.post('/:id/retry-step', authenticateToken, requireRole('ADMIN', 'OFFICER'), catchAsync(async (req, res) => {
  // Simple retry by resetting status and calling executeStep
  await prisma.workflowExecution.update({
    where: { id: req.params.id },
    data: { status: 'IN_PROGRESS' }
  });
  const exec = await prisma.workflowExecution.findUnique({ where: { id: req.params.id } });
  if (exec) {
    workflowEngine.executeStep(exec.id, exec.currentStepIndex);
  }
  res.json({ message: 'Retrying step' });
}));

export default router;
