import React from 'react';
import { Globe, Shield, Target, Mic, Bell, Wifi } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Globe,
      title: "Resume Analysis",
      description: "AI-powered resume screening to match you with suitable government positions"
    },
    {
      icon: Shield,
      title: "Live PGRKAM Data",
      description: "Real-time government job listings directly from official PGRKAM portal"
    },
    {
      icon: Target,
      title: "Exam Preparation",
      description: "Previous year papers, study materials, and exam schedules for each position"
    },
    {
      icon: Mic,
      title: "Application Guidance",
      description: "Step-by-step help with application forms and document requirements"
    },
    {
      icon: Bell,
      title: "Exam Alerts",
      description: "Never miss application deadlines or exam dates with smart notifications"
    },
    {
      icon: Wifi,
      title: "YouTube Resources",
      description: "Curated video tutorials and preparation content from top educators"
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-midnight-900 via-midnight-950 to-midnight-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-1 rounded-full text-sm font-medium mb-4">
            Scalable Intelligence
          </span>
          <h2 className="text-3xl font-bold mb-3">Powerful Features</h2>
          <p className="text-white/70">Complete government job preparation ecosystem</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-colors"
            >
              <div className="w-14 h-14 bg-primary-500/20 rounded-xl flex items-center justify-center mb-6">
                <feature.icon size={26} className="text-primary-200" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-white/70 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;