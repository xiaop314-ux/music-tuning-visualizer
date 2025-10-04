export interface FrequencyPoint {
  frequency: number;
  noteName: string;
  ratio: number;
  cents: number;
}

export interface TuningSystem {
  name: string;
  description: string;
  calculateFrequencies(baseFreq: number, octaves: number): FrequencyPoint[];
}

export interface TuningState {
  activeTuningSystems: string[];
  baseFrequency: number;
  octaveRange: number;
  displayMode: 'linear' | 'logarithmic';
  frequencyData: Record<string, FrequencyPoint[]>;
  selectedNote: FrequencyPoint | null;

  // Actions
  toggleTuningSystem: (systemName: string) => void;
  setBaseFrequency: (frequency: number) => void;
  setOctaveRange: (range: number) => void;
  setDisplayMode: (mode: 'linear' | 'logarithmic') => void;
  setSelectedNote: (note: FrequencyPoint | null) => void;
  calculateFrequencies: () => void;
}

export type TuningSystemType = 'equal' | 'pentatonic' | 'just' | 'indian' | 'arabic';