import express from 'express';
import dns from 'node:dns';
import cors from 'cors';
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import connectDB from './config/mongodb.js';
import authRouter from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';
import galleryRoutes from './routes/gallery.js';
import applicationRoutes from './routes/applicationRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

dns.setServers(['8.8.8.8', '1.1.1.1']);

// Allow only specific origins
const allowedOrigins = [
  'http://localhost:5173',
  'https://tujijenge-community-developers.vercel.app'
];

const isTujijengeVercelDeployment = (origin) =>
  /^https:\/\/tujijenge-community-developers(?:-[a-z0-9-]+)?\.vercel\.app$/i.test(origin);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS setup
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, curl requests)
    if (!origin || allowedOrigins.includes(origin) || isTujijengeVercelDeployment(origin)) {
      callback(null, true);
    } else {
      console.log('Blocked by CORS:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Test route
app.get('/', (req, res) => {
  res.send('API working!');
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/gallery', galleryRoutes);
app.use('/api/applications', applicationRoutes);

// Start accepting requests only after MongoDB is connected.
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB. Server was not started:', error.message);
    process.exit(1);
  }
};

startServer();
