class AgricultureService {
  private successRate = 0.94;

  configure(successRate: number) {
    this.successRate = successRate;
  }

  async getLandRecords(aadhaarId: string): Promise<any> {
    const latency = Math.floor(Math.random() * 400) + 200;
    await new Promise(resolve => setTimeout(resolve, latency));

    if (Math.random() > this.successRate) {
      throw new Error('State Land Records (Bhulekh/Bhoomi) Server Error');
    }

    return {
      khasra_number: 'KH-402/12',
      land_area_hectares: 1.85,
      land_type: 'AGRICULTURAL_IRRIGATED',
      district: 'Bangalore Rural',
      state: 'Karnataka',
      pm_kisan_registered: true,
      pm_kisan_installment_count: 14,
      soil_health_card_issued: true,
      last_crop: 'PADDY_WHEAT'
    };
  }
}

export const agricultureService = new AgricultureService();
