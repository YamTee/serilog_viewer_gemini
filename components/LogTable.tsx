import React, { useState, useMemo } from 'react';
import { LogEntry, LogLevel } from '../types';
import { LOG_LEVEL_COLORS, ITEMS_PER_PAGE } from '../constants';
import EyeIcon from './icons/EyeIcon';
import { convertToIST } from '../utils/timeUtils';

interface LogTableProps {
  logs: LogEntry[];
  onViewDetails: (log: LogEntry) => void;
  hasParsed: boolean;
  showInIST: boolean;
  setShowInIST: (show: boolean) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

const FilterInput: React.FC<{ value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string; label: string }> = ({ value, onChange, placeholder, label }) => (
    <div className="relative">
        <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            aria-label={label}
            className="w-full px-3 py-2 bg-surface-variant/50 border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition"
        />
    </div>
);

const LogTable: React.FC<LogTableProps> = ({ logs, onViewDetails, hasParsed, showInIST, setShowInIST, currentPage, setCurrentPage }) => {
  const [levelFilter, setLevelFilter] = useState('');
  const [messageFilter, setMessageFilter] = useState('');
  const [routeFilter, setRouteFilter] = useState('');
  const [exceptionFilter, setExceptionFilter] = useState('');

  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const levelMatch = levelFilter ? log.level.toLowerCase().includes(levelFilter.toLowerCase()) : true;
      const messageMatch = messageFilter ? log.message.toLowerCase().includes(messageFilter.toLowerCase()) : true;
      const routeMatch = routeFilter ? (log.route || '').toLowerCase().includes(routeFilter.toLowerCase()) : true;
      const exceptionMatch = exceptionFilter ? (log.exception || '').toLowerCase().includes(exceptionFilter.toLowerCase()) : true;
      return levelMatch && messageMatch && routeMatch && exceptionMatch;
    });
  }, [logs, levelFilter, messageFilter, routeFilter, exceptionFilter]);

  const totalPages = Math.ceil(filteredLogs.length / ITEMS_PER_PAGE);
  const paginatedLogs = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredLogs.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredLogs, currentPage]);


  if (!hasParsed) {
    return (
        <div className="w-full max-w-7xl text-center py-16 px-6 bg-surface-variant/20 border border-surface-variant rounded-2xl">
            <h3 className="text-xl font-medium text-on-surface">Get Started</h3>
            <p className="mt-2 text-on-surface-variant">
                Paste your log content or upload a file above to see the results here.
            </p>
        </div>
    )
  }

  return (
    <div className="w-full max-w-7xl mx-auto bg-surface-variant/20 rounded-2xl shadow-sm border border-surface-variant overflow-hidden">
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 border-b border-outline-variant items-center">
            <FilterInput value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)} placeholder="e.g. ERR" label="Filter by level" />
            <FilterInput value={messageFilter} onChange={(e) => setMessageFilter(e.target.value)} placeholder="e.g. client" label="Filter by message" />
            <FilterInput value={routeFilter} onChange={(e) => setRouteFilter(e.target.value)} placeholder="e.g. /API/Get" label="Filter by route" />
            <FilterInput value={exceptionFilter} onChange={(e) => setExceptionFilter(e.target.value)} placeholder="e.g. SqlException" label="Filter by exception" />
            <div className="flex items-center justify-end">
              <input type="checkbox" id="ist-toggle" checked={showInIST} onChange={(e) => setShowInIST(e.target.checked)} className="h-4 w-4 rounded border-outline text-primary focus:ring-primary bg-surface-variant" />
              <label htmlFor="ist-toggle" className="ml-2 block text-sm text-on-surface-variant">See in IST</label>
            </div>
        </div>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-outline-variant">
              <th className="px-6 py-3 text-left text-sm font-medium text-on-surface-variant w-28">Timestamp</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-on-surface-variant w-24">Level</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-on-surface-variant">Message</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-on-surface-variant w-1/4">Route</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-on-surface-variant w-24">Exception</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-on-surface-variant w-36">Response Time</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-on-surface-variant w-20">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {paginatedLogs.length > 0 ? paginatedLogs.map((log, index) => (
              <tr key={index} className="hover:bg-primary-container/30 transition-colors duration-150">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-on-surface-variant font-mono">{showInIST ? convertToIST(log.timestamp) : log.timestamp}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full border ${LOG_LEVEL_COLORS[log.level] || LOG_LEVEL_COLORS[LogLevel.UNKNOWN]}`}>
                    {log.level}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-on-surface max-w-xs truncate" title={log.message}>{log.message}</td>
                <td className="px-6 py-4 text-sm text-on-surface max-w-xs truncate font-mono" title={log.route || ''}>{log.route || '—'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {log.exception ? <span className="font-medium text-error">Yes</span> : <span className="text-on-surface-variant/70">No</span>}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-on-surface">{log.responseTime || '—'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button onClick={() => onViewDetails(log)} className="text-primary hover:text-secondary p-1 rounded-full hover:bg-primary-container/50 transition-colors" title="View full log">
                    <EyeIcon className="w-6 h-6" />
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={7} className="text-center py-16 px-6 text-on-surface-variant">
                  {logs.length > 0 ? 'No logs match the current filters.' : 'No logs were found in the provided content.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
       <div className="p-4 flex items-center justify-between border-t border-outline-variant text-sm text-on-surface-variant">
        <div>
          Showing {paginatedLogs.length > 0 ? ((currentPage - 1) * ITEMS_PER_PAGE) + 1 : 0} - {Math.min(currentPage * ITEMS_PER_PAGE, filteredLogs.length)} of {filteredLogs.length} total entries.
        </div>
        <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1} className="px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container disabled:opacity-50 disabled:cursor-not-allowed transition-colors hover:bg-opacity-80">
                Previous
            </button>
             <span className="px-2">Page {currentPage} of {totalPages || 1}</span>
            <button onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages || totalPages === 0} className="px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container disabled:opacity-50 disabled:cursor-not-allowed transition-colors hover:bg-opacity-80">
                Next
            </button>
        </div>
      </div>
    </div>
  );
};

export default LogTable;