import bcrypt from 'bcryptjs';

export async function seedDb(prisma: any) {
  // Clear tables in reverse dependency order
  await prisma.auditLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.dataConflict.deleteMany();
  await prisma.exceptionQueue.deleteMany();
  await prisma.apiCallLog.deleteMany();
  await prisma.workflowExecution.deleteMany();
  await prisma.application.deleteMany();
  await prisma.workflowDefinition.deleteMany();
  await prisma.consentRecord.deleteMany();
  await prisma.masterIdentity.deleteMany();
  await prisma.user.deleteMany();
  await prisma.departmentSystem.deleteMany();
  await prisma.dataMapping.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 10);

  // Create Users
  const citizen = await prisma.user.create({
    data: {
      email: 'raj.kumar@email.com',
      password: passwordHash,
      fullName: 'Raj Kumar',
      role: 'CITIZEN',
      aadhaarId: 'AADHAAR-1234',
      phone: '+91 98765 43210'
    }
  });

  const officer = await prisma.user.create({
    data: {
      email: 'officer@gov.in',
      password: passwordHash,
      fullName: 'Verification Officer',
      role: 'OFFICER'
    }
  });

  const admin = await prisma.user.create({
    data: {
      email: 'admin@gov.in',
      password: passwordHash,
      fullName: 'System Admin',
      role: 'ADMIN'
    }
  });

  // 1. Scholarship Scheme Workflow
  const scholarshipSteps = [
    { name: 'Identity Verification', type: 'API_CALL', config: { department: 'IDENTITY' } },
    { name: 'Income Verification', type: 'API_CALL', config: { department: 'INCOME' } },
    { name: 'Education Verification', type: 'API_CALL', config: { department: 'EDUCATION' } },
    { name: 'Bank Verification', type: 'API_CALL', config: { department: 'BANK' } },
    { name: 'Data Quality Check', type: 'DATA_QUALITY', config: {} },
    { name: 'Eligibility Check', type: 'ELIGIBILITY_CHECK', config: {} }
  ];

  await prisma.workflowDefinition.create({
    data: {
      name: 'SCHOLARSHIP',
      description: 'National Merit Scholarship automated interop pipeline',
      steps: JSON.stringify(scholarshipSteps)
    }
  });

  // 2. Ayushman Bharat (PMJAY) Healthcare Scheme Workflow
  const pmjaySteps = [
    { name: 'Identity Verification', type: 'API_CALL', config: { department: 'IDENTITY' } },
    { name: 'Income Means Verification', type: 'API_CALL', config: { department: 'INCOME' } },
    { name: 'Health & ABHA Verification', type: 'API_CALL', config: { department: 'HEALTH' } },
    { name: 'Data Quality Check', type: 'DATA_QUALITY', config: {} },
    { name: 'Health Insurance Grant', type: 'ELIGIBILITY_CHECK', config: {} }
  ];

  await prisma.workflowDefinition.create({
    data: {
      name: 'AYUSHMAN_BHARAT',
      description: 'Ayushman Bharat PMJAY cashless health card verification pipeline',
      steps: JSON.stringify(pmjaySteps)
    }
  });

  // 3. PM-KISAN Farmer Support Scheme Workflow
  const pmKisanSteps = [
    { name: 'Identity Verification', type: 'API_CALL', config: { department: 'IDENTITY' } },
    { name: 'Land Record & RoR Verification', type: 'API_CALL', config: { department: 'AGRICULTURE' } },
    { name: 'Bank Direct Benefit Transfer (DBT)', type: 'API_CALL', config: { department: 'BANK' } },
    { name: 'Data Quality Check', type: 'DATA_QUALITY', config: {} },
    { name: 'Farmer Direct Payout Grant', type: 'ELIGIBILITY_CHECK', config: {} }
  ];

  await prisma.workflowDefinition.create({
    data: {
      name: 'PM_KISAN',
      description: 'PM-KISAN DBT direct income support for agrarian landholders',
      steps: JSON.stringify(pmKisanSteps)
    }
  });

  // 4. PM Awas Yojana (PMAY) Housing Subsidy Workflow
  const pmaySteps = [
    { name: 'Identity Verification', type: 'API_CALL', config: { department: 'IDENTITY' } },
    { name: 'Income & Tax Tier Verification', type: 'API_CALL', config: { department: 'INCOME' } },
    { name: 'Housing & Land Survey Verification', type: 'API_CALL', config: { department: 'HOUSING' } },
    { name: 'Bank Account & Escrow Setup', type: 'API_CALL', config: { department: 'BANK' } },
    { name: 'Data Quality Check', type: 'DATA_QUALITY', config: {} },
    { name: 'Credit-Linked Subsidy Sanction', type: 'ELIGIBILITY_CHECK', config: {} }
  ];

  await prisma.workflowDefinition.create({
    data: {
      name: 'PMAY_HOUSING',
      description: 'Pradhan Mantri Awas Yojana affordable housing subsidy workflow',
      steps: JSON.stringify(pmaySteps)
    }
  });

  // Create Department Systems
  const depts = [
    { name: 'UIDAI Identity System', code: 'IDENTITY', baseUrl: 'http://mock-identity', avgLatency: 240, successRate: 0.98 },
    { name: 'Income Tax Registry', code: 'INCOME', baseUrl: 'http://mock-income', avgLatency: 350, successRate: 0.95 },
    { name: 'NAD University Portal', code: 'EDUCATION', baseUrl: 'http://mock-education', avgLatency: 410, successRate: 0.96 },
    { name: 'NPCI Core Bank Bridge', code: 'BANK', baseUrl: 'http://mock-bank', avgLatency: 820, successRate: 0.75 },
    { name: 'NHA Health (ABHA/PMJAY)', code: 'HEALTH', baseUrl: 'http://mock-health', avgLatency: 280, successRate: 0.96 },
    { name: 'Bhulekh Land Records', code: 'AGRICULTURE', baseUrl: 'http://mock-agri', avgLatency: 320, successRate: 0.94 },
    { name: 'PMAY Urban/Rural Housing', code: 'HOUSING', baseUrl: 'http://mock-housing', avgLatency: 360, successRate: 0.95 }
  ];

  for (const dept of depts) {
    await prisma.departmentSystem.create({
      data: { ...dept, status: 'HEALTHY' }
    });
  }

  // Create Data Mappings
  await prisma.dataMapping.create({
    data: { sourceDepartment: 'INCOME', sourceField: 'annual_income', targetField: 'annualIncome', isApproved: true }
  });
  await prisma.dataMapping.create({
    data: { sourceDepartment: 'EDUCATION', sourceField: 'student_name', targetField: 'fullName', isApproved: true }
  });
  await prisma.dataMapping.create({
    data: { sourceDepartment: 'HEALTH', sourceField: 'abha_id', targetField: 'abhaId', isApproved: true }
  });
  await prisma.dataMapping.create({
    data: { sourceDepartment: 'AGRICULTURE', sourceField: 'khasra_number', targetField: 'khasraNumber', isApproved: true }
  });
  await prisma.dataMapping.create({
    data: { sourceDepartment: 'HOUSING', sourceField: 'pmay_id', targetField: 'pmayId', isApproved: true }
  });

  return { citizen, officer, admin };
}
