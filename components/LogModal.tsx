import React, { useState, useCallback } from 'react';
import { LogEntry } from '../types';
import XIcon from './icons/XIcon';
import CopyIcon from './icons/CopyIcon';
import { LOG_LEVEL_TEXT_COLORS } from '../constants';
import { convertToIST } from '../utils/timeUtils';

interface LogModalProps {
  logEntry: LogEntry | null;
  onClose: () => void;
  showInIST: boolean;
}

const LogModal: React.FC<LogModalProps> = ({ logEntry, onClose, showInIST }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = useCallback(() => {
    if (logEntry?.raw) {
      navigator.clipboard.writeText(logEntry.raw);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  }, [logEntry]);

  if (!logEntry) return null;

  const displayTimestamp = showInIST ? convertToIST(logEntry.timestamp) : logEntry.timestamp;

  return (
    <div 
      className="fixed inset-0 bg-scrim/60 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="log-details-title"
    >
      <div 
        className="bg-surface rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-outline-variant"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex justify-between items-center p-6 border-b border-outline-variant">
          <h2 id="log-details-title" className="text-xl font-medium text-on-surface">Log Details</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-primary-container/50" aria-label="Close dialog">
            <XIcon className="w-6 h-6" />
          </button>
        </header>
        <div className="p-6 overflow-y-auto space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div>
                    <div className="text-sm font-medium text-on-surface-variant">Timestamp {showInIST && '(IST)'}</div>
                    <div className="text-base text-on-surface">{displayTimestamp}</div>
                </div>
                 <div>
                    <div className="text-sm font-medium text-on-surface-variant">Level</div>
                    <div className={`text-base font-bold ${LOG_LEVEL_TEXT_COLORS[logEntry.level]}`}>{logEntry.level}</div>
                </div>
                {logEntry.route && (
                    <div>
                        <div className="text-sm font-medium text-on-surface-variant">Route</div>
                        <div className="text-base text-on-surface font-mono">{logEntry.route}</div>
                    </div>
                )}
                 {logEntry.responseTime && (
                    <div>
                        <div className="text-sm font-medium text-on-surface-variant">Response Time</div>
                        <div className="text-base text-on-surface">{logEntry.responseTime}</div>
                    </div>
                )}
                 <div className="md:col-span-2">
                    <div className="text-sm font-medium text-on-surface-variant">Message</div>
                    <p className="text-base text-on-surface whitespace-pre-wrap break-words">{logEntry.message}</p>
                </div>
            </div>
          
            <div className="relative">
              <h3 className="text-sm font-medium text-on-surface-variant mt-6 mb-2">Raw Log Content</h3>
               <button 
                  onClick={handleCopy}
                  className="absolute top-0 right-0 mt-4 px-4 py-2 text-sm bg-secondary-container text-on-secondary-container rounded-full hover:bg-opacity-80 transition-all flex items-center gap-2 disabled:opacity-50"
                  aria-label="Copy raw log to clipboard"
                  disabled={isCopied}
                >
                  <CopyIcon className="w-4 h-4" />
                  {isCopied ? 'Copied!' : 'Copy'}
                </button>
              <pre className="bg-black/40 p-4 rounded-lg text-sm text-on-surface-variant whitespace-pre-wrap break-words font-mono border border-outline-variant/50">
                <code>{logEntry.raw}</code>
              </pre>
            </div>
        </div>
        <footer className="p-4 flex justify-end border-t border-outline-variant">
            <button onClick={onClose} className="px-6 py-2 bg-primary text-on-primary font-medium rounded-full hover:bg-opacity-90 transition-all">
                Close
            </button>
        </footer>
      </div>
    </div>
  );
};

export default LogModal;