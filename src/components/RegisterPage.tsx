import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Heart, User, ArrowRight } from 'lucide-react';

interface RegisterPageProps {
  onRegister: (userName: string) => void;
}

export default function RegisterPage({ onRegister }: RegisterPageProps) {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onRegister(name.trim());
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between p-4 md:p-8 relative overflow-hidden font-sans">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500 blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500 blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="w-full max-w-6xl mx-auto flex justify-between items-center z-10">
        <div className="flex items-center space-x-3">
          {/* Logo placeholder */}
          <div className="h-10 px-4 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 rounded-lg flex items-center justify-center font-bold text-white tracking-widest shadow-md">
            SANOFI
          </div>
        </div>
        <div className="flex items-center space-x-2 text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full text-xs">
          <Shield className="w-3.5 h-3.5" />
          <span>Notice & Consent 主题培训</span>
        </div>
      </header>

      {/* Main card */}
      <main className="w-full max-w-lg mx-auto my-auto z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-xl relative"
        >
          {/* Top visual */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gradient-to-tr from-indigo-500 to-purple-500 p-4 rounded-2xl shadow-lg border-2 border-white">
            <Heart className="w-8 h-8 text-white animate-pulse" />
          </div>

          <div className="text-center mt-6 mb-8">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 mb-2">
              My Wellbeing小程序发布平台
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name input */}
            <div>
              <label htmlFor="user-name-input" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 flex items-center space-x-1">
                <User className="w-3.5 h-3.5 text-indigo-600" />
                <span>请输入您的英文姓名</span>
              </label>
              <div className="relative">
                <input
                  id="user-name-input"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 placeholder-slate-400 transition-all text-sm"
                />
              </div>
            </div>

            {/* Submit button */}
            <button
              id="start-game-submit-btn"
              type="submit"
              disabled={!name.trim()}
              className={`w-full py-3.5 rounded-xl font-medium tracking-wide flex items-center justify-center space-x-2 shadow-lg transition-all transform duration-200 ${
                name.trim()
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white hover:scale-[1.01] active:scale-95 cursor-pointer shadow-indigo-500/10'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300/30'
              }`}
            >
              <span>开启审查任务</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full text-center py-4 text-xs text-slate-500 z-10 font-mono border-t border-slate-200 mt-8 max-w-6xl mx-auto flex justify-center items-center">
        <span>&copy; 2026 SANOFI | Notice and Consent Training Module</span>
      </footer>
    </div>
  );
}
