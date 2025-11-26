import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { teamMembers } from '../data/mockData';

const AboutTeam = () => {
  return (
    <section className="py-20 px-4 bg-midnight-900 text-white">
      <div className="max-w-6xl mx-auto">
        {/* Mission */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-1 rounded-full text-sm font-medium mb-4">
            Our Story
          </span>
          <h2 className="text-3xl font-bold mb-6">About CarrerVault</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-white/70 leading-relaxed">
              CarrerVault is an AI-powered government job guidance platform helping graduates navigate
              complex public sector opportunities. We combine resume intelligence, live vacancy data,
              exam preparation, and human mentorship to accelerate social impact careers.
            </p>
          </div>
        </div>

        {/* Team */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold mb-4">Our Team</h3>
          <p className="text-white/70">Meet the people behind CarrerVault</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:border-white/20 transition-colors">
              <div className="w-28 h-28 bg-primary-500/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-200">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <h4 className="text-xl font-semibold mb-2">{member.name}</h4>
              <p className="text-primary-200 font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;