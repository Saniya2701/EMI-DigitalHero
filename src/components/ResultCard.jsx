/**
 * ResultCard Component
 * Displays individual result values with labels and animations
 */

import React from 'react';

const ResultCard = ({ label, value, icon: Icon, isLoading = false, highlight = false }) => {
  return (
    <div
      className={`p-6 rounded-lg glass-effect transition-all duration-300 ${
        highlight ? 'border-2 border-primary-500 bg-blue-50/50' : 'border border-transparent'
      } hover:shadow-lg`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{label}</p>
          {isLoading ? (
            <div className="h-8 w-24 shimmer rounded"></div>
          ) : (
            <p className={`text-2xl font-bold number-change ${
              highlight ? 'text-primary-600' : 'text-gray-900'
            }`}>
              {value}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`p-3 rounded-lg ${highlight ? 'bg-primary-100' : 'bg-blue-50'}`}>
            <Icon
              size={24}
              className={`${highlight ? 'text-primary-600' : 'text-primary-500'}`}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultCard;
