import React from 'react';
import { Users, TrendingUp, Award } from 'lucide-react';

const SDGSection = () => {
  const metrics = [
    { icon: Users, label: "Job Seekers Helped", value: "10,000+" },
    { icon: TrendingUp, label: "Success Rate", value: "85%" },
    { icon: Award, label: "Partner Organizations", value: "50+" }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-midnight-900 via-midnight-950 to-midnight-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-1 rounded-full text-sm font-medium mb-4">
            SDG Commitment
          </span>
          <h2 className="text-3xl font-bold mb-4">SDG Impact & Metrics</h2>
          <p className="text-white/70">Contributing to Sustainable Development Goal 8: Decent Work and Economic Growth</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Metrics */}
          <div className="grid grid-cols-3 gap-6">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <metric.icon size={24} className="text-primary-200" />
                </div>
                <div className="text-2xl font-bold mb-2">{metric.value}</div>
                <div className="text-sm text-white/70">{metric.label}</div>
              </div>
            ))}
          </div>

          {/* User Story */}
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Users size={20} className="text-primary-200" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Success Story</h3>
                <p className="text-white/70 mb-4">
                  "CarrerVault helped me find my dream job as a software engineer in just 2 weeks.
                  The multilingual support made it easy to communicate, and the verified job listings
                  gave me confidence in my applications."
                </p>
                <div className="text-sm text-white/50">
                  <strong className="text-white">Priya S.</strong> — Software Engineer, Bangalore
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SDG Badge */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-full px-6 py-3">
            <div className="w-8 h-8 bg-accent-500 text-midnight-950 rounded-full flex items-center justify-center font-bold text-sm">
              8
            </div>
            <span className="text-white/80 font-medium">UN Sustainable Development Goal 8</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SDGSection;