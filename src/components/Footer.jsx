/**
 * Footer Component
 * Application footer with developer credits and Digital Heroes button
 */

import React from 'react';
import { Heart, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white/50 glass-effect border-t border-gray-200 py-12 mt-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Digital Heroes Button - MANDATORY */}
        <div className="flex justify-center mb-8">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-blue text-white rounded-lg
              hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 font-semibold"
          >
            Built for Digital Heroes
            <ExternalLink size={16} />
          </a>
        </div>

        {/* Footer Content Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-8 border-t border-gray-200 pt-8">
          {/* Developer Info */}
          <div className="text-center md:text-left">
            <h3 className="font-bold text-gray-900 mb-2">Developer</h3>
            <p className="text-gray-600 font-medium">Saniya Mane</p>
            <a
              href="mailto:saniyamane2701@gmail.com"
              className="text-primary-600 hover:text-primary-700 font-medium transition-colors inline-block mt-2"
            >
              saniyamane2701@gmail.com
            </a>
          </div>

          {/* Tech Stack */}
          <div className="text-center">
            <h3 className="font-bold text-gray-900 mb-2">Built With</h3>
            <p className="text-gray-600 text-sm">
              React + Tailwind CSS
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Powered by Vite
            </p>
          </div>

          {/* Version */}
          <div className="text-center md:text-right">
            <h3 className="font-bold text-gray-900 mb-2">Project</h3>
            <p className="text-gray-600 font-medium">Smart EMI Calculator</p>
            <p className="text-gray-500 text-xs mt-1">
              v1.0.0 • Open Source
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4 text-gray-600">
            <span>Made with</span>
            <Heart size={16} className="text-red-500 fill-red-500" />
            <span>for financial clarity</span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2024 Smart EMI Calculator. All rights reserved. | Free & Open Source
          </p>
          <p className="text-gray-500 text-xs mt-3">
            No authentication • No backend • No database • 100% Client-side calculation
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
