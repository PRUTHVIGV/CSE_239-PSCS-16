import React from 'react';
import { Users, LogOut } from 'lucide-react';

const AdminPanel = ({ onLogout }) => {
  const currentUser = JSON.parse(localStorage.getItem('cv_user') || '{}');

  return (
    <div className="fixed top-4 right-4 bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-4 z-50">
      <div className="flex items-center gap-3">
        <Users size={20} className="text-primary-400" />
        <div className="text-sm">
          <div className="text-white font-semibold">{currentUser.name || currentUser.email}</div>
          <div className="text-white/60 text-xs">{currentUser.email}</div>
        </div>
        <button
          onClick={onLogout}
          className="ml-4 bg-red-500/20 hover:bg-red-500/30 text-red-200 p-2 rounded-lg transition-colors"
          title="Logout"
        >
          <LogOut size={16} />
        </button>
      </div>
    </div>
  );
};

export default AdminPanel;
