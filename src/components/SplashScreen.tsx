import React, { useEffect, useState } from 'react';

const SplashScreen: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 2800);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black text-white">
      <div className="text-center px-4">
        <img
          src="https://d64gsuwffb70l.cloudfront.net/699ddded0329fb3676590f51_1772129833011_1ac1930e.jpg"
          alt="Tether Nations"
          className="mx-auto mb-4 h-20 w-20 object-contain"
        />
        <h1 className="text-2xl font-bold mb-1">Loading App</h1>
        <p className="text-xl text-emerald-400 mb-2">Please Wait!</p>
        <p className="text-xs text-emerald-300 opacity-80 mb-4">v.3.001.20</p>
        <div className="mx-auto h-10 w-10 rounded-full border-4 border-white/30 border-t-emerald-400 animate-spin" />
      </div>
    </div>
  );
};

export default SplashScreen;
