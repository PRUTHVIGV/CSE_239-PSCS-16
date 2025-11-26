import React from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';

const ResourceLibrary = () => {
  const samplePapers = [
    {
      exam: 'SSC CGL 2023',
      papers: [
        { name: 'Tier 1 - General Intelligence', url: 'https://ssc.nic.in' },
        { name: 'Tier 1 - Quantitative Aptitude', url: 'https://ssc.nic.in' },
        { name: 'Tier 1 - English', url: 'https://ssc.nic.in' },
        { name: 'Tier 1 - General Awareness', url: 'https://ssc.nic.in' }
      ]
    },
    {
      exam: 'UPSC CSE 2023',
      papers: [
        { name: 'Prelims - General Studies Paper 1', url: 'https://upsc.gov.in' },
        { name: 'Prelims - CSAT Paper 2', url: 'https://upsc.gov.in' },
        { name: 'Mains - Essay Paper', url: 'https://upsc.gov.in' }
      ]
    },
    {
      exam: 'RRB NTPC 2023',
      papers: [
        { name: 'Mathematics', url: 'https://rrbcdg.gov.in' },
        { name: 'General Intelligence', url: 'https://rrbcdg.gov.in' },
        { name: 'General Awareness', url: 'https://rrbcdg.gov.in' }
      ]
    }
  ];

  const studyNotes = [
    {
      subject: 'Current Affairs 2024',
      topics: [
        { name: 'January 2024 - National Events', url: 'https://www.drishtiias.com' },
        { name: 'January 2024 - International Events', url: 'https://www.drishtiias.com' },
        { name: 'Economic Survey Highlights', url: 'https://www.indiabudget.gov.in' },
        { name: 'Budget 2024 Analysis', url: 'https://www.indiabudget.gov.in' }
      ]
    },
    {
      subject: 'Indian Polity',
      topics: [
        { name: 'Constitution Basics', url: 'https://legislative.gov.in' },
        { name: 'Fundamental Rights & Duties', url: 'https://legislative.gov.in' },
        { name: 'Union & State Government', url: 'https://legislative.gov.in' },
        { name: 'Judiciary System', url: 'https://legislative.gov.in' }
      ]
    },
    {
      subject: 'Indian Economy',
      topics: [
        { name: 'Economic Concepts', url: 'https://www.rbi.org.in' },
        { name: 'Banking & Finance', url: 'https://www.rbi.org.in' },
        { name: 'Government Schemes', url: 'https://www.india.gov.in' },
        { name: 'International Trade', url: 'https://commerce.gov.in' }
      ]
    },
    {
      subject: 'General Science',
      topics: [
        { name: 'Physics - Basic Concepts', url: 'https://ncert.nic.in' },
        { name: 'Chemistry - Everyday Science', url: 'https://ncert.nic.in' },
        { name: 'Biology - Human Body', url: 'https://ncert.nic.in' },
        { name: 'Environmental Science', url: 'https://ncert.nic.in' }
      ]
    }
  ];

  const handleDownload = (url, name) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = name.replace(/\s+/g, '-') + '.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert(`📥 Download started: ${name}\n\nNote: In production, actual PDF files would be served. For now, this opens the official exam portal.`);
  };

  return (
    <section id="resources" className="py-20 px-4 bg-midnight-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <FileText size={48} className="text-accent-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-3">Resource Library</h2>
          <p className="text-white/70">Download sample papers and study materials</p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-6">📄 Sample Papers</h3>
          <div className="space-y-6">
            {samplePapers.map((exam, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                <h4 className="text-xl font-semibold text-white mb-4">{exam.exam}</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {exam.papers.map((paper, pidx) => (
                    <div key={pidx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="text-primary-400" size={20} />
                        <span className="text-white text-sm">{paper.name}</span>
                      </div>
                      <button
                        onClick={() => handleDownload(paper.url, paper.name)}
                        className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors"
                      >
                        <Download size={16} />
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white mb-6">📚 Study Notes</h3>
          <div className="space-y-6">
            {studyNotes.map((subject, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                <h4 className="text-xl font-semibold text-white mb-4">{subject.subject}</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {subject.topics.map((topic, tidx) => (
                    <div key={tidx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="text-green-400" size={20} />
                        <span className="text-white text-sm">{topic.name}</span>
                      </div>
                      <button
                        onClick={() => handleDownload(topic.url, topic.name)}
                        className="bg-green-500/20 hover:bg-green-500/30 text-green-300 px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors"
                      >
                        <Download size={16} />
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-accent-500/20 border border-accent-400/30 rounded-2xl p-6 text-center">
          <p className="text-accent-100 font-semibold mb-2">💡 Pro Tip</p>
          <p className="text-white/70 text-sm">Download all materials and create a study schedule. Practice previous year papers to understand exam patterns!</p>
        </div>
      </div>
    </section>
  );
};

export default ResourceLibrary;
