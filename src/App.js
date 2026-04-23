import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import db from './models/index.js';
import cors from 'cors';
import userRoutes from './routes/user.routes.js';
import taskRoutes from './routes/task.routes.js';
import authRoutes from './routes/auth.routes.js';

dotenv.config();

const app = express();
const allowedOrigins = ['http://localhost:5173', 'https://www.yourapp.com'];

// Configure CORS options
const corsOptions = {
  origin: function (origin, callback) {
    // Check if the origin is in the allowed list or is not a browser-based request (e.g., Postman)
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true // Enables cookies/authorization headers to be sent
};

// Apply CORS middleware with specific options
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());


app.use('/api/v1/users', userRoutes);
app.use('/api/v1/tasks', taskRoutes);
app.use('/api/v1/auth', authRoutes);

// DB connection
const startServer = async () => {
  try {
    await db.sequelize.authenticate();
    console.log('Database connected');

    await db.sequelize.sync(); // use { force: true } only in dev
    console.log('Models synced');

    app.listen(5000, () => {
      console.log('Server running on port 5000');
    });
  } catch (error) {
    console.error('Unable to connect to DB:', error);
  }
};

startServer();