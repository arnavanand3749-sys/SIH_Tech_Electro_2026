import { callGemini } from './gemini';

export class SchemaCopilot {
  async analyzeDepartmentSchema(sampleData: any) {
    const fields = Object.keys(sampleData || {});
    return {
      fields,
      complexity: fields.length > 8 ? 'HIGH' : fields.length > 4 ? 'MEDIUM' : 'LOW'
    };
  }

  async suggestMappings(sourceFields: string[], targetSchema: string) {
    const targetFields = ['aadhaarId', 'fullName', 'dob', 'gender', 'address', 'annualIncome', 'employmentType', 'taxFilingStatus', 'highestQualification', 'institution', 'yearOfPassing', 'percentage', 'accountNumber', 'ifsc', 'bankName', 'accountStatus'];
    
    const prompt = `You are a Government Data Integration AI. Analyze these source fields from a department database API response:
${JSON.stringify(sourceFields)}

Suggest mappings to the Common Government Standard Schema fields:
${JSON.stringify(targetFields)}

Return an array of objects mapping each source field to the closest matching target field, along with a confidence score (0.0 to 1.0) and a brief reason.`;

    const schema = {
      type: 'ARRAY',
      description: 'List of mapping suggestions',
      items: {
        type: 'OBJECT',
        properties: {
          sourceField: { type: 'STRING' },
          targetField: { type: 'STRING' },
          confidence: { type: 'NUMBER' },
          reason: { type: 'STRING' }
        },
        required: ['sourceField', 'targetField', 'confidence', 'reason']
      }
    };

    const geminiResult = await callGemini(prompt, schema);
    if (geminiResult) return geminiResult;

    // Premium heuristic fallback mapping (works 100% offline)
    return sourceFields.map(field => {
      const normalized = field.toLowerCase().replace(/[^a-z0-9]/g, '');
      let targetField = '';
      let confidence = 0.5;
      let reason = 'Default pattern fallback';

      if (normalized.includes('income') || normalized.includes('salary') || normalized.includes('revenue')) {
        targetField = 'annualIncome';
        confidence = 0.92;
        reason = 'Financial value mapping';
      } else if (normalized.includes('dob') || normalized.includes('birth') || normalized.includes('dateofbirth')) {
        targetField = 'dob';
        confidence = 0.98;
        reason = 'Standard Date of Birth normalization';
      } else if (normalized.includes('name') || normalized.includes('fullname') || normalized.includes('studentname') || normalized.includes('applicantname')) {
        targetField = 'fullName';
        confidence = 0.95;
        reason = 'Identity name mapping';
      } else if (normalized.includes('aadhaar') || normalized.includes('uid') || normalized.includes('nationalid') || normalized.includes('identity')) {
        targetField = 'aadhaarId';
        confidence = 0.96;
        reason = 'Unique Aadhaar identifier matching';
      } else if (normalized.includes('gender') || normalized.includes('sex')) {
        targetField = 'gender';
        confidence = 0.94;
        reason = 'Demographic mapping';
      } else if (normalized.includes('address') || normalized.includes('location') || normalized.includes('residence')) {
        targetField = 'address';
        confidence = 0.90;
        reason = 'Geographic profile mapping';
      } else if (normalized.includes('degree') || normalized.includes('qualification') || normalized.includes('education')) {
        targetField = 'highestQualification';
        confidence = 0.88;
        reason = 'Academic record mapping';
      } else if (normalized.includes('percent') || normalized.includes('marks') || normalized.includes('gpa') || normalized.includes('grade')) {
        targetField = 'percentage';
        confidence = 0.91;
        reason = 'Academic score normalization';
      } else if (normalized.includes('bank') || normalized.includes('account') || normalized.includes('accnum')) {
        targetField = 'accountNumber';
        confidence = 0.89;
        reason = 'Financial account routing';
      } else if (normalized.includes('ifsc') || normalized.includes('branch')) {
        targetField = 'ifsc';
        confidence = 0.95;
        reason = 'Bank routing code matching';
      } else {
        // Find best match by string distance
        const matches = targetFields.map(t => {
          let score = 0;
          if (t.toLowerCase().includes(normalized) || normalized.includes(t.toLowerCase())) score = 0.6;
          return { t, score };
        }).sort((a, b) => b.score - a.score);
        
        targetField = matches[0]?.score > 0 ? matches[0].t : 'fullName';
        confidence = matches[0]?.score > 0 ? 0.72 : 0.45;
        reason = matches[0]?.score > 0 ? 'Sub-string similarity detection' : 'Heuristic mapping fallback';
      }

      return {
        sourceField: field,
        targetField,
        confidence,
        reason
      };
    });
  }
}
