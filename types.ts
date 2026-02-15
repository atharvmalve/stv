export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}

export interface FormData {
  name: string;
  linkedin: string;
  email: string;
}

export interface NavLink {
  label: string;
  path: string;
}
