import React, { useState } from 'react';
import { BookOpen, Video, FileText, CheckCircle, Download } from 'lucide-react';
import { degrees, examPapersByDegree } from '../data/mockData';

const SamplePapersSection = () => {
  const [selectedDegree, setSelectedDegree] = useState('BE_CSE');
  const papers = examPapersByDegree[selectedDegree] || [];

  return (
    <div>
      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 mb-6">
        <label className="block text-white font-medium mb-3">Select Your Degree</label>
        <select
          value={selectedDegree}
          onChange={(e) => setSelectedDegree(e.target.value)}
          className="w-full border border-white/20 bg-white/5 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400"
        >
          {degrees.map(d => (
            <option key={d.value} value={d.value}>{d.label}</option>
          ))}
        </select>
      </div>

      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6">
        <h4 className="text-xl font-semibold text-white mb-4">Available Papers ({papers.length})</h4>
        {papers.length === 0 ? (
          <p className="text-white/70 text-center py-8">No papers available for this degree</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {papers.map((paper, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between hover:bg-white/10 transition-colors">
                <div className="flex-1">
                  <div className="text-white font-medium mb-1">{paper.title}</div>
                  <div className="text-sm text-white/60">{paper.type}</div>
                </div>
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ml-4"
                >
                  <Download size={16} />
                  View
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const InterviewPrep = () => {
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [selectedResource, setSelectedResource] = useState(null);

  const prepMaterials = {
    general: [
      { title: 'Tell me about yourself', type: 'Common Question', tips: 'Focus on education, skills, and career goals' },
      { title: 'Why government job?', type: 'Motivation', tips: 'Emphasize service, stability, and growth' },
      { title: 'Strengths & Weaknesses', type: 'Self-Assessment', tips: 'Be honest, show self-awareness' },
      { title: 'Current Affairs', type: 'Knowledge', tips: 'Stay updated on national/international news' }
    ],
    technical: [
      { title: 'Domain Knowledge', type: 'Technical', tips: 'Review your specialization concepts' },
      { title: 'Problem Solving', type: 'Aptitude', tips: 'Practice logical reasoning questions' },
      { title: 'Project Discussion', type: 'Experience', tips: 'Prepare to explain your projects clearly' },
      { title: 'Technical Trends', type: 'Industry', tips: 'Know latest developments in your field' }
    ],
    behavioral: [
      { title: 'Teamwork Examples', type: 'Behavioral', tips: 'Use STAR method (Situation, Task, Action, Result)' },
      { title: 'Conflict Resolution', type: 'Soft Skills', tips: 'Show maturity and problem-solving ability' },
      { title: 'Leadership Experience', type: 'Management', tips: 'Highlight any leadership roles' },
      { title: 'Handling Pressure', type: 'Resilience', tips: 'Share real examples of overcoming challenges' }
    ]
  };

  const resources = [
    { 
      icon: Video, 
      title: 'Mock Interviews', 
      desc: 'Practice with AI-powered mock interviews', 
      color: 'text-red-400',
      content: [
        { q: 'Tell me about yourself', a: 'Focus on: Education → Skills → Experience → Career Goals' },
        { q: 'Why do you want this government job?', a: 'Emphasize: Public service, job security, growth opportunities' },
        { q: 'What are your strengths?', a: 'Pick 2-3 relevant strengths with examples' },
        { q: 'Where do you see yourself in 5 years?', a: 'Show commitment to government service and growth' }
      ]
    },
    { 
      icon: FileText, 
      title: 'Sample Papers', 
      desc: 'Previous year question papers', 
      color: 'text-blue-400',
      content: [
        { name: 'SSC CGL 2023', link: 'https://ssc.nic.in', topics: 'Reasoning, Quantitative, English, GK' },
        { name: 'UPSC CSE 2023', link: 'https://upsc.gov.in', topics: 'GS, CSAT, Optional' },
        { name: 'RRB NTPC 2023', link: 'https://rrbcdg.gov.in', topics: 'Math, Reasoning, GK' },
        { name: 'State PSC Papers', link: 'https://pgrkam.com', topics: 'State-specific syllabus' }
      ]
    },
    { 
      icon: BookOpen, 
      title: 'Study Materials', 
      desc: 'Curated notes and guides', 
      color: 'text-green-400',
      content: [
        { topic: 'Current Affairs 2024', desc: 'Monthly compilations of national & international events' },
        { topic: 'Indian Polity', desc: 'Constitution, governance, political system notes' },
        { topic: 'Indian Economy', desc: 'Economic concepts, budget, policies' },
        { topic: 'General Science', desc: 'Physics, Chemistry, Biology basics' }
      ]
    }
  ];

  return (
    <section id="interview-prep" className="py-20 px-4 bg-midnight-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <BookOpen size={48} className="text-accent-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-3">Interview Preparation</h2>
          <p className="text-white/70">Ace your government job interviews with expert guidance</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {resources.map((resource, idx) => (
            <div 
              key={idx} 
              className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center hover:border-accent-400/50 transition-all"
            >
              <resource.icon size={40} className={`${resource.color} mx-auto mb-4`} />
              <h3 className="text-lg font-semibold text-white mb-2">{resource.title}</h3>
              <p className="text-white/60 text-sm mb-4">{resource.desc}</p>
              <button 
                onClick={() => setSelectedResource(selectedResource === resource.title ? null : resource.title)}
                className="bg-accent-500 text-midnight-950 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-accent-600 transition-colors"
              >
                {selectedResource === resource.title ? 'Hide' : 'View'}
              </button>
            </div>
          ))}
        </div>

        {selectedResource && (
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-white mb-6">{selectedResource}</h3>
            {selectedResource === 'Mock Interviews' && (
              <div className="space-y-4">
                {resources[0].content.map((item, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-accent-500 text-midnight-950 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-white mb-2">Q: {item.q}</h4>
                        <p className="text-accent-300 text-sm">💡 Answer Guide: {item.a}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {selectedResource === 'Sample Papers' && (
              <SamplePapersSection />
            )}
            {selectedResource === 'Study Materials' && (
              <div className="grid md:grid-cols-2 gap-4">
                {resources[2].content.map((material, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors">
                    <div className="flex items-start gap-3">
                      <BookOpen className="text-green-400 mt-1" size={24} />
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-white mb-2">{material.topic}</h4>
                        <p className="text-white/60 text-sm mb-3">{material.desc}</p>
                        <div className="flex gap-2 mt-3">
                          <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs">Free</span>
                          <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs">Updated 2024</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
          <div className="flex gap-4 mb-6 border-b border-white/10 pb-4">
            {['general', 'technical', 'behavioral'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-accent-500 text-midnight-950'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {prepMaterials[selectedCategory].map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-accent-400 mt-1" size={24} />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                      <span className="bg-primary-500/20 text-primary-200 px-3 py-1 rounded-full text-xs font-medium">
                        {item.type}
                      </span>
                    </div>
                    <p className="text-white/70 text-sm">💡 {item.tips}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InterviewPrep;
