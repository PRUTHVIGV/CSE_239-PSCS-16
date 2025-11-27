import React from 'react';
import { Award, TrendingUp, Users } from 'lucide-react';

const SuccessStories = () => {
  const stories = [
    {
      name: 'Priya Sharma',
      role: 'Assistant Engineer - PWD',
      image: '👩‍💼',
      degree: 'B.Tech Civil',
      story: 'CarrerVault helped me find the perfect match. The resume analysis gave me confidence and the exam prep materials were spot-on!',
      timeline: '3 months',
      salary: '₹45,000/month'
    },
    {
      name: 'Rahul Kumar',
      role: 'Junior Programmer - NIC',
      image: '👨‍💻',
      degree: 'MCA',
      story: 'The job alerts feature notified me about this opening within hours. The interview prep section was incredibly helpful!',
      timeline: '2 months',
      salary: '₹52,000/month'
    },
    {
      name: 'Anjali Patel',
      role: 'Sub Inspector - Police',
      image: '👮‍♀️',
      degree: 'B.A. Criminology',
      story: 'From resume upload to job offer in 4 months! The platform made the entire process so much easier and organized.',
      timeline: '4 months',
      salary: '₹48,000/month'
    }
  ];

  const stats = [
    { icon: Users, value: '10,000+', label: 'Users Placed' },
    { icon: Award, value: '95%', label: 'Success Rate' },
    { icon: TrendingUp, value: '500+', label: 'Partner Organizations' }
  ];

  return (
    <section id="success-stories" className="py-20 px-4 bg-gradient-to-br from-midnight-950 via-midnight-900 to-midnight-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Award size={48} className="text-accent-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-3">Success Stories</h2>
          <p className="text-white/70">Real people, real results - Join thousands who found their dream government jobs</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center">
              <stat.icon size={40} className="text-accent-400 mx-auto mb-4" />
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-white/60">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:border-accent-400/50 transition-all">
              <div className="text-6xl mb-4 text-center">{story.image}</div>
              <h3 className="text-xl font-bold text-white mb-1 text-center">{story.name}</h3>
              <p className="text-accent-300 font-semibold text-center mb-2">{story.role}</p>
              <div className="flex justify-center gap-2 mb-4">
                <span className="bg-primary-500/20 text-primary-200 px-3 py-1 rounded-full text-xs">{story.degree}</span>
                <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs">{story.timeline}</span>
              </div>
              <p className="text-white/70 text-sm mb-4 italic">"{story.story}"</p>
              <div className="text-center pt-4 border-t border-white/10">
                <span className="text-accent-400 font-bold">{story.salary}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-accent-500/20 border border-accent-400/30 rounded-2xl p-8 inline-block">
            <p className="text-accent-100 text-lg font-semibold mb-2">🎉 Your success story could be next!</p>
            <p className="text-white/70">Upload your resume and start your journey today</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
