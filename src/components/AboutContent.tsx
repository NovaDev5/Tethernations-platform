import React from 'react';
import logo from '@/images/Logo_NoBKG.png';

interface AboutContentProps {
  showPrivacy?: boolean;
}

const AboutContent: React.FC<AboutContentProps> = ({ showPrivacy = true }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center text-center">
        <img src={logo} alt="Tether Nations logo" className="w-[250px] h-auto mb-3" style={{ background: 'none' }} />
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-300">ABOUT TETHER NATIONS</p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Simplicity in Activity</h1>
        <p className="mt-3 text-gray-300 max-w-2xl">We enable global money movement with trusted stability, speed, and intuitive flow.</p>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-emerald-300">Our Purpose</h2>
        <p className="mt-2 text-gray-200 leading-relaxed">
          Tether Nations is built to make cross-border finance simple and secure. We unify local currencies,
          reliable stablecoins, and modern rails so individuals, freelancers, and businesses can move value
          quickly without needless complexity.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-emerald-300">Mission Statement</h2>
        <p className="mt-2 text-gray-200 leading-relaxed">
          Our mission is “Simplicity in Activity.” We focus on delivering frictionless payments with transparent
          pricing, strong compliance, and a product experience designed for non-experts. Every feature is built
          to reduce steps and help users complete money tasks confidently.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-emerald-300">What We Believe</h2>
        <ul className="mt-2 list-disc pl-5 text-gray-200 leading-relaxed space-y-2">
          <li>Finance should be easy to use for everyone, everywhere.</li>
          <li>Stability and trust are the foundation of global payments.</li>
          <li>Speed and transparency empower better decisions.</li>
          <li>Great products are created through real user feedback and continuous improvement.</li>
        </ul>
      </div>

      {showPrivacy && (
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
          <h3 className="text-sm font-semibold text-emerald-200">Privacy & Data Protection</h3>
          <p className="mt-2 text-xs text-gray-200 leading-relaxed">
            All app data is encrypted using strong cryptographic layers. User data is never accessed by Tether
            Nations in plaintext. We rely on third-party compliant security partners that follow applicable
            regulations and data protection laws. Tether Nations maintains that sensitive data remains secured in
            a protected environment and that third-party providers are responsible for their processing acts.
            Tether Nations is not liable for claims arising from third-party platform breaches or stolen data.
          </p>
        </div>
      )}
    </div>
  );
};

export default AboutContent;
