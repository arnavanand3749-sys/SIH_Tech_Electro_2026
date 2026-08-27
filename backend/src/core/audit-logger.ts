import { prisma } from '../index';
import { EventBus } from './event-bus';

export class AuditLogger {
  private static instance: AuditLogger;

  private constructor() {}

  public static getInstance(): AuditLogger {
    if (!AuditLogger.instance) {
      AuditLogger.instance = new AuditLogger();
    }
    return AuditLogger.instance;
  }

  async log(data: {
    userId?: string;
    action: string;
    resourceType: string;
    resourceId?: string;
    departmentName?: string;
    details?: any;
    success?: boolean;
    ipAddress?: string;
  }) {
    try {
      await prisma.auditLog.create({
        data: {
          userId: data.userId,
          action: data.action,
          resourceType: data.resourceType,
          resourceId: data.resourceId,
          departmentName: data.departmentName,
          details: data.details ? JSON.stringify(data.details) : undefined,
          success: data.success !== false,
          ipAddress: data.ipAddress || '127.0.0.1'
        }
      });
      EventBus.getInstance().emit('AUDIT_LOG_CREATED', data);
    } catch (error) {
      console.error('Failed to write audit log', error);
    }
  }

  async searchLogs(filters: any) {
    return prisma.auditLog.findMany({
      where: filters,
      orderBy: { timestamp: 'desc' },
      take: 100
    });
  }
}
