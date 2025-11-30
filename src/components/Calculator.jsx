import React from 'react';

export default function Calculator({ inputs, updateInput, resetInputs }) {
  const handleChange = (key, value) => {
    updateInput(key, parseFloat(value) || 0);
  };

  const handleFrequencyChange = (value) => {
    updateInput('compoundingFrequency', value);
  };

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Calculator Inputs
      </h2>

      <div className="space-y-6">
        {/* Starting Principal */}
        <div>
          <label htmlFor="principal" className="label">
            Starting Principal
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2 text-gray-500 dark:text-gray-400">$</span>
            <input
              type="number"
              id="principal"
              value={inputs.principal}
              onChange={(e) => handleChange('principal', e.target.value)}
              className="input-field pl-7"
              min="0"
              max="10000000"
              step="1000"
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Initial investment amount ($0 - $10,000,000)
          </p>
        </div>

        {/* Monthly Contribution */}
        <div>
          <label htmlFor="monthlyContribution" className="label">
            Monthly Contribution
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2 text-gray-500 dark:text-gray-400">$</span>
            <input
              type="number"
              id="monthlyContribution"
              value={inputs.monthlyContribution}
              onChange={(e) => handleChange('monthlyContribution', e.target.value)}
              className="input-field pl-7"
              min="0"
              max="100000"
              step="50"
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Regular monthly deposit ($0 - $100,000)
          </p>
        </div>

        {/* Annual Interest Rate */}
        <div>
          <label htmlFor="annualRate" className="label">
            Annual Interest Rate
          </label>
          <div className="relative">
            <input
              type="number"
              id="annualRate"
              value={inputs.annualRate}
              onChange={(e) => handleChange('annualRate', e.target.value)}
              className="input-field pr-7"
              min="0"
              max="30"
              step="0.1"
            />
            <span className="absolute right-3 top-2 text-gray-500 dark:text-gray-400">%</span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Expected annual return (0% - 30%)
          </p>
        </div>

        {/* Compounding Frequency */}
        <div>
          <label htmlFor="compoundingFrequency" className="label">
            Compounding Frequency
          </label>
          <select
            id="compoundingFrequency"
            value={inputs.compoundingFrequency}
            onChange={(e) => handleFrequencyChange(e.target.value)}
            className="input-field"
          >
            <option value="daily">Daily</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="annually">Annually</option>
          </select>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            How often interest is calculated
          </p>
        </div>

        {/* Investment Timeline */}
        <div>
          <label htmlFor="years" className="label">
            Investment Timeline: {inputs.years} years
          </label>
          <input
            type="range"
            id="years"
            value={inputs.years}
            onChange={(e) => handleChange('years', e.target.value)}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
            min="1"
            max="50"
            step="1"
          />
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
            <span>1 year</span>
            <span>50 years</span>
          </div>
        </div>

        {/* Annual Contribution Increase */}
        <div>
          <label htmlFor="annualIncrease" className="label">
            Annual Contribution Increase (Optional)
          </label>
          <div className="relative">
            <input
              type="number"
              id="annualIncrease"
              value={inputs.annualIncrease}
              onChange={(e) => handleChange('annualIncrease', e.target.value)}
              className="input-field pr-7"
              min="0"
              max="20"
              step="0.5"
            />
            <span className="absolute right-3 top-2 text-gray-500 dark:text-gray-400">%</span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Yearly increase for raises/inflation (0% - 20%)
          </p>
        </div>

        {/* Reset Button */}
        <button
          onClick={resetInputs}
          className="w-full py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
