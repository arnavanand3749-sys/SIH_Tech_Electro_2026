import { Router } from 'express';
import { prisma } from '../index';
import { authenticateToken, requireRole } from '../middleware/auth';
import { catchAsync } from '../middleware/error-handler';
import { SchemaCopilot } from '../ai/schema-copilot';

const router = Router();
const schemaCopilot = new SchemaCopilot();

router.get('/mappings', authenticateToken, requireRole('ADMIN'), catchAsync(async (req, res) => {
  const mappings = await prisma.dataMapping.findMany();
  res.json(mappings);
}));

router.post('/analyze', authenticateToken, requireRole('ADMIN'), catchAsync(async (req, res) => {
  const { sampleData } = req.body;
  const analysis = await schemaCopilot.analyzeDepartmentSchema(sampleData);
  res.json(analysis);
}));

router.post('/suggest', authenticateToken, requireRole('ADMIN'), catchAsync(async (req, res) => {
  const { sourceFields, targetSchema } = req.body;
  const suggestions = await schemaCopilot.suggestMappings(sourceFields, targetSchema);
  res.json(suggestions);
}));

router.patch('/mappings/:id/approve', authenticateToken, requireRole('ADMIN'), catchAsync(async (req, res) => {
  const mapping = await prisma.dataMapping.update({
    where: { id: req.params.id },
    data: { isApproved: true }
  });
  res.json(mapping);
}));

router.post('/mappings', authenticateToken, requireRole('ADMIN'), catchAsync(async (req, res) => {
  const { sourceDepartment, sourceField, targetField, confidence } = req.body;
  const mapping = await prisma.dataMapping.create({
    data: {
      sourceDepartment: sourceDepartment || 'INTEGRATION',
      sourceField,
      targetField,
      confidence: parseFloat(confidence) || 1.0,
      isAiSuggested: true,
      isApproved: true
    }
  });
  res.json(mapping);
}));

export default router;
