import React, { useState } from 'react';
import { FileText, Download, Trash2 } from 'lucide-react';
import { degrees, examPapersByDegree } from '../data/mockData';

const ResourceLibrary = () => {
  const [selectedDegree, setSelectedDegree] = useState('BE_CSE');
  const papers = examPapersByDegree[selectedDegree] || [];

  return (
    <section id="resources" className="py-20 px-4 bg-midnight-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <FileText size={48} className="text-accent-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-3">Sample Papers</h2>
          <p className="text-white/70">Access previous year papers based on your degree</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6 mb-6">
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

          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Available Papers ({papers.length})</h3>
            {papers.length === 0 ? (
              <p className="text-white/70 text-center py-8">No papers available for this degree</p>
            ) : (
              <div className="space-y-3">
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
      </div>
    </section>
  );
};

export default ResourceLibrary;
