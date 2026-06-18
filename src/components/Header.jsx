/**
 * Header Component
 * Application header with title and description
 */

import React from 'react';
import { BarChart3 } from 'lucide-react';

const Header = () => {
  return (
    <div className="text-center mb-12 animate-fade-in">
      <div className="flex items-center justify-center mb-4">
        <div className="p-3 bg-gradient-blue rounded-lg">
          <BarChart3 className="text-white" size={32} />
        </div>
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
        Smart <span className="bg-gradient-blue bg-clip-text text-transparent">EMI</span> Calculator
      </h1>
      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        Calculate your monthly EMI, total interest, and complete loan payment details instantly.
        Plan your finances with confidence.
      </p>
    </div>
  );
};

export default Header;
