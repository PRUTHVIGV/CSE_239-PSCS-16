import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Mail, FileText } from 'lucide-react';
import { degrees, examPapersByDegree } from '../data/mockData';
import { sendEmail } from '../services/email';

const ExamPreparation = ({ resumeUploaded, initialDegree = 'BE_CSE', onDegreeChange }) => {
  const [selectedDegree, setSelectedDegree] = useState(initialDegree);
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const papers = useMemo(() => examPapersByDegree[selectedDegree] || [], [selectedDegree]);

  useEffect(() => {
    setSelectedDegree(initialDegree);
  }, [initialDegree]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setError('');
    if (!email) return;
    const key = 'cv_email_alerts';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    const next = [...existing, { email, degree: selectedDegree, createdAt: Date.now() }];
    localStorage.setItem(key, JSON.stringify(next));
    // Attempt real email delivery
    const degreeLabel = degrees.find(d => d.value === selectedDegree)?.label || selectedDegree;
    sendEmail({
      toEmail: email,
      subject: `CarrerVault Exam Prep – ${degreeLabel}`,
      message: `You subscribed to CarrerVault updates for ${degreeLabel}. We'll send you previous year papers, mock tests, and key dates.`,
      meta: { degree: selectedDegree }
    }).catch(() => {
      setError('Email delivery not configured. Saved locally.');
    }).finally(() => {
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
      setEmail('');
    });
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-midnight-950 via-midnight-900 to-midnight-950 text-white" id="exam-prep">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-1 rounded-full text-sm font-medium mb-4">
            Personalised Prep Hub
          </span>
          <h2 className="text-3xl font-bold mb-3">Exam Preparation</h2>
          <p className="text-white/70">Access curated previous year papers and practice sets based on your degree.</p>
        </div>

        {!resumeUploaded && (
          <div className="max-w-3xl mx-auto mb-8 bg-yellow-400/10 border border-yellow-400/30 text-yellow-100 rounded-lg p-4">
            Please upload your resume in Quick Actions to unlock personalized prep.{ ' ' }
            <a href="#quick-actions" className="underline font-medium text-yellow-200">Go to Upload</a>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Degree selector */}
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={20} className="text-primary-200" />
              <h3 className="font-semibold">Select Degree</h3>
            </div>
            <select
              value={selectedDegree}
              onChange={(e) => {
                setSelectedDegree(e.target.value);
                if (onDegreeChange) {
                  onDegreeChange(e.target.value);
                }
              }}
              className="w-full border border-white/20 bg-white/5 text-white rounded-xl px-3 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400"
              aria-label="Select degree"
            >
              {degrees.map(d => (
                <option key={d.value} value={d.value}>{d.label}</option>
              ))}
            </select>

            {/* Email alerts */}
            <div className="mt-8">
              <div className="flex items-center gap-2 mb-2">
                <Mail size={18} className="text-primary-200" />
                <h4 className="font-medium">Email Alerts</h4>
              </div>
              <p className="text-sm text-white/70 mb-3">Get new papers and exam updates for your degree in your inbox.</p>
              <form onSubmit={handleSubscribe} className="flex gap-2 flex-col sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="flex-1 border border-white/20 bg-white/5 text-white rounded-xl px-3 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400 placeholder:text-white/50"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-accent-500 text-midnight-950 rounded-xl hover:bg-accent-400"
                >
                  Subscribe
                </button>
              </form>
              {error && (
                <div className="mt-2 text-sm text-yellow-200 bg-yellow-500/10 border border-yellow-500/40 rounded px-2 py-1">
                  {error}
                </div>
              )}
              {saved && (
                <div className="mt-2 text-sm text-primary-100 bg-primary-500/20 border border-primary-500/30 rounded px-2 py-1">
                  Subscribed! You will receive CarrerVault email alerts.
                </div>
              )}
            </div>
          </div>

          {/* Papers list */}
          <div className="lg:col-span-2 bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText size={20} className="text-primary-200" />
              <h3 className="font-semibold">Recommended Papers</h3>
            </div>
            {papers.length === 0 ? (
              <p className="text-white/70">No papers found for the selected degree.</p>
            ) : (
              <ul className="divide-y divide-white/10">
                {papers.map((p, idx) => (
                  <li key={idx} className="py-4 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{p.title}</div>
                      <div className="text-sm text-white/60">{p.type}</div>
                    </div>
                    <a
                      href={p.url}
                      className="text-accent-400 hover:text-accent-300 font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExamPreparation;


