import { TuningSystem, FrequencyPoint } from '../types';
import { getPentatonicNoteName, frequencyToCents } from '../utils/frequency';

export class PentatonicScale implements TuningSystem {
  name = '五声音阶';
  description = '中国传统音律系统，五个音符组成';

  calculateFrequencies(baseFreq: number, octaves: number): FrequencyPoint[] {
    const frequencies: FrequencyPoint[] = [];

    // 五声音阶频率比例: 宫、商、角、徵、羽
    const ratios = [1, 9/8, 5/4, 3/2, 5/3];

    for (let octave = 0; octave < octaves; octave++) {
      ratios.forEach((ratio, index) => {
        const freq = baseFreq * Math.pow(2, octave) * ratio;
        frequencies.push({
          frequency: freq,
          noteName: getPentatonicNoteName(index, octave),
          ratio: ratio,
          cents: frequencyToCents(freq, baseFreq)
        });
      });
    }
    return frequencies;
  }
}