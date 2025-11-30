import React from 'react';

export default function AdSlot({ slot, size, className = '' }) {
  const sizeClasses = {
    'banner': 'h-[90px] md:h-[90px]',
    'medium-rectangle': 'h-[250px]',
    'large-rectangle': 'h-[280px]',
  };

  return (
    <div className={`ad-slot ${className}`}>
      {/* Google AdSense Placeholder */}
      <div
        id={`ad-${slot}`}
        className={`${sizeClasses[size]} bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center`}
      >
        <div className="text-center px-4">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
            Google AdSense - {slot}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Insert your ad code here
          </p>
          {/*
            TO ADD YOUR GOOGLE ADSENSE CODE:
            1. Remove this placeholder div
            2. Insert your AdSense code here
            3. Make sure to keep the id="ad-{slot}" for targeting

            Example:
            <ins className="adsbygoogle"
                 style={{ display: 'block' }}
                 data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
                 data-ad-slot="XXXXXXXXXX"
                 data-ad-format="auto"
                 data-full-width-responsive="true"></ins>
          */}
        </div>
      </div>
    </div>
  );
}
