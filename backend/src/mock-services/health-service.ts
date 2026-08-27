class HealthService {
  private successRate = 0.96;

  configure(successRate: number) {
    this.successRate = successRate;
  }

  async getHealthRecords(aadhaarId: string): Promise<any> {
    const latency = Math.floor(Math.random() * 300) + 150;
    await new Promise(resolve => setTimeout(resolve, latency));

    if (Math.random() > this.successRate) {
      throw new Error('ABHA / National Health Authority Gateway Timeout');
    }

    return {
      abha_id: '91-8472-9102-1923',
      beneficiary_name: 'Raj Kumar',
      pmjay_eligible: true,
      existing_coverage: 'NONE',
      family_id: 'FAM-KA-2024-9981',
      disability_status: 'NONE',
      hospital_records_synced: 3,
      health_risk_index: 'LOW',
      last_health_checkup: '2024-01-15'
    };
  }
}

export const healthService = new HealthService();
