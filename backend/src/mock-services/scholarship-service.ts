class ScholarshipService {
  private successRate = 0.98;

  configure(successRate: number) {
    this.successRate = successRate;
  }

  async checkEligibility(data: any): Promise<any> {
    const latency = Math.floor(Math.random() * 200) + 100;
    await new Promise(resolve => setTimeout(resolve, latency));

    if (Math.random() > this.successRate) {
      throw new Error('Scholarship rules engine error');
    }

    const isEligible = 
      data.income?.annualIncome < 800000 && 
      data.education?.percentage > 60 && 
      data.bank?.accountStatus === 'ACTIVE';

    return {
      isEligible,
      reasons: isEligible ? [] : ['Does not meet basic criteria'],
      scholarshipAmount: isEligible ? 50000 : 0
    };
  }
}

export const scholarshipService = new ScholarshipService();
