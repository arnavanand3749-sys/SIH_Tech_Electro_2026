class IncomeService {
  private successRate = 0.90;

  configure(successRate: number) {
    this.successRate = successRate;
  }

  async getIncomeDetails(aadhaarId: string): Promise<any> {
    const latency = Math.floor(Math.random() * 500) + 300;
    await new Promise(resolve => setTimeout(resolve, latency));

    if (Math.random() > this.successRate) {
      throw new Error('Income tax service timeout');
    }

    return {
      annual_income: 450000,
      employment_type: 'PRIVATE',
      tax_filing_status: 'FILED',
      employer_name: 'Tech Solutions Private Ltd',
      income_source: 'SALARY',
      assessment_year: '2023-2024',
      applicant_dob: '15/08/1995' // Different date format
    };
  }
}

export const incomeService = new IncomeService();
