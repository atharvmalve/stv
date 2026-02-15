import React from 'react';
import { PRICING_TIERS } from '../constants';
import { Button } from '../components/Button';
import { Check } from 'lucide-react';

interface PricingProps {
  onRequestAccess: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onRequestAccess }) => {
  return (
    <div className="w-full pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-semibold text-textMain tracking-tight text-center mb-16">
          Simple pricing.
        </h1>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch max-w-4xl mx-auto">
          {PRICING_TIERS.map((tier) => (
            <div 
              key={tier.name}
              className={`flex-1 p-8 rounded-2xl bg-card border flex flex-col ${
                tier.highlight 
                  ? 'border-primary/20 shadow-[0_0_30px_rgba(207,254,0,0.03)]' 
                  : 'border-white/5'
              }`}
            >
              <div className="mb-6">
                <h3 className="text-xl font-medium text-textMain mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-textMain">{tier.price}</span>
                  <span className="text-textMuted">/month</span>
                </div>
                <p className="text-sm text-textMuted mt-4 h-10">{tier.description}</p>
              </div>

              <div className="flex-grow space-y-4 mb-8">
                {tier.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Check size={18} className="text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-gray-300 font-light">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                onClick={onRequestAccess} 
                variant={tier.highlight ? 'primary' : 'secondary'}
                fullWidth
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
