import { prisma } from '../index';
import { identityService } from '../mock-services/identity-service';
import { incomeService } from '../mock-services/income-service';
import { educationService } from '../mock-services/education-service';
import { bankService } from '../mock-services/bank-service';
import { EventBus } from './event-bus';

export class MonitoringService {
  async checkDepartmentHealth(deptCode: string) {
    const start = Date.now();
    let isHealthy = false;
    let latency = 0;
    
    try {
      if (deptCode === 'IDENTITY') await identityService.verifyCitizen('test');
      if (deptCode === 'INCOME') await incomeService.getIncomeDetails('test');
      if (deptCode === 'EDUCATION') await educationService.getEducationRecords('test');
      if (deptCode === 'BANK') await bankService.verifyBankAccount('test');
      isHealthy = true;
    } catch (e) {
      isHealthy = false;
    }
    
    latency = Date.now() - start;
    
    await prisma.departmentSystem.upsert({
      where: { code: deptCode },
      update: {
        status: isHealthy ? 'HEALTHY' : 'DOWN',
        lastHealthCheck: new Date(),
        avgLatency: latency
      },
      create: {
        name: deptCode,
        code: deptCode,
        baseUrl: `http://mock-${deptCode.toLowerCase()}.gov.in`,
        status: isHealthy ? 'HEALTHY' : 'DOWN',
        avgLatency: latency
      }
    });

    EventBus.getInstance().emit('SYSTEM_HEALTH_CHANGED', { code: deptCode, status: isHealthy ? 'HEALTHY' : 'DOWN' });
    return { isHealthy, latency };
  }

  async runHealthChecks() {
    const depts = ['IDENTITY', 'INCOME', 'EDUCATION', 'BANK'];
    for (const dept of depts) {
      await this.checkDepartmentHealth(dept);
    }
  }

  async getSystemOverview() {
    const [totalApps, pendingExceptions, activeWorkflows] = await Promise.all([
      prisma.application.count(),
      prisma.exceptionQueue.count({ where: { status: 'QUEUED' } }),
      prisma.workflowExecution.count({ where: { status: 'IN_PROGRESS' } })
    ]);
    return { totalApps, pendingExceptions, activeWorkflows };
  }
}
