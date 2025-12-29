// app.js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import { setupStandardMiddleware } from './config/middleware.js';
import { notFoundHandler, globalErrorHandler } from './middleware/errorHandlers.js';
import {logger }from './middleware/logEvents.js';
import indexRouter from './routes/index.js';
import usersRouter from './routes/users.js';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));


setupStandardMiddleware(app, __dirname);

app.use(logger);


const whitelist = ['http://example1.com', 'http://example2.com','https://example3.com', 'https://example4.com'];
const corsOptions = {
  origin: (origin, cb)=> {
    if (whitelist.indexOf(origin) !== -1) {
      cb(null, true)
    } else {
      cb(new Error('Not allowed by CORS'))
    }
  },
  optionsSuccessStatus:200
}
app.use(cors(corsOptions));

app.use('/', indexRouter);
app.use('/users', usersRouter);


app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
