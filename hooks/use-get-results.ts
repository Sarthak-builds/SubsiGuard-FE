'use client';

import { useQuery } from '@tanstack/react-query';
import { ApiError } from '@/lib/api';

export interface FraudCase {
  id: string;
  beneficiary_name: string;
  scheme: string;
  amount: number;
  state: string;
  district: string;
  pincode: string;
  status: 'Flagged' | 'Verified' | 'Suspicious';
  risk_score: number;
  fraud_reasons: string[];
  submission_date: string;
}

export interface AnalysisResults {
  file_id: string;
  summary: {
    total_records: number;
    flagged_count: number;
    total_leakage_amount: number;
    average_risk_score: number;
    top_risk_state: string;
  };
  cases: FraudCase[];
  distribution: {
    state_breakdown: Record<string, number>;
    risk_levels: { high: number; medium: number; low: number };
  };
}

export function useGetResults(fileId: string) {
  return useQuery<AnalysisResults, ApiError>({
    queryKey: ['results', fileId],
    queryFn: async () => {
      // Mock API response
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const states = ['Uttar Pradesh', 'Bihar', 'Maharashtra', 'West Bengal', 'Madhya Pradesh'];
      const reasons = [
        'Duplicate beneficiary detected across schemes',
        'Invalid Aadhaar number format',
        'Deceased beneficiary claim',
        'Income exceeds eligibility threshold',
        'Geographic anomaly (claim from distant location)',
        'Multiple claims for same period'
      ];
      
      const generateCases = (count: number): FraudCase[] => {
        return Array(count).fill(0).map((_, i) => ({
          id: `case_${i + 1}`,
          beneficiary_name: `Beneficiary ${i + 1}`,
          scheme: i % 3 === 0 ? 'PM-KISAN' : i % 2 === 0 ? 'PDS' : 'MGNREGA',
          amount: Math.floor(Math.random() * 5000) + 1000,
          state: states[Math.floor(Math.random() * states.length)],
          district: 'District Name',
          pincode: '110001',
          status: Math.random() > 0.7 ? 'Flagged' : Math.random() > 0.4 ? 'Suspicious' : 'Verified',
          risk_score: Math.floor(Math.random() * 100),
          fraud_reasons: [reasons[Math.floor(Math.random() * reasons.length)]],
          submission_date: new Date().toISOString().split('T')[0]
        }));
      };

      const cases = generateCases(100);
      const flagged = cases.filter(c => c.risk_score > 70);

      return {
        file_id: fileId,
        summary: {
          total_records: 15420,
          flagged_count: flagged.length,
          total_leakage_amount: flagged.reduce((acc, c) => acc + c.amount, 0),
          average_risk_score: 42,
          top_risk_state: 'Uttar Pradesh'
        },
        cases: cases,
        distribution: {
          state_breakdown: {
            'Uttar Pradesh': 450,
            'Bihar': 320,
            'Maharashtra': 210
          },
          risk_levels: {
            high: flagged.length,
            medium: cases.filter(c => c.risk_score > 40 && c.risk_score <= 70).length,
            low: cases.filter(c => c.risk_score <= 40).length
          }
        }
      };
    },
    enabled: !!fileId,
  });
}
