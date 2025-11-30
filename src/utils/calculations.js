/**
 * Calculate compound interest with regular contributions
 * @param {number} principal - Initial investment amount
 * @param {number} monthlyContribution - Monthly contribution amount
 * @param {number} annualRate - Annual interest rate (as percentage, e.g., 7 for 7%)
 * @param {number} years - Investment timeline in years
 * @param {string} compoundingFrequency - 'daily', 'monthly', 'quarterly', 'annually'
 * @param {number} annualIncrease - Annual contribution increase percentage (e.g., 3 for 3%)
 * @returns {object} Calculation results
 */
export function calculateCompoundInterest(
  principal,
  monthlyContribution,
  annualRate,
  years,
  compoundingFrequency = 'monthly',
  annualIncrease = 0
) {
  const frequencies = {
    daily: 365,
    monthly: 12,
    quarterly: 4,
    annually: 1,
  };

  const n = frequencies[compoundingFrequency] || 12;
  const r = annualRate / 100;
  const yearlyData = [];

  let balance = principal;
  let totalContributions = principal;
  let currentMonthlyContribution = monthlyContribution;

  for (let year = 1; year <= years; year++) {
    const yearStartBalance = balance;
    const yearStartContributions = totalContributions;

    // Calculate monthly for accurate tracking
    for (let month = 1; month <= 12; month++) {
      // Add monthly contribution
      balance += currentMonthlyContribution;
      totalContributions += currentMonthlyContribution;

      // Apply interest based on compounding frequency
      if (compoundingFrequency === 'daily') {
        // Daily compounding
        const dailyRate = r / 365;
        for (let day = 0; day < 30; day++) {
          balance *= (1 + dailyRate);
        }
      } else if (compoundingFrequency === 'monthly') {
        // Monthly compounding
        balance *= (1 + r / 12);
      } else if (compoundingFrequency === 'quarterly' && month % 3 === 0) {
        // Quarterly compounding
        balance *= Math.pow(1 + r / 4, 1);
      } else if (compoundingFrequency === 'annually' && month === 12) {
        // Annual compounding
        balance *= (1 + r);
      }
    }

    const yearEndBalance = balance;
    const contributionsThisYear = totalContributions - yearStartContributions;
    const interestEarned = yearEndBalance - yearStartBalance - contributionsThisYear;

    yearlyData.push({
      year,
      startingBalance: yearStartBalance,
      contributions: contributionsThisYear,
      interestEarned,
      endingBalance: yearEndBalance,
      totalContributions,
      totalInterest: yearEndBalance - totalContributions,
    });

    // Increase monthly contribution for next year
    if (annualIncrease > 0) {
      currentMonthlyContribution *= (1 + annualIncrease / 100);
    }
  }

  const finalBalance = balance;
  const totalInterest = finalBalance - totalContributions;

  return {
    finalBalance,
    totalContributions,
    totalInterest,
    yearlyData,
    effectiveYield: ((finalBalance - totalContributions) / totalContributions) * 100,
  };
}

/**
 * Calculate milestones (when user reaches specific amounts)
 */
export function calculateMilestones(yearlyData) {
  const milestones = [100000, 250000, 500000, 1000000];
  const reached = [];

  milestones.forEach(target => {
    for (let i = 0; i < yearlyData.length; i++) {
      if (yearlyData[i].endingBalance >= target) {
        reached.push({
          amount: target,
          year: yearlyData[i].year,
          exactBalance: yearlyData[i].endingBalance,
        });
        break;
      }
    }
  });

  return reached;
}

/**
 * Generate comparison data for different monthly contributions
 */
export function generateContributionComparison(
  principal,
  annualRate,
  years,
  compoundingFrequency
) {
  const contributions = [0, 100, 250, 500, 1000];

  return contributions.map(amount => {
    const result = calculateCompoundInterest(
      principal,
      amount,
      annualRate,
      years,
      compoundingFrequency
    );
    return {
      contribution: amount,
      finalBalance: result.finalBalance,
    };
  });
}

/**
 * Generate comparison data for different interest rates
 */
export function generateRateComparison(
  principal,
  monthlyContribution,
  years,
  compoundingFrequency
) {
  const rates = [4, 6, 8, 10, 12];

  return rates.map(rate => ({
    rate,
    data: calculateCompoundInterest(
      principal,
      monthlyContribution,
      rate,
      years,
      compoundingFrequency
    ).yearlyData.map(d => ({
      year: d.year,
      balance: d.endingBalance,
    })),
  }));
}

/**
 * Compare starting early vs starting late
 */
export function generateEarlyStartComparison(
  monthlyContribution,
  annualRate,
  compoundingFrequency
) {
  // Person A: Starts at 25, invests for 40 years
  const personA = calculateCompoundInterest(
    0,
    monthlyContribution,
    annualRate,
    40,
    compoundingFrequency
  );

  // Person B: Starts at 35, invests for 30 years
  const personB = calculateCompoundInterest(
    0,
    monthlyContribution,
    annualRate,
    30,
    compoundingFrequency
  );

  return {
    earlyStart: {
      age: 25,
      years: 40,
      finalAge: 65,
      ...personA,
    },
    lateStart: {
      age: 35,
      years: 30,
      finalAge: 65,
      ...personB,
    },
  };
}

/**
 * Export data to CSV format
 */
export function exportToCSV(yearlyData) {
  const headers = ['Year', 'Starting Balance', 'Contributions', 'Interest Earned', 'Ending Balance'];
  const rows = yearlyData.map(row => [
    row.year,
    row.startingBalance.toFixed(2),
    row.contributions.toFixed(2),
    row.interestEarned.toFixed(2),
    row.endingBalance.toFixed(2),
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(',')),
  ].join('\n');

  return csvContent;
}

/**
 * Format currency
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format percentage
 */
export function formatPercentage(value, decimals = 2) {
  return `${value.toFixed(decimals)}%`;
}
