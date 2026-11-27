import React, { useState } from 'react';
import { FormError } from '../components/FormError';

interface AuthScreenProps {
  onLogin: (username: string) => void;
}

const UserSilhouetteIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="w-4 h-4 text-white"
  >
    <path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5zm0 2c-4.418 0-8 2.239-8 5v2h16v-2c0-2.761-3.582-5-8-5z" />
  </svg>
);

const PadlockIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="w-4 h-4 text-white"
  >
    <path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zm-7-2a2 2 0 1 1 4 0v2h-4V7zm3 8.73V18h-2v-2.27a1.75 1.75 0 1 1 2 0z" />
  </svg>
);

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const switchMode = (nextMode: 'login' | 'register') => {
    setErrorMessage(null);
    setConfirmPassword('');
    setPassword('');
    setMode(nextMode);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (mode === 'register') {
      const trimmedUser = username.trim() || 'manager';
      if (password && confirmPassword && password !== confirmPassword) {
        setErrorMessage('Passwords do not match.');
        return;
      }
      onLogin(trimmedUser);
      return;
    }

    const resolvedUser = username.trim() || 'manager';
    onLogin(resolvedUser);
  };

  const headingText = mode === 'login' ? 'MEMBER LOGIN' : 'REGISTER';
  const submitLabel = mode === 'login' ? 'LOGIN' : 'CREATE ACCOUNT';

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Full-Screen Layered Radial Gradient (#8A3B12 base with warm cream-gold, amber-sienna, and taupe-umber glows) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#8A3B12]"
        style={{
          backgroundColor: '#8A3B12',
          backgroundImage: [
            'radial-gradient(circle at 20% 20%, rgba(235, 224, 195, 0.85) 0%, transparent 55%)',
            'radial-gradient(circle at 75% 30%, rgba(168, 92, 42, 0.9) 0%, transparent 60%)',
            'radial-gradient(circle at 50% 85%, rgba(112, 92, 72, 0.85) 0%, transparent 65%)',
          ].join(', '),
        }}
      />

      {/* Centered Logo + Card */}
      <div className="relative z-10 w-full max-w-[380px] mx-auto flex flex-col items-center drop-shadow-[0_18px_35px_rgba(0,0,0,0.16)]">
        <div className="mb-5 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white overflow-hidden shadow-lg flex items-center justify-center shrink-0">
          <img
            src="./assets/aistudio/image_ad50d4bb.png"
            alt="Saw2Sale logo"
            className="w-full h-full object-cover scale-[1.24]"
          />
        </div>

        {/* Main Login Card */}
        <div className="login-card-surface w-full h-auto flex flex-col gap-4 bg-white/80 backdrop-blur-md rounded-xl p-6 sm:p-8">
          <h1 className="text-base sm:text-lg uppercase tracking-widest text-gray-700 font-medium text-center">
            {headingText}
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            {/* Username Split Icon Box */}
            <div className="flex w-full h-11 rounded-[2px] overflow-hidden">
              <div className="w-11 h-11 bg-[#757882] flex items-center justify-center shrink-0">
                <UserSilhouetteIcon />
              </div>
              <input
                id="login-username"
                type="text"
                autoComplete="username"
                aria-label="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                className="login-split-input flex-1 min-w-0 h-11 bg-[#4A4D57] px-3.5 text-sm text-white placeholder:text-gray-300 border-0 focus:outline-none"
              />
            </div>

            {/* Password Split Icon Box */}
            <div className="flex w-full h-11 rounded-[2px] overflow-hidden">
              <div className="w-11 h-11 bg-[#757882] flex items-center justify-center shrink-0">
                <PadlockIcon />
              </div>
              <input
                id="login-password"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                aria-label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="login-split-input flex-1 min-w-0 h-11 bg-[#4A4D57] px-3.5 text-sm text-white placeholder:text-gray-300 border-0 focus:outline-none"
              />
            </div>

            {mode === 'register' && (
              <div className="flex w-full h-11 rounded-[2px] overflow-hidden">
                <div className="w-11 h-11 bg-[#757882] flex items-center justify-center shrink-0">
                  <PadlockIcon />
                </div>
                <input
                  id="register-confirm-password"
                  type="password"
                  autoComplete="new-password"
                  aria-label="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm Password"
                  className="login-split-input flex-1 min-w-0 h-11 bg-[#4A4D57] px-3.5 text-sm text-white placeholder:text-gray-300 border-0 focus:outline-none"
                />
              </div>
            )}

            <FormError message={errorMessage} className="justify-center" />

            <div className="flex flex-col gap-3">
              <button
                type="submit"
                className="w-full h-11 rounded-[2px] bg-[#B8B6B4] hover:bg-[#A6A4A2] active:bg-[#999794] text-gray-800 text-xs sm:text-sm font-medium uppercase tracking-widest transition-colors cursor-pointer"
              >
                {submitLabel}
              </button>

              <button
                type="button"
                onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
                className="w-full h-11 rounded-[2px] bg-white/35 backdrop-blur-md border border-white/60 shadow-sm hover:bg-white/50 active:bg-white/65 text-[#2E3440] text-xs sm:text-sm font-medium tracking-widest uppercase transition cursor-pointer"
              >
                {mode === 'login' ? 'REGISTER' : 'BACK TO LOGIN'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

