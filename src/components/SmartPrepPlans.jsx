import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Target, ClipboardList, CheckCircle2 } from 'lucide-react';
import { degrees } from '../data/mockData';
import { prepPlanCatalog } from '../data/prepPlans';

const educationToDegreeKey = (education = '') => {
  const normalized = education.toLowerCase();
  if (normalized.includes('tech') || normalized.includes('engineer')) return 'BE_CSE';
  if (normalized.includes('science') || normalized.includes('b.sc') || normalized.includes('msc')) return 'BSC';
  if (normalized.includes('arts') || normalized.includes('b.a') || normalized.includes('humanities')) return 'BA';
  if (normalized.includes('commerce') || normalized.includes('b.com') || normalized.includes('account')) return 'BCOM';
  if (normalized.includes('diploma') || normalized.includes('polytechnic') || normalized.includes('mechanical')) return 'DIPLOMA';
  return 'BE_CSE';
};

const SmartPrepPlans = ({ resumeData, onSelectDegree, onTrackPlan }) => {
  const initialDegree = useMemo(() => {
    if (resumeData?.preferredDegree) return resumeData.preferredDegree;
    if (resumeData?.education) return educationToDegreeKey(resumeData.education);
    return 'BE_CSE';
  }, [resumeData]);

  const [degreeKey, setDegreeKey] = useState(initialDegree);
  const [selectedTrackId, setSelectedTrackId] = useState(() => {
    const tracks = prepPlanCatalog[initialDegree]?.tracks || [];
    return tracks[0]?.id || null;
  });

  useEffect(() => {
    setDegreeKey(initialDegree);
    const tracks = prepPlanCatalog[initialDegree]?.tracks || [];
    setSelectedTrackId(tracks[0]?.id || null);
  }, [initialDegree]);

  useEffect(() => {
    if (onSelectDegree && degreeKey) {
      onSelectDegree(degreeKey);
    }
  }, [degreeKey, onSelectDegree]);

  const currentTracks = prepPlanCatalog[degreeKey]?.tracks || [];
  const currentTrack = currentTracks.find((track) => track.id === selectedTrackId) || currentTracks[0];

  const handleDegreeChange = (value) => {
    setDegreeKey(value);
    const tracks = prepPlanCatalog[value]?.tracks || [];
    const nextTrack = tracks[0]?.id || null;
    setSelectedTrackId(nextTrack);
    if (onSelectDegree) {
      onSelectDegree(value);
    }
  };

  const handleTrackClick = () => {
    if (currentTrack && onTrackPlan) {
      onTrackPlan({
        degreeKey,
        trackId: currentTrack.id,
        trackName: currentTrack.name,
        duration: currentTrack.duration,
        targetExam: currentTrack.targetExam
      });
    }
  };

  return (
    <section className="py-20 px-4 bg-midnight-900" id="smart-prep">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-1 rounded-full text-sm font-medium mb-4">
            <ClipboardList size={16} /> Smart Prep Plans
          </span>
          <h2 className="text-3xl font-bold mb-3 text-white">Personalised Exam Roadmaps</h2>
          <p className="text-white/70">
            Curated 30/60/90-day plans aligned to your degree, skills, and target government exams.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-white/70 font-medium mb-2">Degree Pathway</label>
                <select
                  value={degreeKey}
                  onChange={(e) => handleDegreeChange(e.target.value)}
                  className="w-full border border-white/20 bg-white/5 text-white rounded-xl px-3 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400"
                >
                  {degrees.map((option) => (
                    <option key={option.value} value={option.value} className="text-midnight-900">
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-white/70 font-medium mb-2">Choose a Track</label>
                <div className="space-y-3">
                  {currentTracks.map((track) => (
                    <button
                      key={track.id}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-colors border ${
                        selectedTrackId === track.id
                          ? 'bg-primary-500/20 border-primary-400 text-white'
                          : 'bg-white/5 border-white/10 text-white/70 hover:border-white/30'
                      }`}
                      onClick={() => setSelectedTrackId(track.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">{track.name}</p>
                          <p className="text-xs text-white/60">{track.targetExam}</p>
                        </div>
                        <span className="text-xs text-white/60">{track.duration}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-4 text-sm text-white/70">
                <p className="font-semibold text-white mb-2 flex items-center gap-2">
                  <Target size={16} className="text-accent-400" />
                  Resume Signals
                </p>
                <ul className="space-y-2">
                  <li>Education: {resumeData?.education || 'Upload resume for better matches'}</li>
                  <li>Experience: {resumeData?.experience ? `${resumeData.experience} years` : '0-1 year level'}</li>
                  <li>
                    Skills: {resumeData?.skills?.length ? resumeData.skills.slice(0, 5).join(', ') : 'Add more skills for richer plans'}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
            {currentTrack ? (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-2">{currentTrack.name}</h3>
                    <p className="text-white/70 max-w-2xl">{currentTrack.summary}</p>
                  </div>
                  <div className="bg-primary-500/20 text-primary-100 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                    <Calendar size={16} />
                    {currentTrack.duration}
                  </div>
                </div>

                <div className="space-y-6">
                  {currentTrack.timeline.map((phase, idx) => (
                    <div key={idx} className="bg-white/5 rounded-xl p-6 border border-white/10">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div>
                          <p className="text-xs uppercase tracking-wide text-white/50">Phase {idx + 1}</p>
                          <h4 className="text-lg font-semibold text-white">{phase.focus}</h4>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-white/60">
                          <span className="bg-white/10 px-3 py-1 rounded-full">{phase.window}</span>
                          <span className="bg-white/10 px-3 py-1 rounded-full">{phase.hoursPerDay} / day</span>
                        </div>
                      </div>
                      <ul className="space-y-2 text-white/70 text-sm list-disc ml-5">
                        {phase.tasks.map((task, taskIdx) => (
                          <li key={taskIdx}>{task}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <p className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-primary-200" /> Key Checkpoints
                  </p>
                  <ul className="grid md:grid-cols-3 gap-3 text-white/70 text-sm">
                    {currentTrack.checkpoints.map((checkpoint, idx) => (
                      <li key={idx} className="bg-white/5 rounded-lg px-3 py-2 border border-white/5">
                        {checkpoint}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10 flex-1">
                    <p className="text-sm font-semibold text-white mb-2">Recommended Resources</p>
                    <ul className="list-disc ml-5 text-white/70 text-sm space-y-1">
                      {currentTrack.recommendedResources.map((resource, idx) => (
                        <li key={idx}>{resource}</li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={handleTrackClick}
                    className="bg-accent-500 text-midnight-950 px-6 py-3 rounded-xl font-semibold hover:bg-accent-400 transition-colors"
                  >
                    Save Plan to Tracker
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center text-white/60">No prep plans available for the selected degree right now.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartPrepPlans;
