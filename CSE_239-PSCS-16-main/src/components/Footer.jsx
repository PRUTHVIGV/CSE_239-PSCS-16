import React from 'react';
import { Github, ExternalLink, Shield, Users, Target } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-midnight-950 text-white py-16 px-4 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">CarrerVault</h3>
            <p className="text-white/70 mb-6 leading-relaxed">
              Your Government Job Guide - Helping students find and apply for government 
              positions with personalized recommendations, exam preparation, and PGRKAM integration.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="GitHub Repository"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="PGRKAM Link"
              >
                <ExternalLink size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3 text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accessibility</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-3 text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Feedback</a></li>
            </ul>
          </div>
        </div>

        {/* SDG & Partners */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* SDG Icons */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-white/60">Supporting:</span>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent-500 text-midnight-950 rounded-full flex items-center justify-center font-bold text-sm">
                  8
                </div>
                <span className="text-sm text-white/70">UN SDG-8: Decent Work</span>
              </div>
            </div>

            {/* Partner Logos */}
            <div className="flex items-center gap-6">
              <span className="text-sm text-white/60">Verified by:</span>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
                <Shield size={16} className="text-accent-400" />
                <span className="text-sm font-medium">PGRKAM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">
              © {currentYear} CarrerVault. All rights reserved. Built for academic research and social impact.
            </p>
            <div className="flex items-center gap-6 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <Users size={14} />
                Academic Project
              </span>
              <span className="flex items-center gap-2">
                <Target size={14} />
                SDG Aligned
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;