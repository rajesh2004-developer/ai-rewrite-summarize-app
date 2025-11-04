import express, { json } from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';
import summerizeRouter from './routes/summerize.route.js';
import rewriteRouter from './routes/rewrite.route.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(json({ limmit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);

app.use('/api', summerizeRouter);
app.use('/api', rewriteRouter);

app.listen(PORT, () => console.log(`Server is running in port: ${PORT}`));
