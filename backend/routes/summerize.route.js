import express from 'express';
import { summerize } from '../controllers/summerize.controller.js';

const summerizeRouter = express.Router();

summerizeRouter.post('/summerize', summerize);

export default summerizeRouter;
