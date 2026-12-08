import React, { useState } from 'react';
import { NewsItem } from '../types';
import { Bell, AlertCircle, ChevronRight, Volume2 } from 'lucide-react';

interface NewsTickerProps {
  newsItems: NewsItem[];
  onSelectNews: (item: NewsItem) => void;
}

export const NewsTicker: React.FC<NewsTickerProps> = ({ newsItems, onSelectNews }) => {
  const tickerItems = newsItems.filter(n => n.isTicker);
  const itemsToDisplay = tickerItems.length > 0 ? tickerItems : newsItems;
  const [currentIndex, setCurrentIndex] = useState(0);

  if (itemsToDisplay.length === 0) return null;

  const currentItem = itemsToDisplay[currentIndex % itemsToDisplay.length];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % itemsToDisplay.length);
  };

  return (
    <div className="bg-[#5A5A40] text-white py-1.5 sm:py-2 px-3 sm:px-4 text-xs sm:text-sm border-b border-[#484833]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3 min-h-[32px]">
        {/* Ticker Label */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-[#A68B67] text-white whitespace-nowrap">
            <Bell className="w-3 h-3 text-white shrink-0" />
            <span className="hidden sm:inline">GGMI Updates</span>
            <span className="sm:hidden">Update</span>
          </span>
          <span className="text-[#A68B67] hidden sm:inline">|</span>
        </div>

        {/* Ticker Item Content */}
        <button
          type="button"
          onClick={() => onSelectNews(currentItem)}
          className="flex-1 min-w-0 flex items-center gap-1.5 sm:gap-2 text-left hover:text-[#F1ECE7] transition-colors py-1"
        >
          {currentItem.category === 'Urgent Prayer' ? (
            <AlertCircle className="w-3.5 h-3.5 text-amber-200 shrink-0 hidden xs:inline" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-[#DED4C7] shrink-0 hidden sm:inline" />
          )}

          <span className="truncate text-xs sm:text-sm font-medium text-[#F8F5F2] flex-1">
            <span className="font-bold text-[#E5D4BD] mr-1.5 hidden sm:inline">[{currentItem.category}]:</span>
            {currentItem.title}
          </span>

          <span className="shrink-0 text-[11px] sm:text-xs font-semibold text-[#F1ECE7] underline underline-offset-2 hidden sm:inline-flex items-center gap-0.5 whitespace-nowrap">
            Read <ChevronRight className="w-3 h-3" />
          </span>
        </button>

        {/* Mobile Next Item Control */}
        {itemsToDisplay.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            className="md:hidden shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#484833] hover:bg-[#383827] text-[#F1ECE7] transition-colors"
            aria-label="Next update"
            title="Next update"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

        {/* Desktop Navigation Dots */}
        {itemsToDisplay.length > 1 && (
          <div className="hidden md:flex items-center gap-1.5 shrink-0">
            {itemsToDisplay.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === (currentIndex % itemsToDisplay.length)
                    ? 'w-5 bg-[#A68B67]'
                    : 'w-2 bg-[#484833] hover:bg-[#8E7657]'
                }`}
                aria-label={`Go to update ${idx + 1}`}
                title={`Go to item ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
