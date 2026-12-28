import React from 'react';
import { Link } from 'react-router-dom';
import { RigMinderLogo } from '../common/Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#172B38] text-white py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <RigMinderLogo variant="light" size="md" />
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              AI-powered equipment service management. Everything maintained. Nothing forgotten.
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <p className="font-semibold text-white">Product</p>
            <ul className="space-y-2 text-white/70">
              <li><a href="#product" className="hover:text-white transition-colors">Overview</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><Link to="/app/services" className="hover:text-white transition-colors">Interactive demo</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-white">Capabilities</p>
            <ul className="space-y-2 text-white/70">
              <li><Link to="/app/equipment" className="hover:text-white transition-colors">Equipment management</Link></li>
              <li><Link to="/app/services" className="hover:text-white transition-colors">Smart reminders</Link></li>
              <li><Link to="/app/calendar" className="hover:text-white transition-colors">Calendar sync</Link></li>
              <li><Link to="/app/subscription" className="hover:text-white transition-colors">Plans &amp; bulk setup</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-white">Company</p>
            <ul className="space-y-2 text-white/70">
              <li><a href="#businesses" className="hover:text-white transition-colors">Contact</a></li>
              <li><Link to="/app/settings" className="hover:text-white transition-colors">Privacy</Link></li>
              <li><Link to="/app/settings" className="hover:text-white transition-colors">Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} RigMinder. Interactive Product Demonstration.</p>
          <p>iOS + Android Product Experience</p>
        </div>
      </div>
    </footer>
  );
};
