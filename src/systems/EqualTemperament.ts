import { TuningSystem, FrequencyPoint } from '../types';
import { getWesternNoteName } from '../utils/frequency';

export class EqualTemperament implements TuningSystem {
  name = '十二平均律';
  description = '现代标准音律系统，每个半音间隔相等';

  calculateFrequencies(baseFreq: number, octaves: number): FrequencyPoint[] {
    const frequencies: FrequencyPoint[] = [];
    const semitoneRatio = Math.pow(2, 1 / 12);

    // 88键钢琴标准：从A0 (27.5Hz) 到 C8 (4186.01Hz)
    // 中央C是C4 (261.63Hz)，位于第40键
    const pianoKeys = 88;
    const middleCIndex = 39; // 中央C是第40键，索引为39

    for (let keyIndex = 0; keyIndex < pianoKeys; keyIndex++) {
      // 计算相对于中央C的半音数
      const semitonesFromMiddleC = keyIndex - middleCIndex;
      const freq = baseFreq * Math.pow(semitoneRatio, semitonesFromMiddleC);

      // 计算音名
      const octave = Math.floor(keyIndex / 12) - 1; // A0在八度0
      const noteIndex = keyIndex % 12;
      const noteName = getWesternNoteName(noteIndex, octave);

      frequencies.push({
        frequency: freq,
        noteName: noteName,
        ratio: freq / baseFreq,
        cents: semitonesFromMiddleC * 100
      });
    }
    return frequencies;
  }
}