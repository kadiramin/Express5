// app.js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { setupStandardMiddleware } from './config/middleware.js';
import { notFoundHandler, globalErrorHandler } from './middleware/errorHandlers.js';
import logEvents from './middleware/logEvents.js';

import indexRouter from './routes/index.js';
import usersRouter from './routes/users.js';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));


setupStandardMiddleware(app, __dirname);

app.use(async (req, res, next) => {
  try {
   
    await logEvents(`${req.method}\t${req.headers.origin}\t${req.url}`, 'request-logs.txt');
    console.info(`${req.method}\t ${req.url}`);
    next();
  } catch (err) {
   
    next(err); 
  }
});


app.use('/', indexRouter);
app.use('/users', usersRouter);


app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
