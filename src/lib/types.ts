export type ElementInfo = {
  name: string;
  symbol: string;
  atomicNumber: number;
  atomicMass: number;
  electronConfiguration: string;
  history: string;
  summary: string;
  imageId: string;
  category: 'noble-gas' | 'alkali-metal' | 'alkaline-earth-metal' | 'diatomic-nonmetal' | 'polyatomic-nonmetal' | 'actinide' | 'lanthanide' | 'transition-metal' | 'post-transition-metal' | 'metalloid';
  period: number;
  group: number;
  occurrence: string;
  extraction: string;
  reactions: string;
  nuclear: string;
  commercialUse: string;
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
