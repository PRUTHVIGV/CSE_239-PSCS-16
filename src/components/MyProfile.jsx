import React, { useState } from 'react';
import { User, FileText, Briefcase, Award, Edit2, Trash2, Upload } from 'lucide-react';
import { parseResume } from '../services/resumeParser';

const MyProfile = ({ onResumeUpdate }) => {
  const currentUser = JSON.parse(localStorage.getItem('cv_user') || '{}');
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem('cv_resume_data');
    return saved ? JSON.parse(saved) : null;
  });
  const [uploading, setUploading] = useState(false);

  const handleResumeUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploading(true);
      try {
        const data = await parseResume(file);
        const resumeInfo = {
          ...data,
          fileName: file.name,
          uploadedAt: new Date().toLocaleString()
        };
        setResumeData(resumeInfo);
        localStorage.setItem('cv_resume_data', JSON.stringify(resumeInfo));
        if (onResumeUpdate) onResumeUpdate(data);
      } catch (error) {
        alert('Error processing resume');
      } finally {
        setUploading(false);
      }
    }
  };

  const deleteResume = () => {
    if (confirm('Are you sure you want to delete your resume?')) {
      setResumeData(null);
      localStorage.removeItem('cv_resume_data');
    }
  };

  return (
    <section id="my-profile" className="py-20 px-4 bg-midnight-950">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <User size={48} className="text-accent-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-3">My Profile</h2>
          <p className="text-white/70">Manage your profile and resume</p>
        </div>

        {/* User Info */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-accent-500 rounded-full flex items-center justify-center text-3xl font-bold text-midnight-950">
              {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : currentUser.email.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">{currentUser.name || 'User'}</h3>
              <p className="text-white/70">{currentUser.email}</p>
            </div>
          </div>
        </div>

        {/* Resume Section */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <FileText size={24} />
              My Resume
            </h3>
            {resumeData && (
              <button
                onClick={deleteResume}
                className="bg-red-500/20 hover:bg-red-500/30 text-red-300 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
              >
                <Trash2 size={16} />
                Delete
              </button>
            )}
          </div>

          {resumeData ? (
            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-white font-semibold mb-1">📄 {resumeData.fileName}</p>
                    <p className="text-white/60 text-sm">Uploaded: {resumeData.uploadedAt}</p>
                  </div>
                  <div className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm font-medium">
                    Score: {Math.min(95, 60 + (resumeData.skills.length * 5))}/100
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-white/60 text-sm mb-2">Education</p>
                    <p className="text-white font-semibold">{resumeData.education}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-white/60 text-sm mb-2">Specialization</p>
                    <p className="text-white font-semibold">{resumeData.specialization || 'General'}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-white/60 text-sm mb-2">Experience</p>
                    <p className="text-white font-semibold">{resumeData.experience} years</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-white/60 text-sm mb-2">Skills Detected</p>
                    <p className="text-white font-semibold">{resumeData.skills.length} skills</p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-white/60 text-sm mb-2">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map((skill, idx) => (
                      <span key={idx} className="bg-primary-500/20 text-primary-200 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <input
                  type="file"
                  id="resume-reupload"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleResumeUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={uploading}
                />
                <label
                  htmlFor="resume-reupload"
                  className="w-full bg-accent-500 hover:bg-accent-600 text-midnight-950 py-3 rounded-xl font-semibold cursor-pointer flex items-center justify-center gap-2 transition-colors"
                >
                  <Upload size={20} />
                  {uploading ? 'Uploading...' : 'Upload New Resume'}
                </label>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <FileText size={64} className="text-white/30 mx-auto mb-4" />
              <p className="text-white/70 mb-6">No resume uploaded yet</p>
              <div className="relative inline-block">
                <input
                  type="file"
                  id="resume-upload-profile"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleResumeUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={uploading}
                />
                <label
                  htmlFor="resume-upload-profile"
                  className="bg-accent-500 hover:bg-accent-600 text-midnight-950 px-8 py-3 rounded-xl font-semibold cursor-pointer inline-flex items-center gap-2 transition-colors"
                >
                  <Upload size={20} />
                  {uploading ? 'Uploading...' : 'Upload Resume'}
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MyProfile;
