import { Router } from 'express';
import { prisma } from '../index';
import { authenticateToken, requireRole } from '../middleware/auth';
import { catchAsync } from '../middleware/error-handler';
import { MonitoringService } from '../core/monitoring';

const router = Router();
const monitoringService = new MonitoringService();

router.get('/overview', authenticateToken, requireRole('ADMIN', 'OFFICER'), catchAsync(async (req, res) => {
  const overview = await monitoringService.getSystemOverview();
  res.json(overview);
}));

router.get('/departments', authenticateToken, requireRole('ADMIN', 'OFFICER'), catchAsync(async (req, res) => {
  const departments = await prisma.departmentSystem.findMany();
  res.json(departments);
}));

router.get('/api-calls', authenticateToken, requireRole('ADMIN'), catchAsync(async (req, res) => {
  const calls = await prisma.apiCallLog.findMany({ take: 50, orderBy: { timestamp: 'desc' } });
  res.json(calls);
}));

router.post('/health-check', authenticateToken, requireRole('ADMIN'), catchAsync(async (req, res) => {
  await monitoringService.runHealthChecks();
  res.json({ message: 'Health checks completed' });
}));

router.get('/exceptions', authenticateToken, requireRole('ADMIN', 'OFFICER'), catchAsync(async (req, res) => {
  const exceptions = await prisma.exceptionQueue.findMany({ include: { application: true } });
  res.json(exceptions);
}));

router.patch('/exceptions/:id/resolve', authenticateToken, requireRole('ADMIN', 'OFFICER'), catchAsync(async (req, res) => {
  const exception = await prisma.exceptionQueue.update({
    where: { id: req.params.id },
    data: { status: 'RESOLVED', resolvedAt: new Date() }
  });
  res.json(exception);
}));

export default router;
