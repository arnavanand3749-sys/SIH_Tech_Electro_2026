import { prisma } from '../index';
import { EventBus } from './event-bus';

export class DataQualityEngine {
  async runQualityCheck(applicationId: string, collectedData: any) {
    // Check if there are already existing conflicts for this application
    const existingConflicts = await prisma.dataConflict.findMany({
      where: { applicationId }
    });

    const unresolvedExisting = existingConflicts.filter(c => c.status === 'DETECTED');
    if (unresolvedExisting.length > 0) {
      return { confidenceScore: 60, conflicts: unresolvedExisting };
    }

    // If conflicts were already created and resolved by officer, pass the check
    if (existingConflicts.length > 0 && existingConflicts.every(c => c.status === 'RESOLVED')) {
      return { confidenceScore: 100, conflicts: [] };
    }

    let createdConflicts = [];
    const dobIdentity = collectedData?.identity?.dob;
    const dobIncome = collectedData?.income?.dob;
    const dobEducation = collectedData?.education?.dob;

    if (dobIdentity && dobIncome && dobIdentity !== dobIncome) {
      const rec = await this.createConflictRecord(applicationId, 'Date of Birth (DOB)', 'IDENTITY', dobIdentity, 'INCOME', dobIncome);
      createdConflicts.push(rec);
    }
    if (dobIdentity && dobEducation && dobIdentity !== dobEducation) {
      const rec = await this.createConflictRecord(applicationId, 'Date of Birth (DOB)', 'IDENTITY', dobIdentity, 'EDUCATION', dobEducation);
      createdConflicts.push(rec);
    }

    const confidenceScore = createdConflicts.length > 0 ? 60 : 100;
    
    if (createdConflicts.length > 0) {
      EventBus.getInstance().emit('DATA_CONFLICT_DETECTED', { applicationId, conflicts: createdConflicts });
    }

    return { confidenceScore, conflicts: createdConflicts };
  }

  private async createConflictRecord(applicationId: string, field: string, dept1: string, val1: string, dept2: string, val2: string) {
    return prisma.dataConflict.create({
      data: {
        applicationId,
        field,
        department1: dept1,
        value1: val1,
        department2: dept2,
        value2: val2,
        status: 'DETECTED'
      }
    });
  }

  async getConflictsForApplication(applicationId: string) {
    return prisma.dataConflict.findMany({ where: { applicationId } });
  }
}

