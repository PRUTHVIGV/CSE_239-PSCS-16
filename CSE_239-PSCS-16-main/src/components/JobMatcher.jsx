import React, { useState, useEffect } from 'react';
import { Search, MapPin, DollarSign, TrendingUp, RefreshCw } from 'lucide-react';
import { fetchPGRKAMJobs } from '../services/pgrkamaApi';
import { matchJobsToResume } from '../services/resumeParser';

const SPECIALIZATION_KEYWORDS = {
  civil: ['civil', 'engineer', 'pwd', 'public works', 'construction', 'infrastructure', 'building', 'structural'],
  'civil engineering': ['civil', 'engineer', 'pwd', 'public works', 'construction', 'infrastructure', 'building', 'structural'],
  cse: ['computer', 'cs', 'cse', 'it', 'software', 'programming', 'developer', 'information technology', 'computer science'],
  'computer science': ['computer', 'cs', 'cse', 'it', 'software', 'programming', 'developer', 'information technology'],
  computer: ['computer', 'cs', 'cse', 'it', 'software', 'programming', 'developer', 'information technology'],
  mechanical: ['mechanical', 'engineer', 'vehicle', 'automobile', 'manufacturing', 'production', 'industrial'],
  'mechanical engineering': ['mechanical', 'engineer', 'vehicle', 'automobile', 'manufacturing', 'production', 'industrial'],
  electrical: ['electrical', 'engineer', 'power', 'electricity', 'transmission', 'distribution'],
  'electrical engineering': ['electrical', 'engineer', 'power', 'electricity', 'transmission', 'distribution'],
  ece: ['electronics', 'ece', 'communication', 'telecommunication', 'signal', 'circuit', 'electronics engineering'],
  electronics: ['electronics', 'ece', 'communication', 'telecommunication', 'signal', 'circuit'],
  'electronics engineering': ['electronics', 'ece', 'communication', 'telecommunication', 'signal', 'circuit'],
  chemical: ['chemical', 'engineer', 'chemistry', 'process', 'petroleum'],
  'chemical engineering': ['chemical', 'engineer', 'chemistry', 'process', 'petroleum'],
  biotechnology: ['biotechnology', 'biotech', 'bio', 'biology', 'genetics'],
  biomedical: ['biomedical', 'bio', 'medical', 'healthcare', 'biotechnology'],
  aerospace: ['aerospace', 'aviation', 'aircraft', 'aeronautical'],
  agriculture: ['agriculture', 'agricultural', 'farming', 'crop', 'irrigation'],
  'agricultural engineering': ['agriculture', 'agricultural', 'farming', 'crop', 'irrigation', 'engineer'],
  mining: ['mining', 'geology', 'geophysics', 'mineral'],
  metallurgical: ['metallurgical', 'metallurgy', 'metal', 'steel'],
  environmental: ['environmental', 'ecology', 'pollution', 'waste management'],
  police: ['police', 'sub inspector', 'constable', 'law enforcement'],
  administration: ['administration', 'officer', 'collector', 'secretariat', 'assistant section'],
  'public administration': ['administration', 'officer', 'collector', 'secretariat', 'assistant section', 'public'],
  finance: ['finance', 'accountant', 'accounts', 'financial', 'revenue'],
  nursing: ['nurse', 'nursing', 'healthcare', 'medical'],
  teacher: ['teacher', 'tgt', 'pgt', 'education', 'teaching'],
  law: ['law', 'legal', 'advocate', 'judge', 'court'],
  commerce: ['commerce', 'accounting', 'business', 'finance', 'economics'],
  cyber: ['cyber', 'cybersecurity', 'security', 'information security', 'network security', 'infosec']
};

