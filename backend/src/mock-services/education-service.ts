class EducationService {
  private successRate = 0.92;

  configure(successRate: number) {
    this.successRate = successRate;
  }

  async getEducationRecords(aadhaarId: string): Promise<any> {
    const latency = Math.floor(Math.random() * 400) + 200;
    await new Promise(resolve => setTimeout(resolve, latency));

    if (Math.random() > this.successRate) {
      throw new Error('University portal database connection failed');
    }

    return {
      student_name: 'Raj Kumar',
      qualification: 'B.Tech Computer Science',
      university_name: 'Visvesvaraya Technological University',
      year_of_passing: 2021,
      percentage: 82.5,
      enrollment_number: '1VT17CS123',
      dateOfBirth: '15-08-1995' // Another date format
    };
  }
}

export const educationService = new EducationService();
