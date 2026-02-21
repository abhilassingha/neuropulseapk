/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MetricStatus = 'normal' | 'warning' | 'critical';

export interface PhysiologicalMetric {
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  status: MetricStatus;
  label: string;
}

export interface CardiacData {
  heartRate: number;
  hrv: number;
  rhythmStatus: string;
  beatConsistency: number;
}

export interface PerfusionData {
  oxygenation: number;
  perfusionIndex: number;
  symmetry: number;
}

export interface RespiratoryData {
  rate: number;
  autonomicBalance: number;
  stressIndex: number;
}

export interface CerebralData {
  leftRSO2: number;
  rightRSO2: number;
  synchronyIndex: number;
  signalQuality: 'optimal' | 'artifact' | 'low';
  trend: 'stable' | 'declining' | 'improving';
}

export interface UserProfile {
  name: string;
  age: number;
  weight: number;
  activityLevel: 'low' | 'moderate' | 'high' | 'clinical';
}

export type MonitoringProfile = 'general' | 'performance' | 'high-risk';

export type Screen = 
  | 'overview' 
  | 'ecg' 
  | 'records' 
  | 'cardiac' 
  | 'cerebral' 
  | 'respiratory' 
  | 'load' 
  | 'doctor' 
  | 'integrated'
  | 'settings';
