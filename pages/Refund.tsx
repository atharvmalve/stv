import React from 'react';

export const Refund: React.FC = () => {
  return (
    <div className="w-full pt-32 pb-20 px-6 max-w-3xl mx-auto text-textMuted font-light">
      <h1 className="text-3xl font-semibold text-textMain mb-12">Refund Policy</h1>

      <div className="space-y-8">
        <p className="leading-relaxed">
          At Stevve, we aim to be transparent and fair.
        </p>

        <div className="p-6 bg-card rounded-xl border border-white/5">
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1.5 w-1.5 h-1.5 rounded-full bg-primary block"></span>
              <span>Subscriptions are billed monthly.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1.5 w-1.5 h-1.5 rounded-full bg-primary block"></span>
              <span>Refunds are available within <strong>7 days</strong> of your first purchase.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1.5 w-1.5 h-1.5 rounded-full bg-primary block"></span>
              <span>After 7 days, payments are non-refundable.</span>
            </li>
          </ul>
        </div>

        <p>
          To request a refund, please contact us at <a href="mailto:support@stevve.com" className="text-white hover:text-primary transition-colors">support@stevve.com</a>.
        </p>
      </div>
    </div>
  );
};
