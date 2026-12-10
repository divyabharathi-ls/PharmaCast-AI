export interface DrugData {
  datum: string;
  antiinflammatory: number;
  antirheumatic: number;
  analgesics: number;
  antipyretics: number;
  psycholeptics: number;
  sedatives: number;
  bronchodilators: number;
  antihistamines: number;
}

export interface SummaryStats {
  totalSales: number;
  totalRevenue: number;
  topDrug: string;
  leastDrug: string;
  percentageChange: number;
  revenueChange: number;
}

export interface BusinessInsight {
  type: 'stock' | 'marketing' | 'warning' | 'roi' | 'trend';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export type DrugCategory = 
  | 'antiinflammatory' 
  | 'antirheumatic' 
  | 'analgesics' 
  | 'antipyretics' 
  | 'psycholeptics' 
  | 'sedatives' 
  | 'bronchodilators' 
  | 'antihistamines';

export const DRUG_CATEGORIES: { value: DrugCategory; label: string }[] = [
  { value: 'antiinflammatory', label: 'Anti-inflammatory' },
  { value: 'antirheumatic', label: 'Antirheumatic' },
  { value: 'analgesics', label: 'Analgesics' },
  { value: 'antipyretics', label: 'Antipyretics' },
  { value: 'psycholeptics', label: 'Psycholeptics' },
  { value: 'sedatives', label: 'Sedatives' },
  { value: 'bronchodilators', label: 'Bronchodilators' },
  { value: 'antihistamines', label: 'Antihistamines' },
];