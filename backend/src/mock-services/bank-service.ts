class BankService {
  // Intentional high failure rate for demo
  private successRate = 0.60;

  configure(successRate: number) {
    this.successRate = successRate;
  }

  async verifyBankAccount(aadhaarId: string): Promise<any> {
    const latency = Math.floor(Math.random() * 3000) + 2000;
    await new Promise(resolve => setTimeout(resolve, latency));

    if (Math.random() > this.successRate) {
      throw new Error('Core banking system timeout - NPCI bridge unresponsive');
    }

    return {
      accountHolderName: 'Raj Kumar',
      accountNumber: 'XXXXXXXX8945',
      ifscCode: 'SBIN0001234',
      bankName: 'State Bank of India',
      accountStatus: 'ACTIVE',
      branch: 'MG Road Branch'
    };
  }
}

export const bankService = new BankService();
