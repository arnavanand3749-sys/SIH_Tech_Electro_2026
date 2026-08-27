import { prisma } from '../index';
import { EventBus } from './event-bus';

export class ExceptionHandler {
  async handleApiFailure(applicationId: string, stepName: string, deptCode: string, error: Error) {
    const exception = await prisma.exceptionQueue.create({
      data: {
        applicationId,
        workflowStepName: stepName,
        departmentCode: deptCode,
        errorType: 'API_FAILURE',
        errorMessage: error.message,
        status: 'QUEUED'
      }
    });
    EventBus.getInstance().emit('EXCEPTION_QUEUED', exception);
    return exception;
  }

  async resolveException(exceptionId: string, resolution: string) {
    const exception = await prisma.exceptionQueue.update({
      where: { id: exceptionId },
      data: { status: 'RESOLVED', resolvedAt: new Date() }
    });
    // Trigger workflow retry logic here
    EventBus.getInstance().emit('EXCEPTION_RESOLVED', exception);
    return exception;
  }

  async getQueuedExceptions() {
    return prisma.exceptionQueue.findMany({ where: { status: 'QUEUED' }, include: { application: true } });
  }
}
