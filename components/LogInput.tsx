import React, { useState, useRef } from 'react';
import FileTextIcon from './icons/FileTextIcon';

interface LogInputProps {
  onParse: (logContent: string) => void;
  isLoading: boolean;
  initialLogContent: string;
}

const LogInput: React.FC<LogInputProps> = ({ onParse, isLoading, initialLogContent }) => {
  const [logContent, setLogContent] = useState(initialLogContent);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setLogContent(text);
      };
      reader.readAsText(file);
    }
  };

  const handleParseClick = () => {
    if (logContent.trim()) {
      onParse(logContent);
    }
  };

  const triggerFileSelect = () => {
      fileInputRef.current?.click();
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-surface-variant/20 rounded-2xl border border-surface-variant">
        <label htmlFor="log-textarea" className="block text-sm font-medium text-on-surface-variant mb-2">
            Log Content
        </label>
        <textarea
            id="log-textarea"
            value={logContent}
            onChange={(e) => setLogContent(e.target.value)}
            placeholder="Paste your Serilog logs here..."
            className="w-full h-64 p-4 font-mono text-sm bg-surface rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary focus:border-primary transition-colors placeholder-on-surface-variant/60 resize-y"
            disabled={isLoading}
            aria-label="Log content input"
        />
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept=".log,.txt"
                disabled={isLoading}
            />
            <button
                type="button"
                onClick={triggerFileSelect}
                disabled={isLoading}
                className="flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 bg-secondary-container text-on-secondary-container rounded-full font-medium hover:bg-opacity-80 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <FileTextIcon className="w-5 h-5" />
                <span>Upload File</span>
            </button>
            <button
                type="button"
                onClick={handleParseClick}
                disabled={isLoading || !logContent.trim()}
                className="w-full sm:w-auto px-8 py-3 bg-primary text-on-primary font-bold rounded-full hover:bg-opacity-90 transition-all duration-300 disabled:bg-on-surface/20 disabled:text-on-surface/40 disabled:cursor-not-allowed shadow-lg hover:shadow-primary/40 transform active:scale-95"
            >
                {isLoading ? 'Parsing...' : 'Parse Logs'}
            </button>
        </div>
    </div>
  );
};

export default LogInput;