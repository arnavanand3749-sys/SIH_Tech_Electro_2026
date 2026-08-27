import { prisma } from '../index';
import { EventBus } from './event-bus';
import { ExceptionHandler } from './exception-handler';
import { identityService } from '../mock-services/identity-service';
import { incomeService } from '../mock-services/income-service';
import { educationService } from '../mock-services/education-service';
import { bankService } from '../mock-services/bank-service';
import { scholarshipService } from '../mock-services/scholarship-service';
import { healthService } from '../mock-services/health-service';
import { agricultureService } from '../mock-services/agriculture-service';
import { housingService } from '../mock-services/housing-service';
import { SchemaMapper } from './schema-mapper';
import { DataQualityEngine } from './data-quality';
import { ConsentManager } from './consent-manager';

export class WorkflowEngine {
  private exceptionHandler = new ExceptionHandler();
  private dataQualityEngine = new DataQualityEngine();

  public static initializeListeners() {
    EventBus.getInstance().on('CONSENT_GRANTED', async (consent: any) => {
      console.log(`[Consent Event] Consent GRANTED for user ${consent.userId} to ${consent.departmentName}`);
      
      const onHoldApps = await prisma.application.findMany({
        where: { userId: consent.userId, status: 'ON_HOLD' },
        include: { workflowExecutions: true }
      });
      
      for (const app of onHoldApps) {
        const activeExec = app.workflowExecutions.find(e => e.status === 'ON_HOLD');
        if (activeExec) {
          console.log(`[Workflow] Resuming execution ${activeExec.id} for app ${app.id}`);
          
          await prisma.workflowExecution.update({
            where: { id: activeExec.id },
            data: { status: 'IN_PROGRESS' }
          });
          
          await prisma.application.update({
            where: { id: app.id },
            data: { status: 'IN_PROGRESS' }
          });
          
          const engine = new WorkflowEngine();
          setTimeout(() => engine.executeStep(activeExec.id, activeExec.currentStepIndex), 400);
        }
      }
    });
  }

  async startWorkflow(applicationId: string, workflowDefId: string) {
    const execution = await prisma.workflowExecution.create({
      data: {
        applicationId,
        workflowDefinitionId: workflowDefId,
        status: 'IN_PROGRESS',
        stepResults: JSON.stringify({})
      }
    });
    
    await prisma.application.update({
      where: { id: applicationId },
      data: { status: 'IN_PROGRESS', currentStep: 0 }
    });

    setTimeout(() => this.executeStep(execution.id, 0), 300);
    return execution;
  }

