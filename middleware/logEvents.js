import { format } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';
import * as fsPromises from 'node:fs/promises';
import path from 'node:path';

export const logEvents = async (message, logName) => {
    const dateTime = `${format(new Date(), 'yyyyMMdd\tHH:mm:ss')}`;
    const logItem = `${dateTime}\t${uuidv4()}\t${message}\n`;
    
   
    const logDir = path.join(process.cwd(), 'logs');

    try {
       
        await fsPromises.mkdir(logDir, { recursive: true });
        
       
        const filePath = path.join(logDir, logName);
        await fsPromises.appendFile(filePath, logItem);
        
       
    } catch (e) {
      
        console.error("LOGGING SYSTEM FAILURE:", e.code, e.path, e.message);
    }
}

export const logger = async (req, res, next) => {
    try {
        const origin = req.get('origin') || 'no-origin';
        
        await logEvents(`${req.method}|${origin}|${req.originalUrl}`, 'request-logs.txt');
        console.info(`${req.method}\t ${req.originalUrl}`);
        next();
    } catch (err) {
        next(err);
    }
}
