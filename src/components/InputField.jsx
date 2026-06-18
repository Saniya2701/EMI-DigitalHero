/**
 * InputField Component
 * Reusable input component with label, icon, and validation
 */

import React from 'react';

const InputField = ({
  label,
  value,
  onChange,
  placeholder,
  min = 0,
  max,
  step = '0.01',
  icon: Icon,
  error,
  currency = false,
}) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary-500">
            <Icon size={20} />
          </div>
        )}
        <input
          type="number"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          className={`w-full ${Icon ? 'pl-10' : 'px-4'} py-3 border-2 rounded-lg font-medium
            bg-white/80 glass-effect
            focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200
            transition-all duration-300
            ${error ? 'border-red-500' : 'border-gray-200'}`}
        />
        {currency && (
          <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
            {value ? '₹' : ''}
          </span>
        )}
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-500 font-medium animate-slide-up">
          {error}
        </p>
      )}
    </div>
  );
};

export default InputField;
