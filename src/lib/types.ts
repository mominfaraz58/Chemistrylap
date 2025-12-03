export type ElementInfo = {
  name: string;
  symbol: string;
  atomicNumber: number;
  atomicMass: number;
  electronConfiguration: string;
  history: string;
  summary: string;
  imageId: string;
  category: 'noble-gas' | 'alkali-metal' | 'alkaline-earth-metal' | 'diatomic-nonmetal' | 'polyatomic-nonmetal';
  period: number;
  group: number;
};

export type Experiment = {
  id: string;
  title: string;
  description: string;
  materials: string[];
  instructions: string[];
  safety: string[];
  outcome: string;
  imageId: string;
};
