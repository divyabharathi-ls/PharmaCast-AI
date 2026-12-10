export interface DataPoint {
  datum: string;
  value: number;
}

export interface Category {
  value: string;
  label: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  category?: string;
  total_records?: number;
  error?: string;
  details?: string;
}

export interface DrugSalesData {
  id: string;
  datum: string;
  antiinflammatory: number;
  antirheumatic: number;
  analgesics: number;
  antipyretics: number;
  psycholeptics: number;
  sedatives: number;
  bronchodilators: number;
  antihistamines: number;
  created_at: string;
}