const DEGREE_KEYWORDS = {
  btech: ['engineering', 'b.e', 'btech', 'computer', 'mechanical', 'electronics'],
  mtech: ['engineering', 'research', 'm.tech', 'post graduate'],
  bca: ['computer', 'software', 'it', 'programming'],
  mca: ['computer', 'software', 'it', 'programming', 'systems'],
  bsc: ['science', 'research', 'laboratory', 'technical'],
  msc: ['science', 'research', 'laboratory', 'teaching'],
  ba: ['arts', 'administration', 'public policy', 'upsc', 'civil services'],
  ma: ['arts', 'administration', 'public policy', 'education'],
  bcom: ['finance', 'commerce', 'account', 'banking'],
  mcom: ['finance', 'commerce', 'account', 'auditing'],
  diploma: ['technician', 'junior engineer', 'mechanic', 'technical']
};

const JobMatcher = ({ resumeData, onTrackJob, onStartPrep }) => {
  const [formData, setFormData] = useState({
    degree: '',
    skills: '',
    location: ''
  });
  const [showResults, setShowResults] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [allJobs, setAllJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState(() => {
    const saved = localStorage.getItem('cv_saved_jobs');
    return saved ? JSON.parse(saved) : [];
  });
  const [sortBy, setSortBy] = useState('match');

  const getKeywordsForSpecialization = (specialization, degree) => {
    const normalizedSpec = specialization?.toLowerCase().trim();
    let keywords = [];

    if (normalizedSpec && normalizedSpec.length > 0) {
      keywords = [normalizedSpec];

      if (SPECIALIZATION_KEYWORDS[normalizedSpec]) {
        keywords = [...keywords, ...SPECIALIZATION_KEYWORDS[normalizedSpec]];
      } else {
        for (const [key, values] of Object.entries(SPECIALIZATION_KEYWORDS)) {
          if (
            normalizedSpec.includes(key) ||
            key.includes(normalizedSpec) ||
            normalizedSpec === key.substring(0, normalizedSpec.length) ||
            key === normalizedSpec.substring(0, key.length)
          ) {
            keywords = [...keywords, ...values];
            break;
          }
        }
      }
    }

    if (degree && DEGREE_KEYWORDS[degree]) {
      keywords = [...keywords, ...DEGREE_KEYWORDS[degree]];
    }

    return Array.from(new Set(keywords.map((keyword) => keyword.toLowerCase().trim()))).filter(Boolean);
  };

  const extendJobResults = (currentJobs, jobPool, specialization, degree, minUniqueCompanies = 6) => {
    if (!specialization && !degree) return currentJobs;

    const keywords = getKeywordsForSpecialization(specialization, degree);
    if (currentJobs.length >= minUniqueCompanies) {
      return currentJobs;
    }

    const seenIds = new Set(currentJobs.map((job) => job.id));
    const seenCompanies = new Set(
      currentJobs
        .map((job) => (job && (job.company || job.source || job.id || '').trim()))
        .filter(Boolean)
    );

    const relevantAdditions = [];
    jobPool.forEach((job) => {
      if (seenCompanies.size >= minUniqueCompanies) {
        return;
      }
      if (!job || seenIds.has(job.id)) {
        return;
      }
      const companyKey = (job.company || job.source || job.id || '').trim();
      if (!companyKey || seenCompanies.has(companyKey)) {
        return;
      }
      const jobText = `${job.title || ''} ${companyKey} ${(job.skills || []).join(' ')}`.toLowerCase();
      const isRelevant = keywords.some((keyword) => jobText.includes(keyword));
      if (isRelevant) {
        seenIds.add(job.id);
        seenCompanies.add(companyKey);
        relevantAdditions.push(job);
      }
    });

    const combined = [...currentJobs, ...relevantAdditions];

    if (seenCompanies.size >= minUniqueCompanies || combined.length >= minUniqueCompanies) {
      return combined;
    }

    const fallbackAdditions = [];
    jobPool.forEach((job) => {
      if (seenCompanies.size >= minUniqueCompanies || combined.length + fallbackAdditions.length >= minUniqueCompanies) {
        return;
      }
      if (!job || seenIds.has(job.id)) {
        return;
      }
      const companyKey = (job.company || job.source || job.id || '').trim();
      if (!companyKey || seenCompanies.has(companyKey)) {
        return;
      }
      seenIds.add(job.id);
      seenCompanies.add(companyKey);
      fallbackAdditions.push(job);
    });

    return [...combined, ...fallbackAdditions];
  };

  useEffect(() => {
    if (resumeData) {
      loadPGRKAMJobs();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (resumeData) {
      setFormData({
        degree: resumeData.degree || '',
        skills: resumeData.specialization || resumeData.skills.join(', ') || '',
        location: formData.location || ''
      });
      
      if (allJobs.length > 0) {
        const matchedJobs = matchJobsToResume(resumeData, allJobs);
        setJobs(matchedJobs);
        setShowResults(true);
      } else {
        loadPGRKAMJobs();
      }
    }
  }, [resumeData]);
  
  useEffect(() => {
    if (resumeData && allJobs.length > 0) {
      const matchedJobs = matchJobsToResume(resumeData, allJobs);
      setJobs(matchedJobs);
      setShowResults(true);
    }
  }, [allJobs]);

  const mergeJobLists = (...lists) => {
    const jobMap = new Map();
    lists.flat().forEach((job) => {
      if (job && job.id && !jobMap.has(job.id)) {
        jobMap.set(job.id, job);
      }
    });
    return Array.from(jobMap.values());
  };

  const filterJobsByLocation = (jobs, location) => {
    if (!location || location === 'All') return jobs;
    const normalizedLocation = location.toLowerCase();
    const locationMatches = jobs.filter(
      (job) => job.location && job.location.toLowerCase().includes(normalizedLocation)
    );

    if (locationMatches.length >= 3) {
      return locationMatches;
    }

    const remaining = jobs.filter((job) => !locationMatches.includes(job));
    return [...locationMatches, ...remaining];
  };

  const loadPGRKAMJobs = async () => {
    setLoading(true);
    try {
      const location = formData.location === 'All' ? '' : formData.location;
      const locationJobs = await fetchPGRKAMJobs(location);

      let jobPool = [...locationJobs];

      if ((formData.skills && formData.skills.trim() !== '') || formData.degree) {
        const nationwideJobs = await fetchPGRKAMJobs('');
        jobPool = mergeJobLists(locationJobs, nationwideJobs);
      }

      setAllJobs(jobPool);
      
      let filteredJobs = jobPool;
      if (formData.skills.trim() !== '' || formData.degree) {
        filteredJobs = filterJobsBySpecialization(jobPool, formData.skills, formData.degree);
        filteredJobs = extendJobResults(filteredJobs, jobPool, formData.skills, formData.degree);
        filteredJobs = [...filteredJobs].sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
      }

      filteredJobs = filterJobsByLocation(filteredJobs, formData.location);
      
      if (resumeData) {
        const matchedJobs = matchJobsToResume(resumeData, filteredJobs.length > 0 ? filteredJobs : jobPool);
        setJobs(sortJobs(matchedJobs));
      } else {
        setJobs(sortJobs(filteredJobs));
      }
      
      setShowResults(true);
      setLastUpdated(new Date().toLocaleString());
    } catch (error) {
      console.error('Failed to load PGRKAM jobs:', error);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const filterJobsBySpecialization = (jobs, specialization, degree) => {
    if ((!specialization || specialization.trim() === '') && !degree) {
      return jobs;
    }

    const keywords = getKeywordsForSpecialization(specialization, degree);
    if (keywords.length === 0) {
      return jobs;
    }

    return jobs.filter((job) => {
      const jobTitle = (job.title || '').toLowerCase();
      const jobCompany = (job.company || '').toLowerCase();
      const jobSkills = (job.skills || []).join(' ').toLowerCase();
      const jobText = `${jobTitle} ${jobCompany} ${jobSkills}`;

      return keywords.some(
        (keyword) => jobText.includes(keyword) || jobTitle.includes(keyword) || jobSkills.includes(keyword)
      );
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await loadPGRKAMJobs();
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleSaveJob = (job) => {
    setSavedJobs(prev => {
      const isSaved = prev.some(j => j.id === job.id);
      const updated = isSaved ? prev.filter(j => j.id !== job.id) : [...prev, job];
      localStorage.setItem('cv_saved_jobs', JSON.stringify(updated));
      return updated;
    });
  };

  const sortJobs = (jobsList) => {
    const sorted = [...jobsList];
    if (sortBy === 'match') {
      return sorted.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
    } else if (sortBy === 'deadline') {
      return sorted.sort((a, b) => {
        const dateA = new Date(a.applicationDeadline);
        const dateB = new Date(b.applicationDeadline);
        return dateA - dateB;
      });
    }
    return sorted;
  };

  return (
    <section id="job-matcher" className="py-20 px-4 bg-gradient-to-br from-midnight-900 via-midnight-950 to-midnight-900 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-1 rounded-full text-sm font-medium mb-4">
            Live PGRKAM Data
          </span>
          <h2 className="text-3xl font-bold mb-4">Government Job Matcher</h2>
          <p className="text-white/70">Live data from PGRKAM.com - Find government jobs based on your qualifications</p>
          {resumeData && (
            <div className="mt-4 bg-primary-500/20 border border-primary-400/30 rounded-xl p-4">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="text-primary-100 font-semibold">📊 Resume Score: {Math.min(95, 60 + (resumeData.skills.length * 5))}/100</p>
                  <p className="text-white/60 text-sm mt-1">
                    {resumeData.education} • {resumeData.specialization || 'General'} • {resumeData.skills.length} skills detected
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-accent-300 text-sm font-medium">💡 Tip: Add more relevant skills to improve matches</p>
                </div>
              </div>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
            <button
              onClick={loadPGRKAMJobs}
              disabled={loading}
              className="flex items-center gap-2 text-sm bg-primary-500/20 text-primary-100 px-3 py-1 rounded-full hover:bg-primary-500/30 transition-colors"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              {loading ? 'Fetching from PGRKAM…' : 'Refresh Live Data'}
            </button>
            {lastUpdated && (
              <span className="text-xs text-white/60">Last synced: {lastUpdated}</span>
            )}
            <span className="text-xs bg-red-500/20 text-red-200 px-2 py-1 rounded-full">🔴 LIVE</span>
          </div>
        </div>

        {/* Form */}
        {!resumeData && (
          <div className="bg-primary-500/20 border border-primary-400/30 rounded-2xl p-6 mb-8 text-center">
            <p className="text-primary-100 font-medium">📄 Upload your resume in the Quick Actions section below to get personalized job matches!</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div>
              <label htmlFor="degree" className="block text-sm font-medium text-white/70 mb-2">
                Degree/Education
              </label>
              <select
                id="degree"
                value={formData.degree}
                onChange={(e) => handleInputChange('degree', e.target.value)}
                className="w-full border border-white/20 bg-white/5 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400"
                required
              >
                <option value="" className="text-midnight-900">Select degree</option>
                <option value="btech" className="text-midnight-900">B.Tech/B.E.</option>
                <option value="mtech" className="text-midnight-900">M.Tech/M.E.</option>
                <option value="bca" className="text-midnight-900">BCA</option>
                <option value="mca" className="text-midnight-900">MCA</option>
                <option value="bsc" className="text-midnight-900">B.Sc</option>
                <option value="msc" className="text-midnight-900">M.Sc</option>
                <option value="ba" className="text-midnight-900">B.A.</option>
                <option value="ma" className="text-midnight-900">M.A.</option>
                <option value="bcom" className="text-midnight-900">B.Com</option>
                <option value="mcom" className="text-midnight-900">M.Com</option>
              </select>
            </div>

            <div>
              <label htmlFor="skills" className="block text-sm font-medium text-white/70 mb-2">
                Specialization/Skills
              </label>
              <input
                type="text"
                id="skills"
                value={formData.skills}
                onChange={(e) => handleInputChange('skills', e.target.value)}
                placeholder="Civil Engineering, Public Administration, Finance"
                className="w-full border border-white/20 bg-white/5 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400 placeholder:text-white/40"
                required
              />
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-white/70 mb-2">
                Preferred Location
              </label>
              <select
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="w-full border border-white/20 bg-white/5 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400"
                required
              >
                <option value="" className="text-midnight-900">Select location</option>
                <option value="Mumbai" className="text-midnight-900">Mumbai, Maharashtra</option>
                <option value="Delhi" className="text-midnight-900">Delhi / New Delhi</option>
                <option value="Hyderabad" className="text-midnight-900">Hyderabad, Telangana</option>
                <option value="Bangalore" className="text-midnight-900">Bangalore, Karnataka</option>
                <option value="Chennai" className="text-midnight-900">Chennai, Tamil Nadu</option>
                <option value="Kolkata" className="text-midnight-900">Kolkata, West Bengal</option>
                <option value="Pune" className="text-midnight-900">Pune, Maharashtra</option>
                <option value="Ahmedabad" className="text-midnight-900">Ahmedabad, Gujarat</option>
                <option value="Jaipur" className="text-midnight-900">Jaipur, Rajasthan</option>
                <option value="All" className="text-midnight-900">All Locations</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-accent-500 text-midnight-950 py-3 rounded-xl font-semibold hover:bg-accent-400 transition-colors flex items-center justify-center gap-2"
          >
            <Search size={20} />
            Find Matching Jobs
          </button>
        </form>

        {/* Results */}
        {resumeData && showResults && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">
                {jobs.length > 0 ? `${jobs.length} Government Job Matches` : 'No Jobs Found'}
                {resumeData && <span className="text-sm text-primary-200 ml-2">(Based on your resume)</span>}
              </h3>
              {jobs.length > 0 && (
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setJobs(sortJobs(jobs));
                  }}
                  className="bg-white/10 border border-white/20 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                >
                  <option value="match" className="text-midnight-900">Sort by Match</option>
                  <option value="deadline" className="text-midnight-900">Sort by Deadline</option>
                </select>
              )}
            </div>
            {loading && (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-400"></div>
                <p className="text-white/70 mt-4">Finding best matches for you...</p>
              </div>
            )}
            {!loading && jobs.length > 0 ? sortJobs(jobs).map((job) => {
              const isSaved = savedJobs.some(j => j.id === job.id);
              return (
              <div key={job.id} className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6 relative">
                <button
                  onClick={() => toggleSaveJob(job)}
                  className="absolute top-4 right-4 text-2xl hover:scale-110 transition-transform"
                  title={isSaved ? 'Remove from saved' : 'Save job'}
                >
                  {isSaved ? '❤️' : '🤍'}
                </button>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-lg font-semibold">{job.title}</h4>
                      <span className="bg-primary-500/20 text-primary-100 px-2 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                        <TrendingUp size={14} />
                        {job.matchScore}% match
                      </span>
                    </div>
                    <p className="text-white/70 mb-2">{job.company}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-white/60">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign size={14} />
                        {job.salary}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs mt-2 text-white/60">
                      <span className="text-accent-200">Exam: {job.examDate}</span>
                      <span className="text-primary-200">Apply by: {job.applicationDeadline}</span>
                      {job.isLive && <span className="bg-primary-500/20 text-primary-100 px-2 py-1 rounded-full">🔴 Live from PGRKAM</span>}
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {job.skills.map((skill, idx) => (
                        <span key={idx} className="bg-white/10 text-white px-2 py-1 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <a 
                      href={job.applicationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary-500 text-midnight-950 px-6 py-2 rounded-xl hover:bg-primary-400 transition-colors whitespace-nowrap text-center"
                    >
                      Apply Now
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        if (onTrackJob) onTrackJob(job);
                      }}
                      className="bg-white/10 text-white px-6 py-2 rounded-xl hover:bg-white/20 transition-colors whitespace-nowrap text-xs"
                    >
                      Save to Tracker
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (onStartPrep) onStartPrep(job);
                      }}
                      className="bg-accent-500 text-midnight-950 px-6 py-2 rounded-xl hover:bg-accent-400 transition-colors whitespace-nowrap text-xs"
                    >
                      Build Prep Plan
                    </button>
                  </div>
                </div>
              </div>
            )}) : !loading && (
              <div className="text-center py-8 text-white/50">
                <p>No matching jobs found. Try different filters or upload a different resume.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default JobMatcher;