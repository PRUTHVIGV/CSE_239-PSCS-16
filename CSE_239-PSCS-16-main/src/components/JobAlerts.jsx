import React, { useState } from 'react';
import { Bell, Mail, CheckCircle } from 'lucide-react';

const JobAlerts = () => {
  const [alerts, setAlerts] = useState(() => {
    try {
      const saved = localStorage.getItem('cv_job_alerts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [newAlert, setNewAlert] = useState({ email: '', keywords: '', frequency: 'daily' });
  const [showSuccess, setShowSuccess] = useState(false);

  const addAlert = (e) => {
    e.preventDefault();
    const alert = { ...newAlert, id: Date.now(), active: true };
    const updated = [...alerts, alert];
    setAlerts(updated);
    localStorage.setItem('cv_job_alerts', JSON.stringify(updated));
    setNewAlert({ email: '', keywords: '', frequency: 'daily' });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const toggleAlert = (id) => {
    const updated = alerts.map(a => a.id === id ? { ...a, active: !a.active } : a);
    setAlerts(updated);
    localStorage.setItem('cv_job_alerts', JSON.stringify(updated));
  };

  const deleteAlert = (id) => {
    const updated = alerts.filter(a => a.id !== id);
    setAlerts(updated);
    localStorage.setItem('cv_job_alerts', JSON.stringify(updated));
  };

  return (
    <section id="job-alerts" className="py-20 px-4 bg-midnight-950">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Bell size={48} className="text-accent-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-3">Job Alerts</h2>
          <p className="text-white/70">Get notified when new jobs match your criteria</p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 mb-8">
          <h3 className="text-xl font-semibold text-white mb-6">Create New Alert</h3>
          <form onSubmit={addAlert} className="space-y-4">
            <div>
              <label className="block text-white/70 text-sm mb-2">Email Address</label>
              <input
                type="email"
                value={newAlert.email}
                onChange={(e) => setNewAlert({ ...newAlert, email: e.target.value })}
                className="w-full bg-white/5 border border-white/20 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-2">Keywords (e.g., Civil Engineer, Delhi)</label>
              <input
                type="text"
                value={newAlert.keywords}
                onChange={(e) => setNewAlert({ ...newAlert, keywords: e.target.value })}
                className="w-full bg-white/5 border border-white/20 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400"
                placeholder="Civil Engineering, Computer Science"
                required
              />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-2">Frequency</label>
              <select
                value={newAlert.frequency}
                onChange={(e) => setNewAlert({ ...newAlert, frequency: e.target.value })}
                className="w-full bg-white/5 border border-white/20 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400"
              >
                <option value="instant" className="text-midnight-900">Instant</option>
                <option value="daily" className="text-midnight-900">Daily Digest</option>
                <option value="weekly" className="text-midnight-900">Weekly Summary</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-accent-500 hover:bg-accent-600 text-midnight-950 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <Bell size={20} />
              Create Alert
            </button>
          </form>
          {showSuccess && (
            <div className="mt-4 bg-green-500/20 border border-green-400/30 rounded-xl p-4 flex items-center gap-3">
              <CheckCircle className="text-green-400" size={24} />
              <p className="text-green-200">Alert created successfully!</p>
            </div>
          )}
        </div>

        {alerts.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">Your Alerts ({alerts.length})</h3>
            {alerts.map((alert) => (
              <div key={alert.id} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Mail size={20} className="text-primary-400" />
                      <span className="text-white font-semibold">{alert.email}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${alert.active ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                        {alert.active ? 'Active' : 'Paused'}
                      </span>
                    </div>
                    <p className="text-white/70 text-sm mb-1">Keywords: {alert.keywords}</p>
                    <p className="text-white/60 text-xs">Frequency: {alert.frequency}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleAlert(alert.id)}
                      className="bg-primary-500/20 hover:bg-primary-500/30 text-primary-200 px-4 py-2 rounded-lg text-sm transition-colors"
                    >
                      {alert.active ? 'Pause' : 'Resume'}
                    </button>
                    <button
                      onClick={() => deleteAlert(alert.id)}
                      className="bg-red-500/20 hover:bg-red-500/30 text-red-300 px-4 py-2 rounded-lg text-sm transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default JobAlerts;
