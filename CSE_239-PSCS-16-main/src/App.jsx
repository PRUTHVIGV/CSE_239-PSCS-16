import React, { useEffect, useRef, useState } from 'react';
import Hero from './components/Hero';
import ChatWidget from './components/ChatWidget';
import JobMatcher from './components/JobMatcher';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import SDGSection from './components/SDGSection';
import QuickActions from './components/QuickActions';
import AboutTeam from './components/AboutTeam';
import Footer from './components/Footer';
import CustomTranslate from './components/CustomTranslate';
import ApplicationTracker from './components/ApplicationTracker';
import Login from './components/Login';
import Signup from './components/Signup';
import Navbar from './components/Navbar';
import SavedJobs from './components/SavedJobs';
import JobAlerts from './components/JobAlerts';
import InterviewPrep from './components/InterviewPrep';
import SuccessStories from './components/SuccessStories';
import ResourceLibrary from './components/ResourceLibrary';
import MyProfile from './components/MyProfile';
import { degrees } from './data/mockData';

function App() {
  const chatWidgetRef = useRef(null);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('cv_user') !== null;
  });
  const [showSignup, setShowSignup] = useState(false);
  const [resumeData, setResumeData] = useState(null);
  const [trackedJobs, setTrackedJobs] = useState(() => {
    try {
      const stored = localStorage.getItem('cv_tracked_jobs');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return [];
    }
  });
  const [savedPlans, setSavedPlans] = useState(() => {
    try {
      const stored = localStorage.getItem('cv_saved_plans');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return [];
    }
  });

  const handleOpenChat = () => {
    if (chatWidgetRef.current) {
      chatWidgetRef.current.openChat();
    }
  };

  const handleLogin = (credentials) => {
    localStorage.setItem('cv_user', JSON.stringify(credentials));
    setIsAuthenticated(true);
  };

  const handleSignup = (userData) => {
    localStorage.setItem('cv_user', JSON.stringify(userData));
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('cv_user');
    setIsAuthenticated(false);
  };

  const handleResumeUploaded = (data) => {
    setResumeData(data);
  };

  useEffect(() => {
    localStorage.setItem('cv_tracked_jobs', JSON.stringify(trackedJobs));
  }, [trackedJobs]);

  useEffect(() => {
    localStorage.setItem('cv_saved_plans', JSON.stringify(savedPlans));
  }, [savedPlans]);



  const handleTrackJob = (job) => {
    setTrackedJobs((prev) => {
      if (prev.some((item) => item.id === job.id)) return prev;
      return [
        ...prev,
        {
          ...job,
          status: 'Planning',
          notes: '',
          reminder: false
        }
      ];
    });
  };

  const handleUpdateJob = (jobId, updates) => {
    setTrackedJobs((prev) =>
      prev.map((job) => (job.id === jobId ? { ...job, ...updates } : job))
    );
  };

  const handleRemoveJob = (jobId) => {
    setTrackedJobs((prev) => prev.filter((job) => job.id !== jobId));
  };

  const handleRemovePlan = (planId) => {
    setSavedPlans((prev) => prev.filter((plan) => plan.id !== planId));
  };

  const handleAddManualJob = (job) => {
    setTrackedJobs((prev) => [
      ...prev,
      {
        ...job,
        reminder: false,
        notes: job.notes || ''
      }
    ]);
  };

  if (!isAuthenticated) {
    return showSignup ? (
      <Signup onSignup={handleSignup} onSwitchToLogin={() => setShowSignup(false)} />
    ) : (
      <Login onLogin={handleLogin} onSwitchToSignup={() => setShowSignup(true)} />
    );
  }

  return (
    <div className="min-h-screen bg-midnight-950 text-white/90">
      <Navbar onLogout={handleLogout} />
      <CustomTranslate />
      <div className="pt-16">
      
      {/* Main Content */}
      <main>
        <Hero onOpenChat={handleOpenChat} />
        <MyProfile onResumeUpdate={handleResumeUploaded} />
        <JobMatcher
          resumeData={resumeData}
          onTrackJob={handleTrackJob}
        />
        <HowItWorks />
        <Features />
        <QuickActions onResumeUploaded={handleResumeUploaded} />
        <SavedJobs />
        <JobAlerts />
        <InterviewPrep />
        <ResourceLibrary />
        <SuccessStories />
        <SDGSection />
        <AboutTeam />
        <ApplicationTracker
          jobs={trackedJobs}
          plans={savedPlans}
          onAddJob={handleAddManualJob}
          onUpdateJob={handleUpdateJob}
          onRemoveJob={handleRemoveJob}
          onRemovePlan={handleRemovePlan}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Chat Widget */}
      <ChatWidget ref={chatWidgetRef} />
      </div>
    </div>
  );
}

export default App;