import { prisma } from '../index';
import { EventBus } from './event-bus';

export class ConsentManager {
  async requestConsent(userId: string, departmentName: string, dataCategory: string, purpose: string, expiryDays: number = 30) {
    // Check if there's already a pending or granted consent record for this user and department
    const existing = await prisma.consentRecord.findFirst({
      where: { userId, departmentName, dataCategory }
    });

    if (existing) {
      if (existing.status === 'GRANTED' && (!existing.expiresAt || existing.expiresAt > new Date())) {
        return existing;
      }
      return prisma.consentRecord.update({
        where: { id: existing.id },
        data: { status: 'PENDING', purpose }
      });
    }

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + expiryDays);

    const consent = await prisma.consentRecord.create({
      data: {
        userId,
        departmentName,
        dataCategory,
        purpose,
        status: 'PENDING',
        expiresAt
      }
    });

    // Auto-create in-app notification
    await prisma.notification.create({
      data: {
        userId,
        title: `🔒 DPDP Consent Required: ${departmentName}`,
        message: `${departmentName} requests digital authorization to query ${dataCategory} for purpose: "${purpose}". Click to review and grant.`,
        type: 'WARNING'
      }
    }).catch(console.error);
    
    EventBus.getInstance().emit('CONSENT_REQUESTED', consent);
    return consent;
  }

  async grantConsent(consentId: string) {
    const consent = await prisma.consentRecord.update({
      where: { id: consentId },
      data: { status: 'GRANTED', grantedAt: new Date() }
    });

    await prisma.notification.create({
      data: {
        userId: consent.userId,
        title: `✅ DPDP Consent Granted: ${consent.departmentName}`,
        message: `Digital authorization active for ${consent.dataCategory}. Department query token valid until ${consent.expiresAt?.toLocaleDateString() || '30 days'}.`,
        type: 'SUCCESS'
      }
    }).catch(console.error);

    EventBus.getInstance().emit('CONSENT_GRANTED', consent);
    return consent;
  }

  async grantAllConsentsForUser(userId: string) {
    const pending = await prisma.consentRecord.findMany({
      where: { userId, status: 'PENDING' }
    });

    const updated = [];
    for (const c of pending) {
      const g = await prisma.consentRecord.update({
        where: { id: c.id },
        data: { status: 'GRANTED', grantedAt: new Date() }
      });
      updated.push(g);
      EventBus.getInstance().emit('CONSENT_GRANTED', g);
    }

    await prisma.notification.create({
      data: {
        userId,
        title: `✅ All DPDP Consents Granted`,
        message: `All department queries authorized. Automated interop verification pipeline resumed.`,
        type: 'SUCCESS'
      }
    }).catch(console.error);

    return updated;
  }

  async revokeConsent(consentId: string) {
    const consent = await prisma.consentRecord.update({
      where: { id: consentId },
      data: { status: 'REVOKED', revokedAt: new Date() }
    });

    await prisma.notification.create({
      data: {
        userId: consent.userId,
        title: `🛑 DPDP Consent Revoked: ${consent.departmentName}`,
        message: `Department access to ${consent.dataCategory} has been terminated. Interoperability query tokens invalidated.`,
        type: 'INFO'
      }
    }).catch(console.error);

    return consent;
  }

  async checkConsent(userId: string, departmentName: string, dataCategory: string): Promise<boolean> {
    const consent = await prisma.consentRecord.findFirst({
      where: {
        userId,
        departmentName,
        dataCategory,
        status: 'GRANTED',
        expiresAt: { gt: new Date() }
      }
    });
    return !!consent;
  }

  async getConsentsForUser(userId: string) {
    return prisma.consentRecord.findMany({ 
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });
  }
}

