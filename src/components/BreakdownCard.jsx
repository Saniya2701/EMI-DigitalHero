/**
 * BreakdownCard Component
 * Shows the breakdown of principal, interest, and total with visual representation
 */

import React from 'react';
import { PieChart } from 'lucide-react';

const BreakdownCard = ({ principal = 0, interest = 0, total = 0, isLoading = false }) => {
  const principalPercentage = total > 0 ? (principal / total) * 100 : 0;
  const interestPercentage = total > 0 ? (interest / total) * 100 : 0;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value).replace('₹', '₹');
  };

  return (
    <div className="glass-effect rounded-lg p-6 border border-transparent">
      <div className="flex items-center gap-2 mb-6">
        <PieChart className="text-primary-500" size={20} />
        <h3 className="text-lg font-bold text-gray-900">EMI Breakdown</h3>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <div className="h-4 w-full shimmer rounded"></div>
          <div className="h-4 w-4/5 shimmer rounded"></div>
          <div className="h-4 w-3/4 shimmer rounded"></div>
        </div>
      ) : (
        <>
          {/* Visual progress bar */}
          <div className="mb-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Principal Amount</span>
              <span className="text-sm font-bold text-primary-600">
                {principalPercentage.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-blue h-full transition-all duration-500 rounded-full"
                style={{ width: `${principalPercentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-700 font-semibold">
              {formatCurrency(principal)}
            </p>
          </div>

          <div className="mb-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Total Interest</span>
              <span className="text-sm font-bold text-red-600">
                {interestPercentage.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-400 to-red-500 h-full transition-all duration-500 rounded-full"
                style={{ width: `${interestPercentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-700 font-semibold">
              {formatCurrency(interest)}
            </p>
          </div>

          {/* Total summary */}
          <div className="border-t border-gray-200 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-900">Total Amount Payable</span>
              <span className="text-lg font-bold text-primary-600">
                {formatCurrency(total)}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default BreakdownCard;
