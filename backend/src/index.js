import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB  from './lib/db.js';
dotenv.config();
import job from './lib/cron.js';
import authRoutes from './routes/authRoutes.js';
import bookRoutes from './routes/bookRoutes.js';
console.log("Loaded MONGO_URI:", process.env.MONGO_URI);


const app = express();
const PORT = process.env.PORT || 3000;

job.start();
app.use(express.json());
app.use(cors());


app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);

app.listen(PORT, () => {
  console.log('Server is running on port 3000');
  connectDB();
});
