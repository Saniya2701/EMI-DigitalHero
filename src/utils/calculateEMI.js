/**
 * EMI Calculation Utilities
 * Contains the EMI calculation formula and related helper functions
 */

/**
 * Calculate EMI using the standard formula:
 * EMI = P × R × (1+R)^N / ((1+R)^N − 1)
 * 
 * Where:
 * P = Principal Loan Amount
 * R = Monthly Interest Rate (Annual Rate / 12 / 100)
 * N = Number of Monthly Installments (Years × 12)
 * 
 * @param {number} principal - Loan amount in rupees
 * @param {number} annualRate - Annual interest rate as percentage (e.g., 8 for 8%)
 * @param {number} years - Loan tenure in years
 * @returns {object} - Object containing EMI, total interest, and total amount
 */
export const calculateEMI = (principal, annualRate, years) => {
  // Validate inputs
  if (!principal || !annualRate || !years || principal <= 0 || annualRate <= 0 || years <= 0) {
    return null;
  }

  try {
    // Convert annual rate to monthly rate
    const monthlyRate = annualRate / 12 / 100;

    // Calculate number of months
    const numberOfMonths = years * 12;

    // Handle case where interest rate is 0
    if (monthlyRate === 0) {
      const emi = principal / numberOfMonths;
      return {
        emi: parseFloat(emi.toFixed(2)),
        totalAmount: parseFloat(principal.toFixed(2)),
        totalInterest: 0,
      };
    }

    // Apply EMI formula
    // EMI = P × R × (1+R)^N / ((1+R)^N − 1)
    const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths);
    const denominator = Math.pow(1 + monthlyRate, numberOfMonths) - 1;

    const emi = numerator / denominator;
    const totalAmount = emi * numberOfMonths;
    const totalInterest = totalAmount - principal;

    return {
      emi: parseFloat(emi.toFixed(2)),
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      totalInterest: parseFloat(totalInterest.toFixed(2)),
    };
  } catch (error) {
    console.error('Error calculating EMI:', error);
    return null;
  }
};

/**
 * Format currency to Indian Rupees format
 * @param {number} value - Amount to format
 * @returns {string} - Formatted currency string
 */
export const formatCurrency = (value) => {
  if (value === null || value === undefined) return '₹0';

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value).replace('₹', '₹');
};

/**
 * Format number with Indian numbering system
 * @param {number} value - Number to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} - Formatted number string
 */
export const formatNumber = (value, decimals = 0) => {
  if (value === null || value === undefined) return '0';

  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
};

/**
 * Validate EMI calculation inputs
 * @param {number} principal - Loan amount
 * @param {number} rate - Interest rate
 * @param {number} tenure - Loan tenure in years
 * @returns {object} - Validation result with errors
 */
export const validateInputs = (principal, rate, tenure) => {
  const errors = {};

  if (!principal || principal <= 0) {
    errors.principal = 'Please enter a valid loan amount greater than 0';
  }

  if (!rate || rate <= 0 || rate > 100) {
    errors.rate = 'Please enter a valid interest rate between 0 and 100';
  }

  if (!tenure || tenure <= 0 || tenure > 50) {
    errors.tenure = 'Please enter a valid tenure between 1 and 50 years';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Calculate amortization schedule (first 12 months)
 * @param {number} principal - Loan amount
 * @param {number} monthlyEMI - Monthly EMI amount
 * @param {number} annualRate - Annual interest rate
 * @returns {array} - Array of amortization details for each month
 */
export const getAmortizationSchedule = (principal, monthlyEMI, annualRate) => {
  const monthlyRate = annualRate / 12 / 100;
  const schedule = [];
  let remainingBalance = principal;

  for (let month = 1; month <= 12 && remainingBalance > 0; month++) {
    const interestPayment = remainingBalance * monthlyRate;
    const principalPayment = monthlyEMI - interestPayment;
    remainingBalance = Math.max(0, remainingBalance - principalPayment);

    schedule.push({
      month,
      emi: monthlyEMI,
      principal: principalPayment,
      interest: interestPayment,
      balance: remainingBalance,
    });
  }

  return schedule;
};
