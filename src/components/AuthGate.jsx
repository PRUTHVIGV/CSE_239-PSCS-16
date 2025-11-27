import React, { useEffect, useState } from 'react';

const inputBase = "w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent";

const AuthGate = ({ onAuthenticated }) => {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const existing = localStorage.getItem('cv_auth_user');
      if (existing) {
        onAuthenticated();
      }
    } catch (error) {
      console.error('Error checking auth:', error);
    }
  }, [onAuthenticated]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password || (mode === 'signup' && !name)) {
      setError('Please fill in all required fields.');
      return;
    }

    // Naive client-only auth for demo purposes
    try {
      const user = { name: mode === 'signup' ? name : email.split('@')[0], email };
      localStorage.setItem('cv_auth_user', JSON.stringify(user));
      onAuthenticated();
    } catch (error) {
      setError('Failed to save authentication. Please try again.');
      console.error('Auth error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white relative overflow-hidden flex items-center justify-center px-4">
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary-200 opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-200 opacity-40 blur-3xl" />
      <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-2xl shadow-2xl p-8 border relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-3 py-1 rounded-full mb-3 text-sm font-medium">Secure Access</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">CarrerVault</h1>
          <p className="text-gray-600">{mode === 'login' ? 'Sign in to continue your preparation.' : 'Create your account to get started.'}</p>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            className={`flex-1 py-2 rounded-lg font-semibold ${mode === 'login' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700'}`}
            onClick={() => setMode('login')}
          >
            Log In
          </button>
          <button
            className={`flex-1 py-2 rounded-lg font-semibold ${mode === 'signup' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700'}`}
            onClick={() => setMode('signup')}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                className={inputBase}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              className={inputBase}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              className={inputBase}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button type="submit" className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
            {mode === 'login' ? 'Log In' : 'Create Account'}
          </button>

          {mode === 'login' && (
            <button
              type="button"
              className="w-full mt-2 text-sm text-gray-600 hover:text-gray-800"
              onClick={() => setMode('signup')}
            >
              Don't have an account? Sign up
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default AuthGate;


