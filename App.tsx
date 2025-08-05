import React, { useState, useCallback } from 'react';
import { LogEntry } from './types';
import LogInput from './components/LogInput';
import LogTable from './components/LogTable';
import LogModal from './components/LogModal';
import GeminiLogoIcon from './components/icons/GeminiLogoIcon';
import Loader from './components/Loader';
import { parseLogContent } from './utils/logParser';

const initialLogContent = `[14:45:43 INF] client upload remainders


[14:45:43 ERR] Error in PendingESignRemainder
System.Data.SqlClient.SqlException (0x80131904): The timezone provided to builtin function switchoffset is invalid.
   at System.Data.SqlClient.SqlCommand.<>c.<ExecuteDbDataReaderAsync>b__126_0(Task\`1 result)
   at Dapper.SqlMapper.QueryAsync[T](IDbConnection cnn, Type effectiveType, CommandDefinition command) in /_/Dapper/SqlMapper.Async.cs:line 434
ClientConnectionId:be005a86-229b-41b0-abf9-41a765f1ff98
Error Number:9812,State:0,Class:16


[14:45:45 INF] client upload remainders


[14:45:48 INF] HTTP GET /API/GetRoleModules/clmClientsInquiry responded 200 in 10.5873 ms


[14:45:48 INF] HTTP GET /API/GetPermissionsForRole responded 200 in 12.5924 ms`;


const App: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [hasParsed, setHasParsed] = useState<boolean>(false);
  const [showInIST, setShowInIST] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const handleParseLogs = useCallback(async (logContent: string) => {
    setIsLoading(true);
    setError(null);
    setHasParsed(true);
    setCurrentPage(1); // Reset to first page on new parse

    // Using a timeout to ensure loader is visible for a better user experience
    setTimeout(async () => {
      try {
        const parsedLogs = await parseLogContent(logContent);
        setLogs(parsedLogs);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred during parsing.");
        }
        setLogs([]);
      } finally {
        setIsLoading(false);
      }
    }, 500);
  }, []);

  const handleViewDetails = useCallback((log: LogEntry) => {
    setSelectedLog(log);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedLog(null);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans p-4 sm:p-6 lg:p-8">
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
          Serilog Viewer
        </h1>
        <p className="mt-3 text-lg text-on-surface-variant max-w-2xl mx-auto">
          Paste or upload your .NET Serilog files to instantly parse, filter, and analyze them right in your browser.
        </p>
      </header>

      <main className="flex flex-col items-center gap-8">
        <LogInput onParse={handleParseLogs} isLoading={isLoading} initialLogContent={initialLogContent} />

        {error && (
          <div className="w-full max-w-7xl p-4 bg-error-container text-on-error-container border border-error rounded-lg">
            <strong>Error:</strong> {error}
          </div>
        )}
        
        {isLoading ? (
          <Loader />
        ) : (
          <LogTable 
            logs={logs} 
            onViewDetails={handleViewDetails} 
            hasParsed={hasParsed}
            showInIST={showInIST}
            setShowInIST={setShowInIST}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        )}
      </main>

      <LogModal 
        logEntry={selectedLog} 
        onClose={handleCloseModal} 
        showInIST={showInIST} 
      />

      <footer className="text-center mt-16 text-on-surface-variant text-sm">
         <p className="flex items-center justify-center gap-2">
            Made with 
            <GeminiLogoIcon className="w-5 h-5 inline-block text-primary" />
            Gemini with love ❤️
        </p>
      </footer>
    </div>
  );
};

export default App;