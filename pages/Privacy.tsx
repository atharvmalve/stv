import React from 'react';

export const Privacy: React.FC = () => {
  return (
    <div className="w-full pt-32 pb-20 px-6 max-w-3xl mx-auto text-textMuted font-light">
      <h1 className="text-3xl font-semibold text-textMain mb-2">Privacy Policy</h1>
      <p className="mb-12">Effective Date: {new Date().toLocaleDateString()}</p>

      <div className="space-y-10">
        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">Information We Collect</h2>
          <p>We collect information you provide directly to us, such as your name, email address, and LinkedIn profile when requesting access. We also collect data from your connected Slack workspace as authorized by you.</p>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">How We Use Information</h2>
          <p>We use the collected information to:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Provide, maintain, and improve the Service.</li>
            <li>Process transactions and send related information.</li>
            <li>Send you technical notices, updates, and support messages.</li>
            <li>Detect, investigate, and prevent fraudulent transactions and other illegal activities.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">Data Storage</h2>
          <p>Your data is stored securely on servers located in the United States. We implement appropriate technical and organizational measures to protect your personal data.</p>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">Third-Party Services</h2>
          <p>We use trusted third-party services to operate our business:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>Slack API:</strong> To read messages and identify insights.</li>
            <li><strong>Paddle:</strong> To process payments and billing.</li>
            <li><strong>AI Providers:</strong> To process and refine text content.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">Data Deletion</h2>
          <p>You may request the deletion of your personal data at any time by contacting us. Upon request, we will delete your account and all associated data, subject to legal retention obligations.</p>
        </section>

        <section>
          <h2 className="text-lg text-textMain font-medium mb-3">Security</h2>
          <p>We are committed to protecting your data. We use industry-standard encryption and security protocols to safeguard your information.</p>
        </section>

        <section className="pt-4 border-t border-white/5">
          <p className="text-primary">We do not sell user data.</p>
        </section>
      </div>
    </div>
  );
};
