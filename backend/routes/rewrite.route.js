import express from 'express';
import { rewrite } from '../controllers/rewrite.controller.js';

const rewriteRouter = express.Router();

rewriteRouter.post('/rewrite', rewrite);

export default rewriteRouter;
