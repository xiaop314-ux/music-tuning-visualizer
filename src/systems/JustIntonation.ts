import { TuningSystem, FrequencyPoint } from '../types';
import { getWesternNoteName, frequencyToCents } from '../utils/frequency';

export class JustIntonation implements TuningSystem {
  name = '纯律';
  description = '基于简单整数比的音律系统';

  calculateFrequencies(baseFreq: number, octaves: number): FrequencyPoint[] {
    const frequencies: FrequencyPoint[] = [];

    // 纯律频率比例 (基于C大调)
    const ratios = [
      1,      // C
      16/15,  // C#
      9/8,    // D
      6/5,    // D#
      5/4,    // E
      4/3,    // F
      45/32,  // F#
      3/2,    // G
      8/5,    // G#
      5/3,    // A
      16/9,   // A#
      15/8    // B
    ];

    for (let octave = 0; octave < octaves; octave++) {
      ratios.forEach((ratio, semitone) => {
        const freq = baseFreq * Math.pow(2, octave) * ratio;
        frequencies.push({
          frequency: freq,
          noteName: getWesternNoteName(semitone, octave),
          ratio: ratio,
          cents: frequencyToCents(freq, baseFreq)
        });
      });
    }
    return frequencies;
  }
}