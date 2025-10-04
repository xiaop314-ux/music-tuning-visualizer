import { TuningSystem, FrequencyPoint } from '../types';
import { getIndianNoteName, frequencyToCents } from '../utils/frequency';

export class IndianTuning implements TuningSystem {
  name = '印度律制';
  description = '印度古典音乐22什鲁蒂系统';

  calculateFrequencies(baseFreq: number, octaves: number): FrequencyPoint[] {
    const frequencies: FrequencyPoint[] = [];

    // 印度22什鲁蒂频率比例 (近似值)
    const ratios = [
      1.0000, 1.0535, 1.1250, 1.1852, 1.2656, 1.3333, 1.4047, 1.5000,
      1.5802, 1.6875, 1.7778, 1.8984, 2.0000
    ];

    // 扩展为22个音符
    const extendedRatios = [
      ratios[0], ratios[1], ratios[2], ratios[3], ratios[4], ratios[5],
      ratios[6], ratios[7], ratios[8], ratios[9], ratios[10], ratios[11],
      ratios[12],
      ratios[1] * 2, ratios[2] * 2, ratios[3] * 2, ratios[4] * 2, ratios[5] * 2,
      ratios[6] * 2, ratios[7] * 2, ratios[8] * 2, ratios[9] * 2
    ];

    for (let octave = 0; octave < octaves; octave++) {
      extendedRatios.forEach((ratio, index) => {
        const freq = baseFreq * Math.pow(2, octave) * ratio;
        frequencies.push({
          frequency: freq,
          noteName: getIndianNoteName(index, octave),
          ratio: ratio,
          cents: frequencyToCents(freq, baseFreq)
        });
      });
    }
    return frequencies;
  }
}