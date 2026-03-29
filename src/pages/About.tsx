import React from 'react';
import { useNavigate } from 'react-router-dom';
import AboutContent from '@/components/AboutContent';

const About: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#030404] text-white py-16 px-4 sm:px-8 lg:px-20">
      <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-[#0c1412] p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            onClick={() => navigate(-1)}
            className="rounded-md border border-white/20 bg-white/5 px-3 py-2 text-sm text-white hover:bg-white/10"
          >
            ← Back
          </button>
          <button
            onClick={() => navigate('/')}
            className="rounded-md border border-emerald-500 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300 hover:bg-emerald-500/20"
          >
            Continue using app
          </button>
        </div>
        <div className="p-4 sm:p-6">
          <AboutContent showPrivacy />
        </div>
      </div>
    </div>
  );
};

export default About;
