import { Router } from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { catchAsync } from '../middleware/error-handler';
import { ConsentManager } from '../core/consent-manager';

const router = Router();
const consentManager = new ConsentManager();

router.get('/', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const consents = await consentManager.getConsentsForUser(req.user!.id);
  res.json(consents);
}));

router.post('/', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const { departmentName, dataCategory, purpose } = req.body;
  const consent = await consentManager.requestConsent(req.user!.id, departmentName, dataCategory, purpose);
  res.json(consent);
}));

router.patch('/grant-all', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const consents = await consentManager.grantAllConsentsForUser(req.user!.id);
  res.json({ message: 'All consents granted', consents });
}));

router.patch('/:id/grant', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const consent = await consentManager.grantConsent(req.params.id);
  res.json(consent);
}));

router.patch('/:id/revoke', authenticateToken, catchAsync(async (req: AuthRequest, res) => {
  const consent = await consentManager.revokeConsent(req.params.id);
  res.json(consent);
}));

export default router;

