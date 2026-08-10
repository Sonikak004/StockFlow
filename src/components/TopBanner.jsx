import React from 'react';
import { useAppContext } from '../context/AppContext';

const TopBanner = () => {
  const { resetDemo } = useAppContext();

  const handleReset = () => {
    if (window.confirm('Reset StockFlow Demo?\n\nThis will delete your current demo changes and restore the original sample data.')) {
      resetDemo();
    }
  };

  return (
    <div className="bg-indigo-50 border-b border-indigo-100 px-4 py-2 flex items-center justify-center text-sm">
      <span className="text-indigo-800 font-medium mr-3">
        DEMO MODE — You're viewing a sample StockFlow account.
      </span>
      <button 
        onClick={handleReset}
        className="text-indigo-600 hover:text-indigo-800 font-semibold underline decoration-indigo-300 underline-offset-2"
      >
        Reset Demo Data
      </button>
    </div>
  );
};

export default TopBanner;
