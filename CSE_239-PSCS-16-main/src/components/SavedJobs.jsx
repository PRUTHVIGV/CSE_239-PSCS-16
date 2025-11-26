import React, { useState } from 'react';
import { Heart, Trash2, ExternalLink } from 'lucide-react';

const SavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState(() => {
    const saved = localStorage.getItem('cv_saved_jobs');
    return saved ? JSON.parse(saved) : [];
  });

  const removeJob = (jobId) => {
    const updated = savedJobs.filter(j => j.id !== jobId);
    setSavedJobs(updated);
    localStorage.setItem('cv_saved_jobs', JSON.stringify(updated));
  };

  if (savedJobs.length === 0) {
    return (
      <section className="py-20 px-4 bg-midnight-900">
        <div className="max-w-4xl mx-auto text-center">
          <Heart size={48} className="text-white/30 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No Saved Jobs Yet</h2>
          <p className="text-white/60">Save jobs by clicking the heart icon on job listings</p>
        </div>
      </section>
    );
  }

  return (
    <section id="saved-jobs" className="py-20 px-4 bg-midnight-900">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Heart size={32} className="text-accent-400" />
          <h2 className="text-3xl font-bold text-white">Saved Jobs ({savedJobs.length})</h2>
        </div>

        <div className="space-y-4">
          {savedJobs.map((job) => (
            <div key={job.id} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{job.title}</h3>
                  <p className="text-white/70 mb-2">{job.company}</p>
                  <p className="text-white/60 text-sm">{job.location}</p>
                  <p className="text-accent-300 text-sm mt-2">Deadline: {job.applicationDeadline}</p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={job.applicationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors flex items-center gap-2"
                  >
                    <ExternalLink size={16} />
                    Apply
                  </a>
                  <button
                    onClick={() => removeJob(job.id)}
                    className="bg-red-500/20 text-red-300 px-4 py-2 rounded-lg hover:bg-red-500/30 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SavedJobs;
