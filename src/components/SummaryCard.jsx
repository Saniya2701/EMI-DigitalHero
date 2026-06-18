/**
 * SummaryCard Component
 * Displays loan parameters summary
 */

import React from 'react';
import { Info } from 'lucide-react';

const SummaryCard = ({
  principal = 0,
  rateOfInterest = 0,
  tenure = 0,
  isLoading = false,
}) => {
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
        <Info className="text-primary-500" size={20} />
        <h3 className="text-lg font-bold text-gray-900">Loan Summary</h3>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <div className="h-6 w-full shimmer rounded"></div>
          <div className="h-6 w-full shimmer rounded"></div>
          <div className="h-6 w-full shimmer rounded"></div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Principal Amount */}
          <div className="flex items-center justify-between p-4 bg-blue-50/50 rounded-lg border border-blue-100">
            <span className="text-sm font-medium text-gray-700">Loan Amount</span>
            <span className="text-lg font-bold text-primary-600">
              {formatCurrency(principal)}
            </span>
          </div>

          {/* Interest Rate */}
          <div className="flex items-center justify-between p-4 bg-amber-50/50 rounded-lg border border-amber-100">
            <span className="text-sm font-medium text-gray-700">Interest Rate (Annual)</span>
            <span className="text-lg font-bold text-amber-600">
              {rateOfInterest.toFixed(2)}%
            </span>
          </div>

          {/* Tenure */}
          <div className="flex items-center justify-between p-4 bg-green-50/50 rounded-lg border border-green-100">
            <span className="text-sm font-medium text-gray-700">Loan Tenure</span>
            <span className="text-lg font-bold text-green-600">
              {tenure} {tenure === 1 ? 'Year' : 'Years'} ({tenure * 12} Months)
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SummaryCard;
