import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { PrismaClient } from '@prisma/client';
import { errorHandler } from './middleware/error-handler';
import { MonitoringService } from './core/monitoring';
import { EventBus } from './core/event-bus';

// Routes imports
import authRoutes from './api/auth';
import applicationRoutes from './api/applications';
import consentRoutes from './api/consent';
import workflowRoutes from './api/workflow';
import monitoringRoutes from './api/monitoring';
import auditRoutes from './api/audit';
import dataQualityRoutes from './api/data-quality';
import schemaRoutes from './api/schema';
import notificationRoutes from './api/notifications';
import dashboardRoutes from './api/dashboard';
import demoRoutes from './api/demo';

const app = express();
const port = process.env.PORT || 3001;

// Global Prisma instance
export const prisma = new PrismaClient();

// Middleware
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/consent', consentRoutes);
app.use('/api/workflows', workflowRoutes);
app.use('/api/monitoring', monitoringRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/data-quality', dataQualityRoutes);
app.use('/api/schema', schemaRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/demo', demoRoutes);

// Error Handler
app.use(errorHandler);

// Initialize system
const initialize = async () => {
  try {
    const { WorkflowEngine } = require('./core/workflow-engine');
    WorkflowEngine.initializeListeners();
    
    const monitoringService = new MonitoringService();
    // Run initial health checks
    await monitoringService.runHealthChecks();
    
    // Setup basic event listeners
    EventBus.getInstance().on('SYSTEM_HEALTH_CHANGED', (data) => {
      console.log(`[Health] System ${data.code} status changed to ${data.status}`);
    });

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to initialize server:', error);
  }
};

initialize();
