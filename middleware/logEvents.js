import { format } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';
import * as fsPromises from 'node:fs/promises';
import fs from 'node:fs'; 
import path from 'path';


const __dirname = import.meta.dirname; 

const logEvents = async (message, logName) => {
   
    const dateTime = `${format(new Date(), 'yyyyMMdd\tHH:mm:ss')}`;
    
    const logItem = `${dateTime}\t${uuidv4()}\t${message}\n`;

    try {
        const logDir = path.join(__dirname, '..', 'logs');
        
      
        if (!fs.existsSync(logDir)) {
            await fsPromises.mkdir(logDir, { recursive: true });
        }
        
        
        await fsPromises.appendFile(path.join(logDir, logName), logItem);
    } catch (e) {
        console.error("Logging Error:", e);
    }
}

export default logEvents;
