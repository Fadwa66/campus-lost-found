import express from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import logger from './middleware/logger.js';
import { checkLogin, checkAdmin } from './middleware/auth.js';
import rememberSearch from './middleware/rememberSearch.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import { syncDatabase } from './models/index.js';
import authRoutes from './routes/authRoutes.js';
import itemRoutes from './routes/itemRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import apiRoutes from './routes/apiRoutes.js';

const app = express();

app.set('view engine', 'ejs');

// 1) Built-in middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2) Third-party middleware
app.use(cookieParser());
app.use(session({
  secret: 'Secret333',
  name: 'campus_session',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60, // 1 hour
    httpOnly: true
  }
}));

// 3) Application-level middleware
app.use(logger);

// The cookie is saved when someone searches in /items
app.use('/items', rememberSearch);

// 4) Router-level middleware: nobody opens /admin without login and admin role
app.use('/admin', checkLogin, checkAdmin);

// Routes
app.use('/', authRoutes);
app.use('/', itemRoutes);
app.use('/admin', adminRoutes);
app.use('/api', apiRoutes);

// 5) Error-handling middleware (always at the end)
app.use(notFound);
app.use(errorHandler);

const PORT = 3000;

syncDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log('Server running on http://localhost:' + PORT);
    });
  })
  .catch((err) => {
    console.log(err);
  });