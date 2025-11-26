import React, { useMemo, useState } from 'react';
import { Calendar, ClipboardCheck, Trash2, BellRing, Plus, Target } from 'lucide-react';

const STATUS_OPTIONS = ['Planning', 'Applied', 'Exam Scheduled', 'Interview', 'Offer'];

const defaultNewJob = {
  title: '',
  company: '',
  applicationDeadline: '',
  location: '',
  notes: ''
};

const ApplicationTracker = ({ jobs, plans = [], onAddJob, onUpdateJob, onRemoveJob, onRemovePlan }) => {
  const [newJob, setNewJob] = useState(defaultNewJob);

  const sortedJobs = useMemo(() => {
    return [...jobs].sort((a, b) => {
      const aStatusIndex = STATUS_OPTIONS.indexOf(a.status);
      const bStatusIndex = STATUS_OPTIONS.indexOf(b.status);
      if (aStatusIndex !== bStatusIndex) return aStatusIndex - bStatusIndex;
      if (!a.applicationDeadline) return 1;
      if (!b.applicationDeadline) return -1;
      return new Date(a.applicationDeadline) - new Date(b.applicationDeadline);
    });
  }, [jobs]);

  const daysToDeadline = (deadline) => {
    if (!deadline || deadline === 'Check notification' || deadline === 'TBA') return null;
    const due = new Date(deadline);
    if (Number.isNaN(due.getTime())) return null;
    const diff = Math.ceil((due - new Date()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const handleNewJobChange = (field, value) => {
    setNewJob((prev) => ({ ...prev, [field]: value }));
  };

  const handleNewJobSubmit = (e) => {
    e.preventDefault();
    if (!newJob.title || !newJob.company) return;
    onAddJob({
      ...newJob,
      location: newJob.location || 'Not specified',
      applicationDeadline: newJob.applicationDeadline || 'Check notification',
      id: `manual-${Date.now()}`,
      source: 'Manual',
      status: 'Planning'
    });
    setNewJob(defaultNewJob);
  };

  return (
    <section className="py-20 px-4 bg-midnight-900" id="application-tracker">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-1 rounded-full text-sm font-medium mb-4">
            <ClipboardCheck size={16} />
            Application Tracker
          </span>
          <h2 className="text-3xl font-bold text-white mb-3">Monitor Your Progress</h2>
          <p className="text-white/70">
            Keep every application organised with statuses, deadlines, and reminders in one place.
          </p>
        </div>

        {plans.length > 0 && (
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-semibold text-white">Saved Prep Plans</h3>
                <p className="text-sm text-white/60">Keep track of timelines you generated from Smart Prep Plans.</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {plans.map((plan) => (
                <div key={plan.id} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/50 uppercase tracking-wide">{plan.degreeLabel}</p>
                      <h4 className="text-lg font-semibold text-white">{plan.trackName}</h4>
                    </div>
                    <span className="bg-primary-500/20 text-primary-100 px-3 py-1 rounded-full text-xs">
                      {plan.duration}
                    </span>
                  </div>
                  <p className="text-sm text-white/70 flex items-center gap-2">
                    <Target size={16} className="text-primary-200" />
                    {plan.targetExam}
                  </p>
                  <div className="flex items-center justify-between text-xs text-white/50">
                    <span>Saved: {plan.savedAt}</span>
                    <button
                      type="button"
                      onClick={() => onRemovePlan && onRemovePlan(plan.id)}
                      className="flex items-center gap-1 text-white/60 hover:text-white/80"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleNewJobSubmit} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6 mb-10">
          <div className="grid md:grid-cols-5 gap-4">
            <input
              type="text"
              value={newJob.title}
              onChange={(e) => handleNewJobChange('title', e.target.value)}
              placeholder="Job title"
              className="border border-white/20 bg-white/5 text-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400"
              required
            />
            <input
              type="text"
              value={newJob.company}
              onChange={(e) => handleNewJobChange('company', e.target.value)}
              placeholder="Department / Commission"
              className="border border-white/20 bg-white/5 text-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400"
              required
            />
            <input
              type="text"
              value={newJob.location}
              onChange={(e) => handleNewJobChange('location', e.target.value)}
              placeholder="Location"
              className="border border-white/20 bg-white/5 text-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
            <input
              type="date"
              value={newJob.applicationDeadline}
              onChange={(e) => handleNewJobChange('applicationDeadline', e.target.value)}
              className="border border-white/20 bg-white/5 text-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
            <button
              type="submit"
              className="bg-accent-500 text-midnight-950 px-4 py-2 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-accent-400"
            >
              <Plus size={16} />
              Add Application
            </button>
          </div>
        </form>

        <div className="space-y-6">
          {sortedJobs.length === 0 ? (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center text-white/60">
              You haven’t added any applications yet. Save a job from the matcher or add one manually to get started.
            </div>
          ) : (
            sortedJobs.map((job) => {
              const daysRemaining = daysToDeadline(job.applicationDeadline);
              return (
                <div
                  key={job.id}
                  className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row md:items-start gap-6"
                >
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-semibold text-white">{job.title}</h3>
                        <p className="text-white/60 text-sm">{job.company} • {job.location}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="bg-primary-500/20 text-primary-100 px-3 py-1 rounded-full text-xs uppercase tracking-wide">
                          {job.status}
                        </div>
                        <select
                          value={job.status}
                          onChange={(e) => onUpdateJob(job.id, { status: e.target.value })}
                          className="border border-white/20 bg-white/5 text-white text-sm rounded-xl px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary-400"
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status} className="text-midnight-900">
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                      <span className="flex items-center gap-2">
                        <Calendar size={16} />
                        Deadline: {job.applicationDeadline || 'Check notification'}
                        {daysRemaining !== null && (
                          <span className="bg-white/10 px-2 py-0.5 rounded-full text-xs text-white/70">
                            {daysRemaining >= 0 ? `${daysRemaining} days left` : `${Math.abs(daysRemaining)} days overdue`}
                          </span>
                        )}
                      </span>
                      {job.targetExam && (
                        <span className="flex items-center gap-2">
                          🎯 Target Exam: {job.targetExam}
                        </span>
                      )}
                    </div>

                    <textarea
                      value={job.notes || ''}
                      onChange={(e) => onUpdateJob(job.id, { notes: e.target.value })}
                      placeholder="Add next steps, document reminders, or mentor feedback"
                      rows={2}
                      className="w-full border border-white/20 bg-white/5 text-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400 placeholder:text-white/40 text-sm"
                    />
                  </div>

                  <div className="flex flex-row md:flex-col gap-3 items-stretch min-w-[140px]">
                    <button
                      onClick={() => onUpdateJob(job.id, { reminder: !job.reminder })}
                      className={`flex-1 px-4 py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                        job.reminder
                          ? 'bg-primary-500 text-midnight-950'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      <BellRing size={16} />
                      {job.reminder ? 'Reminder On' : 'Set Reminder'}
                    </button>
                    <button
                      onClick={() => onRemoveJob(job.id)}
                      className="px-4 py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 bg-white/10 text-white hover:bg-white/20"
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default ApplicationTracker;
