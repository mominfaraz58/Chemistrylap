
export type ElementInfo = {
  name: string;
  symbol: string;
  atomicNumber: number;
  atomicMass: number | string;
  electronConfiguration: string;
  electronShells: number[];
  history: string;
  summary: string;
  imageId: string;
  relatedImageIds?: string[];
  category: 'noble-gas' | 'alkali-metal' | 'alkaline-earth-metal' | 'diatomic-nonmetal' | 'polyatomic-nonmetal' | 'actinide' | 'lanthanide' | 'transition-metal' | 'post-transition-metal' | 'metalloid' | 'unknown';
  period: number;
  group: number;
  occurrence: string;
  extraction: string;
  reactions: string;
  nuclear: string;
  commercialUse: string;
  structure?: string;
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
