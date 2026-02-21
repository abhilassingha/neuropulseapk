import { useState, useEffect } from 'react';
import { CardiacData, PerfusionData, RespiratoryData, CerebralData } from '../types';

export function useSimulatedData() {
  const [cardiac, setCardiac] = useState<CardiacData>({
    heartRate: 72,
    hrv: 45,
    rhythmStatus: 'Normal Trend',
    beatConsistency: 98,
  });

  const [perfusion, setPerfusion] = useState<PerfusionData>({
    oxygenation: 98,
    perfusionIndex: 4.2,
    symmetry: 100,
  });

  const [respiratory, setRespiratory] = useState<RespiratoryData>({
    rate: 14,
    autonomicBalance: 65,
    stressIndex: 22,
  });

  const [cerebral, setCerebral] = useState<CerebralData>({
    leftRSO2: 72,
    rightRSO2: 73,
    synchronyIndex: 0.82,
    signalQuality: 'optimal',
    trend: 'stable',
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCardiac(prev => ({
        ...prev,
        heartRate: prev.heartRate + (Math.random() * 2 - 1),
        beatConsistency: Math.min(100, Math.max(90, prev.beatConsistency + (Math.random() * 0.4 - 0.2))),
      }));

      setPerfusion(prev => ({
        ...prev,
        oxygenation: Math.min(100, Math.max(95, prev.oxygenation + (Math.random() * 0.2 - 0.1))),
        perfusionIndex: Math.max(1, prev.perfusionIndex + (Math.random() * 0.1 - 0.05)),
      }));

      setRespiratory(prev => ({
        ...prev,
        rate: Math.min(20, Math.max(10, prev.rate + (Math.random() * 0.4 - 0.2))),
        autonomicBalance: Math.min(100, Math.max(0, prev.autonomicBalance + (Math.random() * 1 - 0.5))),
      }));

      setCerebral(prev => {
        const nextLeft = Math.min(85, Math.max(50, prev.leftRSO2 + (Math.random() * 0.4 - 0.2)));
        const nextRight = Math.min(85, Math.max(50, prev.rightRSO2 + (Math.random() * 0.4 - 0.2)));
        let nextTrend: CerebralData['trend'] = prev.trend;
        if (nextLeft < prev.leftRSO2 - 0.1) nextTrend = 'declining';
        else if (nextLeft > prev.leftRSO2 + 0.1) nextTrend = 'improving';
        else nextTrend = 'stable';

        return {
          ...prev,
          leftRSO2: nextLeft,
          rightRSO2: nextRight,
          trend: nextTrend,
          synchronyIndex: Math.min(1, Math.max(0.5, prev.synchronyIndex + (Math.random() * 0.02 - 0.01))),
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const [ecgWaveform, setEcgWaveform] = useState<number[]>([]);

  useEffect(() => {
    let phase = 0;
    let beatDuration = 0.833; // ~72 BPM
    let wanderPhase = 0;

    const interval = setInterval(() => {
      // 1. Advance phase based on beat duration
      const dt = 0.02; // 20ms step
      phase += dt / beatDuration;

      // 2. Handle beat completion and variability
      if (phase >= 1.0) {
        phase -= 1.0;
        
        // Update beat duration for next beat (HRV simulation)
        // Target ~72 BPM with +/- 5 BPM variation
        const targetHR = 72 + (Math.random() * 10 - 5);
        beatDuration = 60 / targetHR;

        // Occasional premature beat (3% chance)
        if (Math.random() < 0.03) {
          phase = 0.15; // Jump ahead into the next beat
        }
      }

      // 3. ECG Morphology (Gaussians)
      // P wave: Small rounded bump (Atrial depolarization)
      const p = 0.12 * Math.exp(-Math.pow((phase - 0.12) / 0.035, 2));
      
      // QRS complex: Sharp but sloped (Ventricular depolarization)
      // Q (dip), R (peak), S (dip)
      const q = -0.08 * Math.exp(-Math.pow((phase - 0.37) / 0.01, 2));
      const r = (1.1 + Math.random() * 0.15) * Math.exp(-Math.pow((phase - 0.39) / 0.012, 2));
      const s = -0.18 * Math.exp(-Math.pow((phase - 0.41) / 0.015, 2));
      const qrs = q + r + s;

      // ST segment plateau & T wave (Ventricular repolarization)
      const st_segment = 0.02 * Math.exp(-Math.pow((phase - 0.5) / 0.1, 2));
      const t_wave = 0.25 * Math.exp(-Math.pow((phase - 0.72) / 0.07, 2));

      // 4. Baseline Wander & Noise
      wanderPhase += 0.015;
      const baselineWander = 0.1 * Math.sin(wanderPhase * 0.4);
      const muscleNoise = (Math.random() - 0.5) * 0.03;
      
      const val = p + qrs + st_segment + t_wave + baselineWander + muscleNoise;
      
      setEcgWaveform(prev => {
        const next = [...prev, val];
        // Maintain a 4-second window (200 points at 20ms)
        if (next.length > 200) return next.slice(1);
        return next;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return { cardiac, perfusion, respiratory, cerebral, ecgWaveform };
}

export function generateHistoricalData(points: number, base: number, variance: number) {
  return Array.from({ length: points }, (_, i) => ({
    time: `${i}:00`,
    value: base + (Math.random() * variance * 2 - variance),
  }));
}
