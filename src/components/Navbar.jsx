import React, { useState } from 'react';
import { Menu, X, Home, Briefcase, Bell, BookOpen, Award, User, UserCircle } from 'lucide-react';

const Navbar = ({ onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem('cv_user') || '{}');

  const navItems = [
    { icon: Home, label: 'Home', href: '#' },
    { icon: Briefcase, label: 'Jobs', href: '#job-matcher' },
    { icon: Bell, label: 'Alerts', href: '#job-alerts' },
    { icon: BookOpen, label: 'Interview Prep', href: '#interview-prep' },
    { icon: UserCircle, label: 'Profile', href: '#my-profile' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-midnight-950/95 backdrop-blur-lg border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-bold text-white">CarrerVault</div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
              >
                <item.icon size={18} />
                {item.label}
              </a>
            ))}
            <button
              onClick={onLogout}
              className="ml-4 bg-red-500/20 hover:bg-red-500/30 text-red-200 px-4 py-2 rounded-lg transition-colors text-sm"
            >
              Logout
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 text-white/70 hover:text-white py-2 transition-colors"
              >
                <item.icon size={18} />
                {item.label}
              </a>
            ))}
            <div className="pt-4 border-t border-white/10">
              <div className="text-sm text-white/70 mb-2">{currentUser.name || currentUser.email}</div>
              <button
                onClick={onLogout}
                className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-200 px-4 py-2 rounded-lg transition-colors text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
