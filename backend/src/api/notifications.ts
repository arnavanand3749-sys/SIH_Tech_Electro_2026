import { Router } from 'express';
import { prisma } from '../index';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { catchAsync } from '../middleware/error-handler';

const router = Router();

router.get('/', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const notifications = await prisma.notification.findMany({
    where: { userId: req.user!.id },
    orderBy: { createdAt: 'desc' }
  });
  res.json(notifications);
}));

router.patch('/read-all', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  await prisma.notification.updateMany({
    where: { userId: req.user!.id, isRead: false },
    data: { isRead: true }
  });
  res.json({ message: 'All notifications marked as read' });
}));

router.patch('/:id/read', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const notification = await prisma.notification.update({
    where: { id: req.params.id },
    data: { isRead: true }
  });
  res.json(notification);
}));

router.post('/', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const { title, message, type, relatedApplicationId, targetUserId } = req.body;
  const userId = targetUserId || req.user!.id;

  const notification = await prisma.notification.create({
    data: {
      userId,
      title: title || 'System Alert',
      message: message || '',
      type: type || 'INFO',
      relatedApplicationId: relatedApplicationId || null,
      isRead: false
    }
  });
  res.status(201).json(notification);
}));

router.post('/broadcast', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const { title, message, type } = req.body;
  const users = await prisma.user.findMany({ select: { id: true } });

  const notifications = await Promise.all(
    users.map(u => prisma.notification.create({
      data: {
        userId: u.id,
        title: title || 'Department Advisory',
        message: message || '',
        type: type || 'INFO',
        isRead: false
      }
    }))
  );
  res.status(201).json({ count: notifications.length, message: 'Broadcast dispatched to all registered users' });
}));

export default router;
