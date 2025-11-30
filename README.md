# Compound Interest Calculator

A professional, mobile-responsive compound interest calculator built with React, Vite, Tailwind CSS, and Recharts. This application helps users understand wealth accumulation through compound interest and regular contributions with rich visualizations and educational content.

![Compound Interest Calculator](https://img.shields.io/badge/React-18-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-38B2AC) ![Recharts](https://img.shields.io/badge/Recharts-2-8884D8)

## Features

### Calculator Inputs
- **Starting Principal**: Initial investment ($0 - $10M)
- **Monthly Contribution**: Regular deposits ($0 - $100K)
- **Annual Interest Rate**: Expected return (0% - 30%)
- **Compounding Frequency**: Daily, Monthly, Quarterly, or Annually
- **Investment Timeline**: 1-50 years with slider control
- **Annual Contribution Increase**: Optional percentage for raises/inflation

### Results Summary
- Final balance with prominent display
- Total contributions made
- Total interest earned
- Effective annual yield
- Wealth milestones ($100K, $250K, $500K, $1M)

### 8 Interactive Visualizations

1. **Growth Over Time Line Chart**: Shows wealth accumulation trajectory
2. **Principal vs Interest Stacked Area Chart**: Demonstrates the "hockey stick" effect
3. **Monthly Contribution Impact Comparison**: Compares different contribution levels
4. **Interest Rate Scenarios**: Shows impact of different rates (4%, 6%, 8%, 10%, 12%)
5. **Final Balance Composition Pie Chart**: Breaks down principal, contributions, and interest
6. **Power of Starting Early Comparison**: Compares starting at 25 vs 35
7. **Wealth Milestone Timeline**: Visual progress toward key milestones
8. **Year-by-Year Breakdown Table**: Sortable table with CSV export

### Additional Features
- Dark mode support with toggle
- localStorage for saving scenarios
- Responsive design (mobile, tablet, desktop)
- CSV export for detailed data
- Educational content about compound interest
- Google AdSense placeholder slots
- Amazon Affiliate book recommendations

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3
- **Charts**: Recharts 2
- **Language**: JavaScript (ES6+)

## Project Structure

```
/compound-interest-calculator
├── src/
│   ├── components/
│   │   ├── Calculator.jsx          # Input form component
│   │   ├── ResultsSummary.jsx      # Results display
│   │   ├── DataTable.jsx           # Sortable table with CSV export
│   │   ├── AdSlot.jsx              # Google AdSense placeholders
│   │   ├── AffiliateBooks.jsx      # Amazon affiliate section
│   │   └── Charts/
│   │       ├── GrowthChart.jsx
│   │       ├── BreakdownChart.jsx
│   │       ├── ContributionComparisonChart.jsx
│   │       ├── RateComparisonChart.jsx
│   │       ├── CompositionPieChart.jsx
│   │       ├── EarlyStartChart.jsx
│   │       └── MilestoneTimeline.jsx
│   ├── hooks/
│   │   └── useCompoundInterest.js  # Main calculator hook
│   ├── utils/
│   │   └── calculations.js         # Calculation functions
│   ├── App.jsx                     # Main app component
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Tailwind styles
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Installation

### Prerequisites
- Node.js 16+ and npm

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/compound-interest-calculator.git
   cd compound-interest-calculator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview production build locally

```bash
npm run preview
```

## Deployment

### Deploy to Netlify

1. **Install Netlify CLI** (optional)
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project**
   ```bash
   npm run build
   ```

3. **Deploy**
   - Via Netlify UI: Drag and drop the `dist` folder
   - Via CLI: `netlify deploy --prod --dir=dist`

**Build settings for Netlify:**
- Build command: `npm run build`
- Publish directory: `dist`

### Deploy to Vercel

1. **Install Vercel CLI** (optional)
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

**Or connect your GitHub repo to Vercel for automatic deployments**

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install -D gh-pages
   ```

2. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     base: '/compound-interest-calculator/',
     plugins: [react()],
   })
   ```

3. **Add deploy script to package.json**
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

## Monetization Setup

### Adding Google AdSense

The app includes 4 ad placement slots:

1. **Top Banner** (728x90 / 320x100)
2. **Sidebar** (300x250)
3. **In-content** (336x280)
4. **Footer** (728x90)

**To add your AdSense code:**

1. Open `src/components/AdSlot.jsx`
2. Replace the placeholder div with your AdSense code
3. Example:
   ```jsx
   <ins className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="auto"
        data-full-width-responsive="true"></ins>
   ```

### Adding Amazon Affiliate Links

1. Open `src/components/AffiliateBooks.jsx`
2. Replace `YOUR_AFFILIATE_ID` with your Amazon Associate ID
3. Customize book recommendations as needed

## Customization

### Color Scheme

Edit `tailwind.config.js` to change the color theme:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#1e40af',    // Deep blue
      secondary: '#059669',   // Green
      accent: '#d97706',      // Gold
    },
  },
}
```

### Default Calculator Values

Edit `src/hooks/useCompoundInterest.js`:

```javascript
const DEFAULT_VALUES = {
  principal: 10000,
  monthlyContribution: 500,
  annualRate: 7,
  years: 30,
  compoundingFrequency: 'monthly',
  annualIncrease: 0,
};
```

## Features in Detail

### LocalStorage Persistence
- Calculator inputs are automatically saved to localStorage
- Dark mode preference is remembered
- Data persists across browser sessions

### CSV Export
- Click "Export to CSV" button in the data table
- Downloads a formatted spreadsheet with year-by-year breakdown
- Includes starting balance, contributions, interest, and ending balance

### Dark Mode
- Toggle between light and dark themes
- Preference saved to localStorage
- All components support both modes

### Responsive Design
- **Mobile** (<640px): Single column, stacked layout
- **Tablet** (640px-1024px): Two-column layout
- **Desktop** (>1024px): Full layout with sidebar

## SEO & Performance

- Semantic HTML structure for better SEO
- Lazy loading for chart components
- Optimized bundle size with Vite
- Fast initial load with code splitting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this for your own projects!

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or questions, please open an issue on GitHub.

## Acknowledgments

- Built with [React](https://react.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Charts powered by [Recharts](https://recharts.org/)
- Scaffolded with [Vite](https://vitejs.dev/)

---

**Made with ❤️ for financial education and wealth building**
