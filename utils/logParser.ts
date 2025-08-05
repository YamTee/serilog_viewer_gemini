import { LogEntry, LogLevel } from '../types';

const HTTP_LOG_REGEX = /^HTTP (?:GET|POST|PUT|DELETE|PATCH) (.*?) responded \d+ in ([\d.]+ ms)/;

export const parseLogContent = (logContent: string): Promise<LogEntry[]> => {
  return new Promise((resolve) => {
    const entries: LogEntry[] = [];
    // Split entries by the start of a new log line, keeping the delimiter.
    const entryChunks = logContent.split(/(?=\[\d{2}:\d{2}:\d{2}\s(?:INF|ERR|WRN|DBG|FTL|VRB)\])/g).filter(s => s.trim());

    for (const chunk of entryChunks) {
        const firstLine = chunk.substring(0, chunk.indexOf('\n') === -1 ? chunk.length : chunk.indexOf('\n'));
        const restOfChunk = chunk.substring(firstLine.length).trim();
        
        // Match the header of the log entry
        const headerMatch = firstLine.match(/\[(\d{2}:\d{2}:\d{2})\s(INF|ERR|WRN|DBG|FTL|VRB)\]\s(.*)/);
        
        if (headerMatch) {
            const [_, timestamp, levelStr, message] = headerMatch;
            const level = Object.values(LogLevel).includes(levelStr as LogLevel) ? levelStr as LogLevel : LogLevel.UNKNOWN;
            
            let entry: LogEntry = {
                timestamp,
                level,
                message: message.trim(),
                route: null,
                responseTime: null,
                exception: null,
                raw: chunk.trim()
            };

            // Check if the message is an HTTP log
            const httpMatch = entry.message.match(HTTP_LOG_REGEX);
            if(httpMatch) {
                entry.route = httpMatch[1];
                entry.responseTime = httpMatch[2];
            }
            
            // If it's an error, the rest of the chunk is the exception
            if (level === LogLevel.ERR && restOfChunk) {
                entry.exception = restOfChunk;
            } else if (restOfChunk) {
                // Handle non-error multi-line messages
                entry.message += `\n${restOfChunk}`;
            }

            entries.push(entry);
        }
    }
    resolve(entries);
  });
};
