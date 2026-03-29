import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, Lock, Globe, Mail, MapPin } from 'lucide-react';

const LOGO_URL = 'https://d64gsuwffb70l.cloudfront.net/699ddded0329fb3676590f51_1772129833011_1ac1930e.jpg';

interface FooterProps {
  onOpenAboutModal?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenAboutModal }) => (
  <footer className="bg-[#050505] text-white border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <img src={LOGO_URL} alt="Tether Nations" className="h-10 object-contain mb-4" />
          <p className="text-sm text-gray-500 mb-4 leading-relaxed">195+ national coins pegged 1:1 to local currencies. Send money globally in under 2 minutes.</p>
          <div className="flex items-center gap-1.5 text-xs text-tether-500"><Shield className="w-3.5 h-3.5" /><span>Bank-Level Security</span></div>
        </div>
        {[
          { title: 'Product', items: ['Send Money', 'Receive Money', 'Currency Exchange', 'Business Transfers', 'API Access'] },
          { title: 'Company', items: ['About Us', 'Careers', 'Press', 'Blog', 'Partners'] },
          { title: 'Legal', items: ['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'AML Policy', 'Licenses'] },
          { title: 'Support', items: ['Help Center', 'Contact Us', 'Status Page', 'Security', 'FAQ'] },
        ].map(section => (
          <div key={section.title}>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">{section.title}</h4>
            <ul className="space-y-3">{section.items.map(item => (
              <li key={item}>
                {item === 'About Us' ? (
                  onOpenAboutModal ? (
                    <button onClick={onOpenAboutModal} className="text-sm text-gray-500 hover:text-tether-400 transition-colors">{item}</button>
                  ) : (
                    <Link to="/about" className="text-sm text-gray-500 hover:text-tether-400 transition-colors">{item}</Link>
                  )
                ) : (
                  <button className="text-sm text-gray-500 hover:text-tether-400 transition-colors">{item}</button>
                )}
              </li>
            ))}</ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 pt-8 mb-8">
        <div className="flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-2 text-gray-500"><Shield className="w-5 h-5 text-tether-500" /><span className="text-sm">256-bit Encryption</span></div>
          <div className="flex items-center gap-2 text-gray-500"><Lock className="w-5 h-5 text-tether-500" /><span className="text-sm">SOC 2 Compliant</span></div>
          <div className="flex items-center gap-2 text-gray-500"><Zap className="w-5 h-5 text-tether-500" /><span className="text-sm">99.99% Uptime</span></div>
          <div className="flex items-center gap-2 text-gray-500"><Globe className="w-5 h-5 text-tether-500" /><span className="text-sm">195+ Countries</span></div>
        </div>
      </div>
      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-600">&copy; 2026 Tether Nations. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm text-gray-600"><Mail className="w-4 h-4" /><span>support@tethernations.com</span></div>
          <div className="flex items-center gap-2 text-sm text-gray-600"><MapPin className="w-4 h-4" /><span>Global Operations</span></div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
