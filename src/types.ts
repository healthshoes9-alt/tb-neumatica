export interface Product {
  id: string;
  name: string;
  type: 'rotativo' | 'piston' | 'libre-aceite' | 'secador';
  categoryLabel: string;
  description: string;
  longDescription: string;
  brand: 'Hertz' | 'Silverline' | 'Carroll' | 'TB Premium';
  image: string;
  specs: {
    hp: string;
    flowRate: string; // CFM
    pressure: string; // PSI
    cooling?: string;
    voltage?: string;
    tankVolume?: string;
    dimensions?: string;
  };
  features: string[];
  highEfficiency: boolean;
  recommendedFor: string;
}

export interface Brand {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
  origin: string;
  specialty: string;
}

export interface AdvisorState {
  step: number;
  industry: string;
  estimatedCFM: number;
  requiredPSI: number;
  dutyCycle: 'continuous' | 'intermittent' | '';
  airPurityCritical: 'high' | 'medium' | 'low' | '';
  noiseTolerance: 'low' | 'medium' | 'high' | '';
}

export interface CalculatorState {
  cfm: string;
  psi: string;
  runCycle: string;
  tankSize?: string;
}

export interface QuoteItem {
  product: Product;
  quantity: number;
  customRequests?: string;
}
