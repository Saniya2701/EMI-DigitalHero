/**
 * Smart EMI Calculator - Main Application Component
 * A modern, responsive EMI calculator built with React and Tailwind CSS
 */

import React, { useState, useEffect } from 'react';
import {
  DollarSign,
  Percent,
  Calendar,
  RotateCcw,
  Calculator,
} from 'lucide-react';

// Import components
import Header from './components/Header';
import InputField from './components/InputField';
import Button from './components/Button';
import ResultCard from './components/ResultCard';
import BreakdownCard from './components/BreakdownCard';
import SummaryCard from './components/SummaryCard';
import Footer from './components/Footer';

// Import utilities
import {
  calculateEMI,
  formatCurrency,
  validateInputs,
} from './utils/calculateEMI';

function App() {
  // State management
  const [principal, setPrincipal] = useState('');
  const [rateOfInterest, setRateOfInterest] = useState('');
  const [tenure, setTenure] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasCalculated, setHasCalculated] = useState(false);

  // Results state
  const [monthlyEMI, setMonthlyEMI] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  // Error state
  const [errors, setErrors] = useState({});

  /**
   * Handle EMI calculation
   */
  const handleCalculate = () => {
    // Clear previous errors
    setErrors({});

    // Validate inputs
    const validation = validateInputs(principal, rateOfInterest, tenure);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setHasCalculated(false);
      return;
    }

    // Set loading state
    setIsLoading(true);

    // Simulate calculation delay for UX (realistic animation)
    setTimeout(() => {
      const result = calculateEMI(
        parseFloat(principal),
        parseFloat(rateOfInterest),
        parseFloat(tenure)
      );

      if (result) {
        setMonthlyEMI(result.emi);
        setTotalInterest(result.totalInterest);
        setTotalAmount(result.totalAmount);
        setHasCalculated(true);
      }

      setIsLoading(false);
    }, 600);
  };

  /**
   * Handle form reset
   */
  const handleReset = () => {
    setPrincipal('');
    setRateOfInterest('');
    setTenure('');
    setMonthlyEMI(0);
    setTotalInterest(0);
    setTotalAmount(0);
    setErrors({});
    setHasCalculated(false);
  };

  /**
   * Handle Enter key press in input fields
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleCalculate();
    }
  };

  /**
   * Animate number change
   */
  useEffect(() => {
    // This effect can be used for additional animations if needed
  }, [monthlyEMI, totalInterest, totalAmount]);

  return (
    <div className="min-h-screen bg-gradient-light">
      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
        {/* Header Section */}
        <Header />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Input Section */}
          <div className="glass-effect rounded-xl p-6 sm:p-8 border border-transparent shadow-glass">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Calculator className="text-primary-500" size={24} />
              Loan Details
            </h2>

            {/* Input Fields */}
            <div className="space-y-6">
              {/* Loan Amount Input */}
              <InputField
                label="Loan Amount (₹)"
                value={principal}
                onChange={(e) => {
                  setPrincipal(e.target.value);
                  if (errors.principal) {
                    setErrors({ ...errors, principal: '' });
                  }
                }}
                onKeyPress={handleKeyPress}
                placeholder="Enter loan amount"
                min="1"
                step="1000"
                icon={DollarSign}
                error={errors.principal}
                currency={true}
              />

              {/* Interest Rate Input */}
              <InputField
                label="Interest Rate (% Per Annum)"
                value={rateOfInterest}
                onChange={(e) => {
                  setRateOfInterest(e.target.value);
                  if (errors.rate) {
                    setErrors({ ...errors, rate: '' });
                  }
                }}
                onKeyPress={handleKeyPress}
                placeholder="Enter annual interest rate"
                min="0"
                max="100"
                step="0.01"
                icon={Percent}
                error={errors.rate}
              />

              {/* Tenure Input */}
              <InputField
                label="Loan Tenure (Years)"
                value={tenure}
                onChange={(e) => {
                  setTenure(e.target.value);
                  if (errors.tenure) {
                    setErrors({ ...errors, tenure: '' });
                  }
                }}
                onKeyPress={handleKeyPress}
                placeholder="Enter tenure in years"
                min="1"
                max="50"
                step="1"
                icon={Calendar}
                error={errors.tenure}
              />
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <Button
                onClick={handleCalculate}
                variant="primary"
                size="lg"
                fullWidth
                loading={isLoading}
              >
                <Calculator size={18} />
                Calculate
              </Button>
              <Button
                onClick={handleReset}
                variant="secondary"
                size="lg"
                fullWidth
              >
                <RotateCcw size={18} />
                Reset
              </Button>
            </div>

            {/* Information Box */}
            <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-xs text-gray-700 leading-relaxed">
                <span className="font-semibold text-gray-900">Formula Used:</span> EMI = P × R × (1+R)^N / ((1+R)^N − 1)
                <br />
                <span className="text-gray-600">
                  Where: P = Principal, R = Monthly Rate, N = Total Months
                </span>
              </p>
            </div>
          </div>

          {/* Results Section */}
          {hasCalculated && (
            <div className="space-y-6 lg:animate-slide-up">
              {/* Main Results */}
              <div className="glass-effect rounded-xl p-6 sm:p-8 border border-transparent shadow-glass">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Results</h2>
                <div className="space-y-4">
                  {/* Monthly EMI - Highlighted */}
                  <ResultCard
                    label="Monthly EMI"
                    value={formatCurrency(monthlyEMI)}
                    icon={DollarSign}
                    isLoading={isLoading}
                    highlight={true}
                  />

                  {/* Total Amount Payable */}
                  <ResultCard
                    label="Total Amount Payable"
                    value={formatCurrency(totalAmount)}
                    isLoading={isLoading}
                  />

                  {/* Total Interest */}
                  <ResultCard
                    label="Total Interest Payable"
                    value={formatCurrency(totalInterest)}
                    isLoading={isLoading}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Additional Cards Section */}
        {hasCalculated && (
          <div className="grid md:grid-cols-2 gap-8 mb-12 lg:animate-slide-up">
            {/* EMI Breakdown */}
            <BreakdownCard
              principal={parseFloat(principal)}
              interest={totalInterest}
              total={totalAmount}
              isLoading={isLoading}
            />

            {/* Loan Summary */}
            <SummaryCard
              principal={parseFloat(principal)}
              rateOfInterest={parseFloat(rateOfInterest)}
              tenure={parseFloat(tenure)}
              isLoading={isLoading}
            />
          </div>
        )}

        {/* Empty State */}
        {!hasCalculated && (
          <div className="text-center py-12">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl max-w-md mx-auto border border-blue-100">
              <Calculator className="mx-auto text-primary-500 mb-4" size={48} />
              <p className="text-gray-600 font-medium">
                Fill in your loan details and click "Calculate" to see the results
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
