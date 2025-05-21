import express from 'express';
import cors  from 'cors';
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import connectDB from './config/mongodb.js';
import authRouter from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';
import galleryRoutes from './routes/gallery.js';
import applicationRoutes from './routes/applicationRoutes.js';




const app = express();
const PORT = process.env.PORT || 5000;



connectDB();
const allowedOrigins = ['http://localhost:5173',"https://tujijenge-community-developers.vercel.app/"];


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({origin: 'https://tujijenge-community-developers.vercel.app',credentials: true
    
    
}));

//endpoints
app.get('/', (req, res) =>{
    res.send('api working!');
})
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/gallery', galleryRoutes);
app.use('/api/applications', applicationRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}
);
