export interface CommonCitizenProfile {
  identity: any;
  income: any;
  education: any;
  bank: any;
  health?: any;
  agriculture?: any;
  housing?: any;
}

export class SchemaMapper {
  static normalizeDate(dateStr: string): string {
    if (!dateStr) return '';
    if (dateStr.includes('/')) {
      const parts = dateStr.split('/');
      return `${parts[2]}-${parts[1]}-${parts[0]}`; // assuming DD/MM/YYYY
    }
    if (dateStr.includes('-')) {
      const parts = dateStr.split('-');
      if (parts[0].length === 4) return dateStr; // YYYY-MM-DD
      return `${parts[2]}-${parts[1]}-${parts[0]}`; // DD-MM-YYYY
    }
    return dateStr;
  }

  static transformIdentityData(raw: any) {
    if (!raw) return null;
    return {
      fullName: raw.fullName,
      dob: this.normalizeDate(raw.dob),
      gender: raw.gender,
      address: raw.address,
      fatherName: raw.fatherName
    };
  }

  static transformIncomeData(raw: any) {
    if (!raw) return null;
    return {
      annualIncome: raw.annual_income,
      employmentType: raw.employment_type,
      employerName: raw.employer_name,
      taxFilingStatus: raw.tax_filing_status,
      dob: raw.applicant_dob ? this.normalizeDate(raw.applicant_dob) : null
    };
  }

  static transformEducationData(raw: any) {
    if (!raw) return null;
    return {
      studentName: raw.student_name,
      qualification: raw.qualification,
      percentage: raw.percentage,
      universityName: raw.university_name,
      dob: raw.dateOfBirth ? this.normalizeDate(raw.dateOfBirth) : null
    };
  }

  static transformBankData(raw: any) {
    if (!raw) return null;
    return {
      accountHolderName: raw.accountHolderName,
      accountNumber: raw.accountNumber,
      ifscCode: raw.ifscCode,
      bankName: raw.bankName,
      accountStatus: raw.accountStatus
    };
  }

  static transformHealthData(raw: any) {
    if (!raw) return null;
    return {
      abhaId: raw.abha_id,
      beneficiaryName: raw.beneficiary_name,
      pmjayEligible: raw.pmjay_eligible,
      existingCoverage: raw.existing_coverage,
      familyId: raw.family_id,
      healthRiskIndex: raw.health_risk_index
    };
  }

  static transformAgricultureData(raw: any) {
    if (!raw) return null;
    return {
      khasraNumber: raw.khasra_number,
      landAreaHectares: raw.land_area_hectares,
      landType: raw.land_type,
      district: raw.district,
      state: raw.state,
      pmKisanRegistered: raw.pm_kisan_registered,
      installmentCount: raw.pm_kisan_installment_count
    };
  }

  static transformHousingData(raw: any) {
    if (!raw) return null;
    return {
      pmayId: raw.pmay_id,
      puccaHouseOwned: raw.pucca_house_owned,
      familyIncome: raw.annual_family_income,
      currentTenure: raw.current_tenure,
      bplCardLinked: raw.bpl_card_linked,
      geoTagStatus: raw.geo_tag_status
    };
  }
}
