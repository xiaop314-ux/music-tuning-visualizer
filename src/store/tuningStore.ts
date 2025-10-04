import { create } from 'zustand';
import { TuningState, TuningSystemType } from '../types';
import { EqualTemperament } from '../systems/EqualTemperament';
import { PentatonicScale } from '../systems/PentatonicScale';
import { JustIntonation } from '../systems/JustIntonation';
import { IndianTuning } from '../systems/IndianTuning';
import { ArabicTuning } from '../systems/ArabicTuning';

const tuningSystems = {
  equal: new EqualTemperament(),
  pentatonic: new PentatonicScale(),
  just: new JustIntonation(),
  indian: new IndianTuning(),
  arabic: new ArabicTuning(),
};

export const useTuningStore = create<TuningState>((set, get) => ({
  activeTuningSystems: ['equal'],
  baseFrequency: 440,
  octaveRange: 2,
  displayMode: 'logarithmic',
  frequencyData: {},
  selectedNote: null,

  toggleTuningSystem: (systemName: string) => {
    set((state) => {
      const newActiveSystems = state.activeTuningSystems.includes(systemName)
        ? state.activeTuningSystems.filter(s => s !== systemName)
        : [...state.activeTuningSystems, systemName];
      return { activeTuningSystems: newActiveSystems };
    });
    get().calculateFrequencies();
  },

  setBaseFrequency: (frequency: number) => {
    set({ baseFrequency: frequency });
    get().calculateFrequencies();
  },

  setOctaveRange: (range: number) => {
    set({ octaveRange: range });
    get().calculateFrequencies();
  },

  setDisplayMode: (mode: 'linear' | 'logarithmic') => {
    set({ displayMode: mode });
  },

  setSelectedNote: (note) => {
    set({ selectedNote: note });
  },

  calculateFrequencies: () => {
    const { activeTuningSystems, baseFrequency, octaveRange } = get();
    const frequencyData: Record<string, any[]> = {};

    activeTuningSystems.forEach(systemName => {
      const system = tuningSystems[systemName as TuningSystemType];
      if (system) {
        frequencyData[systemName] = system.calculateFrequencies(baseFrequency, octaveRange);
      }
    });

    set({ frequencyData });
  },
}));