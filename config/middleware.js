// config/middleware.js
import express from 'express';
import cookieParser from 'cookie-parser';

import path from 'path';

export const setupStandardMiddleware = (app, dirname) => {
 
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  app.use(cookieParser());
  app.use(express.static(path.join(dirname, 'public')));
  app.set('views', path.join(dirname, 'views'));
  app.use(express.static('views', { extensions: ['html'] }));
};
