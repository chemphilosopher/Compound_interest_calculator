import React from 'react';

const AFFILIATE_ID = 'YOUR_AFFILIATE_ID';

const books = [
  {
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    asin: 'B084HJSJJ2',
    description: 'Timeless lessons on wealth, greed, and happiness from one of the greatest financial minds.',
    imageUrl: 'https://m.media-amazon.com/images/I/81cpDaCJJCL._SY342_.jpg',
  },
  {
    title: 'The Simple Path to Wealth',
    author: 'JL Collins',
    asin: 'B01H97OQY2',
    description: 'Your road map to financial independence and a rich, free life through index fund investing.',
    imageUrl: 'https://m.media-amazon.com/images/I/71bDKLJchaL._SY342_.jpg',
  },
  {
    title: 'I Will Teach You to Be Rich',
    author: 'Ramit Sethi',
    asin: 'B07GNXPP4P',
    description: 'No guilt. No excuses. A 6-week program that works for automating your personal finances.',
    imageUrl: 'https://m.media-amazon.com/images/I/81RXh8xbpcL._SY342_.jpg',
  },
];

export default function AffiliateBooks() {
  const generateAffiliateLink = (asin) => {
    // Amazon affiliate link format
    return `https://www.amazon.com/dp/${asin}?tag=${AFFILIATE_ID}&linkCode=ogi&th=1&psc=1`;
  };

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        📚 Recommended Reading
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        Deepen your financial knowledge with these highly-rated personal finance books
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.map((book, index) => (
          <a
            key={index}
            href={generateAffiliateLink(book.asin)}
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-gray-50 dark:bg-gray-800 rounded-lg p-4 hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            {/* Book cover */}
            <div className="aspect-[2/3] mb-4 overflow-hidden rounded-md bg-white">
              <img
                src={book.imageUrl}
                alt={book.title}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>

            {/* Book details */}
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-accent transition-colors">
                {book.title}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                by {book.author}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 line-clamp-3">
                {book.description}
              </p>

              {/* Call to action */}
              <div className="mt-3 flex items-center text-sm font-medium text-accent group-hover:text-accent/80">
                View on Amazon
                <svg
                  className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </a>
        ))}
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-500 mt-6">
        <strong>Note:</strong> As an Amazon Associate, this site may earn from qualifying purchases.
        Replace <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">YOUR_AFFILIATE_ID</code> in{' '}
        <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">src/components/AffiliateBooks.jsx</code>{' '}
        with your actual Amazon Affiliate ID.
      </p>
    </div>
  );
}
