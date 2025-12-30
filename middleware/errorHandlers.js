// middleware/errorHandlers.js
import createError from 'http-errors';
import path from 'path';
import { fileURLToPath } from 'url';
import {logEvents} from './logEvents.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));


export const notFoundHandler = (req, res, next) => {
  next(createError(404));
};

export const globalErrorHandler = (err, req, res, next) => {
  logEvents(`${err.name}:${err.message}`, 'logs.txt')
  const status = err.status || 500;
  res.status(status);

  // Use absolute path relative to this file
  const errorPage = path.join(__dirname, '../views', '404.html');

  if (status === 404) {
    res.sendFile(errorPage);
  } else {
    res.sendFile(errorPage, (error) => {
      if (error) {
        let eMsg = `<h1>500 Internal Server Error</h1><p>¯\\_(ツ)\_/¯ Page not found.</p>`;
        res.send(eMsg);
      }
    });
  }
};
