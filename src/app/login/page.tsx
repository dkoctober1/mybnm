'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate password (naineesha's secret password)
    if (password === 'naineeiloveyou') {
      document.cookie = `auth=${password}; path=/; max-age=31536000; secure; samesite=strict`;
      router.push('/');
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFCF8] p-4 font-sans text-neutral-800">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md bg-white p-10 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-neutral-100 relative overflow-hidden"
      >
        {/* Decorative subtle shine */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-200 via-rose-300 to-amber-200 opacity-50" />
        
        <div className="text-center mb-10 mt-2">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h1 className="text-4xl font-serif tracking-tight mb-3 text-neutral-900">For Bhavana Naineesha</h1>
            <p className="text-neutral-400 text-sm tracking-wide uppercase mt-4 letter-spacing-1">A Special Surprise</p>
          </motion.div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="password"
              placeholder="Enter the password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-[#FDFCF8] border border-neutral-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition-all text-center tracking-widest placeholder:tracking-normal placeholder:font-light font-medium text-neutral-800"
              autoFocus
            />
          </div>
          
          <button
            type="submit"
            className="w-full py-4 bg-neutral-900 text-white rounded-2xl hover:bg-neutral-800 active:scale-[0.98] transition-all font-medium tracking-wide shadow-lg shadow-neutral-900/10 flex items-center justify-center gap-2 group"
          >
            Unlock My Heart
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
          
          {error && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-rose-400 text-center text-sm pt-2 font-medium"
            >
              Hmm, that doesn't seem right...
            </motion.p>
          )}
        </form>
      </motion.div>
    </div>
  );
}
