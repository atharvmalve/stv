import React from 'react';

export const Terms: React.FC = () => {
  return (
    <div className="w-full pt-32 pb-20 px-6 max-w-3xl mx-auto text-textMuted font-light">
      <h1 className="text-3xl font-semibold text-textMain mb-2">Terms of Service</h1>
      <p className="mb-12">Effective Date: {new Date().toLocaleDateString()}</p>

      <div className="space-y-10">
        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">1. Overview</h2>
          <p>By accessing or using Stevve, you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions, you may not access the service.</p>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">2. Eligibility</h2>
          <p>You must be at least 18 years old to use this Service. By creating an account, you warrant that you have the legal capacity to enter into a binding agreement.</p>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">3. Service Description</h2>
          <p>Stevve is an AI-powered tool that analyzes Slack workspace communication to extract and refine insights. The service is provided "as is" and evolves over time.</p>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">4. Subscriptions & Billing</h2>
          <p>The Service is billed on a subscription basis. You will be billed in advance on a recurring and periodic basis. Payments are processed via Paddle.</p>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">5. User Responsibilities</h2>
          <p>You are responsible for your account security and for all activities that occur under your account. You agree not to use the Service for any illegal or unauthorized purpose.</p>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">6. AI Limitations</h2>
          <p>Stevve uses artificial intelligence to generate content. We do not guarantee the accuracy, originality, or quality of the generated output. Users should review all insights before publishing.</p>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">7. Termination</h2>
          <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">8. Liability Limitation</h2>
          <p>In no event shall Stevve, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages.</p>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">9. Changes</h2>
          <p>We reserve the right to modify or replace these Terms at any time. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.</p>
        </section>
      </div>
    </div>
  );
};
