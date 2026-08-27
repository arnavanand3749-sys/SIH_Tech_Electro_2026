class IdentityService {
  private successRate = 0.95;

  configure(successRate: number) {
    this.successRate = successRate;
  }

  async verifyCitizen(aadhaarId: string): Promise<any> {
    const latency = Math.floor(Math.random() * 300) + 200;
    await new Promise(resolve => setTimeout(resolve, latency));

    if (Math.random() > this.successRate) {
      throw new Error('Identity verification service temporarily unavailable');
    }

    return {
      fullName: 'Raj Kumar',
      dob: '1995-08-15',
      gender: 'M',
      address: '123 MG Road, Bangalore, 560001',
      fatherName: 'Suresh Kumar',
      verificationStatus: 'VERIFIED'
    };
  }
}

export const identityService = new IdentityService();
