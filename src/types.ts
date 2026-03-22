export interface HealthData {
  age: number;
  weight: number;
  height: number;
  gender: 'male' | 'female' | 'other';
  location: string;
  dietaryHabits: string;
  symptoms: string[];
}

export interface RiskResult {
  riskLevel: 'low' | 'moderate' | 'high';
  score: number;
  recommendations: string[];
  interventions: string[];
  educationalResources: string[];
}

export interface CommunityStat {
  region: string;
  riskScore: number;
  populationCount: number;
}
