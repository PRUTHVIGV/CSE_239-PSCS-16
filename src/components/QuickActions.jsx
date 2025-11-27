import React, { useState } from 'react';
import { Upload, FileText, Bell, CheckCircle } from 'lucide-react';
import { parseResume } from '../services/resumeParser';

const QuickActions = ({ onResumeUploaded }) => {
  const [uploadedResume, setUploadedResume] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleResumeUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileType = file.type;
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      
      if (validTypes.includes(fileType)) {
        setUploading(true);
        try {
          const resumeData = await parseResume(file);
          setUploadedResume({ file: file.name, data: resumeData });
          if (onResumeUploaded) {
            onResumeUploaded(resumeData);
          }
          
          setTimeout(() => {
            const jobMatcher = document.getElementById('job-matcher');
            if (jobMatcher) {
              jobMatcher.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 500);
        } catch (error) {
          console.error('Resume parsing error:', error);
          alert('Error processing resume. Please try again with a different format.');
        } finally {
          setUploading(false);
        }
      } else {
        alert('Please upload PDF, DOC, or TXT files.');
      }
    }
  };



  return (
    <section className="py-20 px-4 bg-gradient-to-br from-midnight-950 via-midnight-900 to-midnight-800 text-white" id="quick-actions">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-1 rounded-full text-sm font-medium mb-4">
            <Upload size={14} /> Ready. Prepare. Apply.
          </span>
          <h2 className="text-3xl font-bold mb-3">Quick Actions</h2>
          <p className="text-white/70">Take the next step in your public service journey</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Upload Resume */}
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:border-white/20 transition-colors">
            <div className="w-16 h-16 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Upload size={28} className="text-primary-200" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Upload Resume</h3>
            <p className="text-white/70 mb-6">Get personalized job matches based on your qualifications.</p>
            {uploadedResume ? (
              <div className="bg-primary-500/20 text-primary-100 px-6 py-4 rounded-xl font-medium">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle size={24} />
                  <div className="text-left flex-1">
                    <div className="font-semibold">Resume Uploaded</div>
                    <div className="text-sm text-white/70">{uploadedResume.file}</div>
                  </div>
                </div>
                {uploadedResume.data && (
                  <div className="text-xs text-white/60 mt-2 text-left">
                    {uploadedResume.data.education && <div>• {uploadedResume.data.education}</div>}
                    {uploadedResume.data.specialization && <div>• {uploadedResume.data.specialization}</div>}
                    {uploadedResume.data.skills.length > 0 && <div>• {uploadedResume.data.skills.slice(0, 3).join(', ')}</div>}
                  </div>
                )}
              </div>
            ) : (
              <div className="relative">
                <input
                  type="file"
                  id="resume-upload"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleResumeUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={uploading}
                />
                <label
                  htmlFor="resume-upload"
                  className={`px-6 py-3 rounded-xl font-semibold cursor-pointer inline-flex items-center justify-center gap-2 transition-all ${
                    uploading 
                      ? 'bg-white/20 text-white/60 cursor-not-allowed' 
                      : 'bg-primary-500 text-midnight-950 hover:bg-primary-400'
                  }`}
                >
                  <Upload size={16} />
                  {uploading ? 'Analyzing Resume…' : 'Choose File'}
                </label>
              </div>
            )}
          </div>

          {/* Interview Preparation */}
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:border-white/20 transition-colors">
            <div className="w-16 h-16 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText size={28} className="text-primary-200" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Interview Preparation</h3>
            <p className="text-white/70 mb-6">Access mock interviews, tips, and expert guidance.</p>
            <a
              href="#interview-prep"
              className="inline-flex items-center justify-center bg-accent-500 text-midnight-950 px-6 py-3 rounded-xl hover:bg-accent-400 transition-colors font-semibold shadow-glow"
            >
              Start Prep
            </a>
          </div>

          {/* Job Alerts */}
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:border-white/20 transition-colors">
            <div className="w-16 h-16 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bell size={28} className="text-primary-200" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Job Alerts</h3>
            <p className="text-white/70 mb-6">Get notified about new job openings matching your profile.</p>
            <a
              href="#job-alerts"
              className="inline-flex items-center justify-center bg-primary-500 text-midnight-950 px-6 py-3 rounded-xl hover:bg-primary-400 transition-colors font-semibold"
            >
              Setup Alerts
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickActions;