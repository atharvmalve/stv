import React from 'react';
import { Button } from '../components/Button';

interface HomeProps {
  onRequestAccess: () => void;
}

export const Home: React.FC<HomeProps> = ({ onRequestAccess }) => {
  return (
    <div className="w-full pt-20">
      
      {/* SECTION 1 - HERO (Integrated with Sample DM) */}
      <section className="min-h-[90vh] flex flex-col justify-center px-6">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Text Content */}
          <div className="max-w-xl animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tighter text-textMain leading-[1.1] mb-8">
              Turn Your Slack Thinking<br />
              Into Publish-Ready Insight
            </h1>
            <p className="text-xl md:text-2xl text-textMuted font-light leading-relaxed mb-10">
              Stevve quietly detects your sharpest ideas inside Slack and refines them into clear, high-signal insight - in your voice.
            </p>
            
            <div className="flex flex-col items-start gap-4 w-full md:w-auto">
              <Button onClick={onRequestAccess} className="w-full md:w-auto px-8 py-4 text-lg">
                Request Access
              </Button>
              <span className="text-sm text-textMuted/60 font-medium text-center md:text-left w-full md:w-auto">Built for founders and operators who think deeply.</span>
            </div>
          </div>

          {/* Right Column: Sample DM Preview */}
          <div className="animate-fade-in delay-100">
             <div className="bg-[#111111] rounded-2xl p-8 md:p-10 border border-white/5 shadow-2xl relative overflow-hidden group hover:border-white/10 transition-colors duration-500">
              <div className="mb-6 flex items-center gap-3 opacity-50">
                 <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
              </div>
              
              <div className="space-y-6 font-light text-base md:text-lg leading-relaxed">
                <div className="text-textMuted text-xs uppercase tracking-wider font-semibold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  Stevve App <span className="normal-case opacity-40 font-normal ml-auto">Just now</span>
                </div>

                <div className="text-textMuted">
                  You said this in <span className="text-blue-400 font-medium">#product</span> today:
                </div>

                <div className="pl-4 border-l-2 border-white/10 italic text-textMuted/70 text-sm md:text-base">
                  "Startups don't die from bad ideas. They die from unclear ones."
                </div>

                <div className="text-textMuted text-sm md:text-base">
                  That line deserves daylight.
                </div>

                <div className="text-textMain font-medium pt-2">
                  Here's the sharper version:
                </div>

                <div className="bg-[#1A1A1A] p-5 rounded-lg border border-white/5 text-textMain text-sm md:text-base shadow-inner">
                  "Startups don't die from bad ideas.<br />
                  They die from unclear ones.<br />
                  Speed amplifies clarity - but it also amplifies confusion."
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2 - HOW IT WORKS */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-textMain tracking-tight mb-16 text-center md:text-left">
            Your best ideas already exist.<br />
            They're just buried in Slack.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="p-8 rounded-xl bg-card border border-white/5 hover:border-white/10 transition-colors">
              <div className="text-primary font-mono text-xs mb-4 uppercase tracking-widest">Step 1</div>
              <h3 className="text-xl font-medium text-textMain mb-3">Listens quietly</h3>
              <p className="text-textMuted leading-relaxed">
                Stevve monitors selected Slack channels to understand how you think.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-xl bg-card border border-white/5 hover:border-white/10 transition-colors">
              <div className="text-primary font-mono text-xs mb-4 uppercase tracking-widest">Step 2</div>
              <h3 className="text-xl font-medium text-textMain mb-3">Detects signal</h3>
              <p className="text-textMuted leading-relaxed">
                It identifies moments of original thinking - not summaries, not noise.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-xl bg-card border border-white/5 hover:border-white/10 transition-colors">
              <div className="text-primary font-mono text-xs mb-4 uppercase tracking-widest">Step 3</div>
              <h3 className="text-xl font-medium text-textMain mb-3">Sharpens the idea</h3>
              <p className="text-textMuted leading-relaxed">
                You receive one carefully selected insight per day, refined for clarity and impact.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 text-center md:text-left">
            <p className="text-textMuted font-medium tracking-tight">
              No content farming. No generic AI posts. <span className="text-textMain">Only your ideas - articulated better.</span>
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};