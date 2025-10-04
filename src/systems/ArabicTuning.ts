import { TuningSystem, FrequencyPoint } from '../types';
import { getArabicNoteName } from '../utils/frequency';

export class ArabicTuning implements TuningSystem {
  name = '阿拉伯律制';
  description = '阿拉伯音乐四分之一音系统';

  calculateFrequencies(baseFreq: number, octaves: number): FrequencyPoint[] {
    const frequencies: FrequencyPoint[] = [];

    // 阿拉伯24音律系统 (四分之一音)
    const quarterToneRatio = Math.pow(2, 1 / 24);

    for (let octave = 0; octave < octaves; octave++) {
      for (let quarterTone = 0; quarterTone < 24; quarterTone++) {
        const freq = baseFreq * Math.pow(2, octave) * Math.pow(quarterToneRatio, quarterTone);
        frequencies.push({
          frequency: freq,
          noteName: getArabicNoteName(quarterTone, octave),
          ratio: freq / baseFreq,
          cents: quarterTone * 50
        });
      }
    }
    return frequencies;
  }
}