  async executeStep(executionId: string, stepIndex: number) {
    const execution = await prisma.workflowExecution.findUnique({ 
      where: { id: executionId },
      include: { workflowDefinition: true, application: { include: { user: true } } }
    });

    if (!execution || execution.status !== 'IN_PROGRESS') return;

    const steps = JSON.parse(execution.workflowDefinition.steps);
    if (stepIndex >= steps.length) {
      return this.completeWorkflow(executionId);
    }

    const step = steps[stepIndex];
    let stepResults = JSON.parse(execution.stepResults || '{}');

    try {
      let result = null;
      const aadhaarId = execution.application.user.aadhaarId || 'AADHAAR-1234';

      if (step.type === 'API_CALL') {
        const dept = step.config.department;
        const consentManager = new ConsentManager();
        const hasConsent = await consentManager.checkConsent(execution.application.userId, dept, 'PERSONAL_DATA');

        if (!hasConsent) {
          await consentManager.requestConsent(
            execution.application.userId,
            dept,
            'PERSONAL_DATA',
            `Verify citizen credentials from ${dept} department for ${execution.application.type} application.`
          );

          await prisma.workflowExecution.update({
            where: { id: executionId },
            data: { status: 'ON_HOLD', currentStepIndex: stepIndex }
          });
          await prisma.application.update({
            where: { id: execution.applicationId },
            data: { status: 'ON_HOLD', currentStep: stepIndex }
          });

          console.log(`[Workflow Engine] Paused at step ${step.name} - awaiting consent for ${dept}`);
          EventBus.getInstance().emit('STEP_PAUSED_FOR_CONSENT', { executionId, stepIndex, department: dept });
          return;
        }

        // Call the respective department mock service
        if (dept === 'IDENTITY') {
          const raw = await identityService.verifyCitizen(aadhaarId);
          result = SchemaMapper.transformIdentityData(raw);
        } else if (dept === 'INCOME') {
          const raw = await incomeService.getIncomeDetails(aadhaarId);
          result = SchemaMapper.transformIncomeData(raw);
        } else if (dept === 'EDUCATION') {
          const raw = await educationService.getEducationRecords(aadhaarId);
          result = SchemaMapper.transformEducationData(raw);
        } else if (dept === 'BANK') {
          const raw = await bankService.verifyBankAccount(aadhaarId);
          result = SchemaMapper.transformBankData(raw);
        } else if (dept === 'HEALTH') {
          const raw = await healthService.getHealthRecords(aadhaarId);
          result = SchemaMapper.transformHealthData(raw);
        } else if (dept === 'AGRICULTURE') {
          const raw = await agricultureService.getLandRecords(aadhaarId);
          result = SchemaMapper.transformAgricultureData(raw);
        } else if (dept === 'HOUSING') {
          const raw = await housingService.getHousingDetails(aadhaarId);
          result = SchemaMapper.transformHousingData(raw);
        }
      } else if (step.type === 'DATA_QUALITY') {
        const check = await this.dataQualityEngine.runQualityCheck(execution.applicationId, stepResults);
        result = check;
        if (check.conflicts && check.conflicts.length > 0) {
          await prisma.workflowExecution.update({
            where: { id: executionId },
            data: { status: 'ON_HOLD', currentStepIndex: stepIndex }
          });
          await prisma.application.update({
            where: { id: execution.applicationId },
            data: { status: 'ON_HOLD', currentStep: stepIndex }
          });
          console.log(`[Workflow Engine] Paused at step ${step.name} due to data quality conflicts.`);
          return;
        }
      } else if (step.type === 'ELIGIBILITY_CHECK') {
        // Scheme-specific eligibility logic
        const appType = execution.application.type;
        let isEligible = true;
        let reasons: string[] = [];

        if (appType === 'SCHOLARSHIP') {
          const check = await scholarshipService.checkEligibility(stepResults);
          isEligible = check.isEligible;
          reasons = check.reasons;
        } else if (appType === 'AYUSHMAN_BHARAT') {
          isEligible = stepResults['Health & ABHA Verification']?.pmjayEligible !== false;
          if (!isEligible) reasons.push('Not eligible under SECC / PMJAY socio-economic criteria');
        } else if (appType === 'PM_KISAN') {
          const land = stepResults['Land Record & RoR Verification']?.landAreaHectares;
          isEligible = land > 0 && land <= 2.0; // Small & marginal farmer limit
          if (!isEligible) reasons.push('Land area exceeds PM-KISAN small farmer threshold');
        } else if (appType === 'PMAY_HOUSING') {
          const pucca = stepResults['Housing & Land Survey Verification']?.puccaHouseOwned;
          isEligible = pucca === false;
          if (!isEligible) reasons.push('Applicant already owns a pucca concrete house');
        }

        result = { isEligible, reasons, evaluatedAt: new Date() };

        if (!isEligible) {
          await prisma.application.update({
            where: { id: execution.applicationId },
            data: { status: 'REJECTED' }
          });
          return this.failWorkflow(executionId, reasons.join(', '));
        }
      }

      stepResults[step.name] = result;
      
      await prisma.workflowExecution.update({
        where: { id: executionId },
        data: { stepResults: JSON.stringify(stepResults), currentStepIndex: stepIndex + 1 }
      });

      await prisma.application.update({
        where: { id: execution.applicationId },
        data: { currentStep: stepIndex + 1 }
      });

      EventBus.getInstance().emit('STEP_COMPLETED', { executionId, stepIndex });
      
      setTimeout(() => this.executeStep(executionId, stepIndex + 1), 600);

    } catch (error: any) {
      console.error(`Step ${step.name} failed:`, error);
      await this.exceptionHandler.handleApiFailure(
        execution.applicationId, 
        step.name, 
        step.config?.department || 'SYSTEM', 
        error
      );
      
      await prisma.workflowExecution.update({
        where: { id: executionId },
        data: { status: 'FAILED' }
      });
      await prisma.application.update({
        where: { id: execution.applicationId },
        data: { status: 'ON_HOLD' }
      });
    }
  }

  async completeWorkflow(executionId: string) {
    const execution = await prisma.workflowExecution.findUnique({
      where: { id: executionId },
      include: { workflowDefinition: true }
    });

    if (!execution) return;

    const steps = JSON.parse(execution.workflowDefinition?.steps || '[]');

    // Automated verification checks completed — keep in SUBMITTED queue awaiting Officer 1-click review & sanction
    await prisma.workflowExecution.update({
      where: { id: executionId },
      data: { status: 'AWAITING_APPROVAL', currentStepIndex: steps.length }
    });
    
    await prisma.application.update({
      where: { id: execution.applicationId },
      data: { status: 'SUBMITTED', currentStep: steps.length }
    });

    // Create citizen notification that checks are verified and pending officer sanction
    const app = await prisma.application.findUnique({ where: { id: execution.applicationId } });
    if (app) {
      await prisma.notification.create({
        data: {
          userId: app.userId,
          title: `📋 Interop Verification Completed: ${app.applicationNumber}`,
          message: `All automated checks for your ${app.type} application have passed across connected registries. The dossier is now in the Officer Pending Verification Queue for final sanction.`,
          type: 'INFO',
          relatedApplicationId: app.id
        }
      }).catch(console.error);
    }

    EventBus.getInstance().emit('WORKFLOW_AWAITING_APPROVAL', execution);
  }

  async failWorkflow(executionId: string, reason: string) {
    await prisma.workflowExecution.update({
      where: { id: executionId },
      data: { status: 'FAILED' }
    });
  }

  async getWorkflowStatus(executionId: string) {
    return prisma.workflowExecution.findUnique({ where: { id: executionId } });
  }
}
