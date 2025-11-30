import { useState } from 'react';
import { useCompoundInterest } from './hooks/useCompoundInterest';
import Calculator from './components/Calculator';
import ResultsSummary from './components/ResultsSummary';
import GrowthChart from './components/Charts/GrowthChart';
import BreakdownChart from './components/Charts/BreakdownChart';
import ContributionComparisonChart from './components/Charts/ContributionComparisonChart';
import RateComparisonChart from './components/Charts/RateComparisonChart';
import CompositionPieChart from './components/Charts/CompositionPieChart';
import EarlyStartChart from './components/Charts/EarlyStartChart';
import MilestoneTimeline from './components/Charts/MilestoneTimeline';
import DataTable from './components/DataTable';
import AdSlot from './components/AdSlot';
import AffiliateBooks from './components/AffiliateBooks';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const {
    inputs,
    updateInput,
    resetInputs,
    results,
    milestones,
    contributionComparison,
    rateComparison,
    earlyStartComparison,
  } = useCompoundInterest();

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      const newValue = !prev;
      localStorage.setItem('darkMode', JSON.stringify(newValue));
      return newValue;
    });
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-primary dark:text-blue-400">
                  Compound Interest Calculator
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  See how your money can grow with the power of compound interest
                </p>
              </div>
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <span className="text-2xl">☀️</span>
                ) : (
                  <span className="text-2xl">🌙</span>
                )}
              </button>
            </div>
          </div>

          {/* Top Banner Ad */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <AdSlot slot="top-banner" size="banner" />
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            {/* Left Column - Calculator */}
            <div className="lg:col-span-4 space-y-6 mb-8 lg:mb-0">
              <Calculator
                inputs={inputs}
                updateInput={updateInput}
                resetInputs={resetInputs}
              />

              {/* Sidebar Ad - Desktop Only */}
              <div className="hidden lg:block">
                <AdSlot slot="sidebar" size="medium-rectangle" />
              </div>
            </div>

            {/* Right Column - Results and Charts */}
            <div className="lg:col-span-8 space-y-6">
              {/* Results Summary */}
              <ResultsSummary results={results} milestones={milestones} />

              {/* Charts Section */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Visualizations
                </h2>

                {/* Growth Over Time */}
                <GrowthChart yearlyData={results.yearlyData} />

                {/* Principal vs Interest Breakdown */}
                <BreakdownChart yearlyData={results.yearlyData} />

                {/* In-content Ad */}
                <AdSlot slot="in-content" size="large-rectangle" />

                {/* Contribution Comparison */}
                <ContributionComparisonChart contributionComparison={contributionComparison} />

                {/* Rate Comparison */}
                <RateComparisonChart rateComparison={rateComparison} />

                {/* Two-column layout for smaller charts */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {/* Composition Pie Chart */}
                  <CompositionPieChart results={results} inputs={inputs} />

                  {/* Early Start Comparison */}
                  <EarlyStartChart earlyStartComparison={earlyStartComparison} />
                </div>

                {/* Milestone Timeline */}
                <MilestoneTimeline milestones={milestones} totalYears={inputs.years} />

                {/* Data Table */}
                <DataTable yearlyData={results.yearlyData} />

                {/* Educational Content & Amazon Affiliates */}
                <div className="space-y-6">
                  <div className="card">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                      Understanding Compound Interest
                    </h3>
                    <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                      <p className="mb-4">
                        Compound interest is the addition of interest to the principal sum of a loan or deposit,
                        or in other words, interest on interest. It's the result of reinvesting interest, rather
                        than paying it out, so that interest in the next period is earned on the principal sum
                        plus previously accumulated interest.
                      </p>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-2">Tips for Maximizing Growth:</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Start investing as early as possible - time is your greatest asset</li>
                        <li>Make regular contributions, even if they're small</li>
                        <li>Increase contributions when you get raises</li>
                        <li>Choose investments with competitive returns</li>
                        <li>Avoid withdrawing funds to let compound interest work</li>
                        <li>Take advantage of tax-advantaged accounts (401k, IRA, etc.)</li>
                      </ul>
                    </div>
                  </div>

                  {/* Amazon Affiliate Books */}
                  <AffiliateBooks />
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
          {/* Footer Ad */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <AdSlot slot="footer" size="banner" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="space-y-4 text-center text-gray-600 dark:text-gray-400 text-sm">
              <p>
                <strong>Disclaimer:</strong> This calculator provides estimates for educational purposes only.
                Results are not guaranteed and should not be considered financial advice. Actual investment
                returns will vary. Please consult with a financial advisor for personalized guidance.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="#" className="hover:text-primary transition-colors">About</a>
                <span>•</span>
                <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                <span>•</span>
                <a href="#" className="hover:text-primary transition-colors">Contact</a>
              </div>
              <p className="text-xs">
                © {new Date().getFullYear()} Compound Interest Calculator. Built with React, Tailwind CSS, and Recharts.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
