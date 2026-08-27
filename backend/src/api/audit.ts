import { Router } from 'express';
import { prisma } from '../index';
import { authenticateToken, requireRole } from '../middleware/auth';
import { catchAsync } from '../middleware/error-handler';
import { AuditLogger } from '../core/audit-logger';

const router = Router();
const logger = AuditLogger.getInstance();

router.get('/logs', authenticateToken, requireRole('ADMIN', 'OFFICER'), catchAsync(async (req, res) => {
  const { userId, action, department } = req.query;
  const filters: any = {};
  if (userId) filters.userId = userId;
  if (action) filters.action = action;
  if (department) filters.departmentName = department;
  
  const logs = await logger.searchLogs(filters);
  res.json(logs);
}));

router.get('/logs/application/:id', authenticateToken, catchAsync(async (req, res) => {
  const logs = await prisma.auditLog.findMany({
    where: { resourceId: req.params.id, resourceType: 'APPLICATION' },
    orderBy: { timestamp: 'desc' }
  });
  res.json(logs);
}));

export default router;
