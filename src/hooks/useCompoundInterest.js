import { useState, useEffect, useMemo } from 'react';
import {
  calculateCompoundInterest,
  calculateMilestones,
  generateContributionComparison,
  generateRateComparison,
  generateEarlyStartComparison,
} from '../utils/calculations';

const DEFAULT_VALUES = {
  principal: 10000,
  monthlyContribution: 500,
  annualRate: 7,
  years: 30,
  compoundingFrequency: 'monthly',
  annualIncrease: 0,
};

export function useCompoundInterest() {
  // Load from localStorage or use defaults
  const [inputs, setInputs] = useState(() => {
    const saved = localStorage.getItem('calculatorInputs');
    return saved ? JSON.parse(saved) : DEFAULT_VALUES;
  });

  // Save to localStorage whenever inputs change
  useEffect(() => {
    localStorage.setItem('calculatorInputs', JSON.stringify(inputs));
  }, [inputs]);

  // Calculate main results
  const results = useMemo(() => {
    return calculateCompoundInterest(
      inputs.principal,
      inputs.monthlyContribution,
      inputs.annualRate,
      inputs.years,
      inputs.compoundingFrequency,
      inputs.annualIncrease
    );
  }, [inputs]);

  // Calculate milestones
  const milestones = useMemo(() => {
    return calculateMilestones(results.yearlyData);
  }, [results.yearlyData]);

  // Generate contribution comparison data
  const contributionComparison = useMemo(() => {
    return generateContributionComparison(
      inputs.principal,
      inputs.annualRate,
      inputs.years,
      inputs.compoundingFrequency
    );
  }, [inputs.principal, inputs.annualRate, inputs.years, inputs.compoundingFrequency]);

  // Generate rate comparison data
  const rateComparison = useMemo(() => {
    return generateRateComparison(
      inputs.principal,
      inputs.monthlyContribution,
      inputs.years,
      inputs.compoundingFrequency
    );
  }, [inputs.principal, inputs.monthlyContribution, inputs.years, inputs.compoundingFrequency]);

  // Generate early start comparison
  const earlyStartComparison = useMemo(() => {
    return generateEarlyStartComparison(
      inputs.monthlyContribution,
      inputs.annualRate,
      inputs.compoundingFrequency
    );
  }, [inputs.monthlyContribution, inputs.annualRate, inputs.compoundingFrequency]);

  const updateInput = (key, value) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const resetInputs = () => {
    setInputs(DEFAULT_VALUES);
  };

  return {
    inputs,
    updateInput,
    resetInputs,
    results,
    milestones,
    contributionComparison,
    rateComparison,
    earlyStartComparison,
  };
}
