import React from 'react';

const Loader: React.FC = () => (
  <div className="flex flex-col items-center justify-center gap-4 py-16 w-full max-w-7xl bg-surface-variant/20 border border-surface-variant rounded-2xl">
    <div className="w-48 h-20 flex flex-col justify-between items-center animate-pulse">
        <div className="h-2 bg-primary/30 rounded-full w-20 self-start"></div>
        <div className="h-2 bg-primary/60 rounded-full w-32 self-start ml-2"></div>
        <svg width="150" height="12" viewBox="0 0 150 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-40 self-start">
            <path d="M2 6C2 6 22.8595 -5.25866 41.5294 6C60.1994 17.2587 75.1412 2.13848 95.8824 6C116.624 9.86152 131.565 -1.25866 148 6" stroke="var(--md-sys-color-primary)" strokeWidth="4" strokeLinecap="round"/>
        </svg>
    </div>
    <p className="text-on-surface-variant mt-2 text-lg">Processing logs...</p>
  </div>
);

export default Loader;