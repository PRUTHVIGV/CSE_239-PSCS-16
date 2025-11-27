import React from 'react';
import { MessageCircle, Search, Shield } from 'lucide-react';

const Hero = ({ onOpenChat }) => {
  const scrollToJobMatcher = () => {
    document.getElementById('job-matcher')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-midnight-950 via-midnight-900 to-midnight-800 text-white py-24 px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-12 -left-24 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 right-0 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
              Empowering Public Service Careers
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              CarrerVault — Your Government Job Guide
            </h1>
            <p className="text-lg lg:text-xl text-white/80 mb-10 leading-relaxed">
              Personalised pathways for government careers, with AI-driven resume insights, live vacancy tracking, and exam preparation curated to your degree.
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onOpenChat}
                className="bg-accent-500 hover:bg-accent-600 text-midnight-950 px-8 py-4 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 shadow-glow"
                aria-label="Open CarrerVault chat"
              >
                <MessageCircle size={20} />
                Ask CarrerVault
              </button>
              <button
                onClick={scrollToJobMatcher}
                className="border border-white/20 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                aria-label="Find jobs"
              >
                <Search size={20} />
                Find Jobs
              </button>
            </div>

            {/* Trustline */}
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-2 text-sm text-white/60">
              <Shield size={16} className="text-accent-400" />
              <span>Live data from PGRKAM.com • Government Job Portal</span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-10 shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-primary-500/40 via-primary-400/30 to-accent-400/30 rounded-2xl flex items-center justify-center">
                <div className="text-center text-white">
                  <MessageCircle size={48} className="text-accent-300 mx-auto mb-4" />
                  <p className="font-semibold text-lg">Interactive Guidance</p>
                  <p className="text-sm text-white/70">Tap "Ask CarrerVault" to start</p>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-5 -right-5 bg-white text-midnight-950 px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
              Live AI
            </div>
            <div className="absolute -bottom-5 -left-5 bg-accent-500 text-midnight-950 px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
              Multilingual
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;