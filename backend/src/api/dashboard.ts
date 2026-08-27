import { Router } from 'express';
import { prisma } from '../index';
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth';
import { catchAsync } from '../middleware/error-handler';

const router = Router();

router.get('/citizen', authenticateToken, requireRole('CITIZEN'), catchAsync(async (req: AuthRequest, res) => {
  const [appsCount, consentsCount, unreadNotifications] = await Promise.all([
    prisma.application.count({ where: { userId: req.user!.id } }),
    prisma.consentRecord.count({ where: { userId: req.user!.id } }),
    prisma.notification.count({ where: { userId: req.user!.id, isRead: false } })
  ]);
  res.json({ appsCount, consentsCount, unreadNotifications });
}));

router.get('/officer', authenticateToken, requireRole('OFFICER', 'ADMIN'), catchAsync(async (req, res) => {
  const [pendingApprovals, conflicts, exceptions] = await Promise.all([
    prisma.application.count({ where: { status: { in: ['SUBMITTED', 'IN_PROGRESS', 'ON_HOLD'] } } }),
    prisma.dataConflict.count({ where: { status: 'DETECTED' } }),
    prisma.exceptionQueue.count({ where: { status: 'QUEUED' } })
  ]);
  res.json({ pendingApprovals, conflicts, exceptions });
}));

router.get('/admin', authenticateToken, requireRole('ADMIN'), catchAsync(async (req, res) => {
  const [systemHealth, activeWorkflows, apiErrors] = await Promise.all([
    prisma.departmentSystem.findMany(),
    prisma.workflowExecution.count({ where: { status: 'IN_PROGRESS' } }),
    prisma.apiCallLog.count({ where: { statusCode: { gte: 500 } } })
  ]);
  res.json({ systemHealth, activeWorkflows, apiErrors });
}));

export default router;
