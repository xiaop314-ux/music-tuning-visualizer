// 获取西方音名
const westernNoteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const getWesternNoteName = (semitone: number, octave: number): string => {
  return `${westernNoteNames[semitone % 12]}${octave + 4}`;
};

// 获取五声音阶音名
const pentatonicNoteNames = ['宫', '商', '角', '徵', '羽'];

export const getPentatonicNoteName = (index: number, octave: number): string => {
  return `${pentatonicNoteNames[index % 5]}${octave + 4}`;
};

// 获取印度律制音名
const indianNoteNames = [
  'Sa', 'Re1', 'Re2', 'Ga1', 'Ga2', 'Ma1', 'Ma2', 'Pa', 'Dha1', 'Dha2', 'Ni1', 'Ni2'
];

export const getIndianNoteName = (index: number, octave: number): string => {
  return `${indianNoteNames[index % 12]}${octave + 4}`;
};

// 获取阿拉伯律制音名
export const getArabicNoteName = (index: number, octave: number): string => {
  const baseNotes = ['C', 'Cq', 'C#', 'D', 'Dq', 'D#', 'E', 'F', 'Fq', 'F#', 'G', 'Gq', 'G#', 'A', 'Aq', 'A#', 'B'];
  return `${baseNotes[index % 17]}${octave + 4}`;
};

// 频率转音分
export const frequencyToCents = (freq: number, baseFreq: number): number => {
  return 1200 * Math.log2(freq / baseFreq);
};

// 音分转频率
export const centsToFrequency = (cents: number, baseFreq: number): number => {
  return baseFreq * Math.pow(2, cents / 1200);
};