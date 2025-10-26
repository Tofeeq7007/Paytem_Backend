import express from 'express';
import { user_router } from './user';
import { AccountRouter } from './account';
export const mainRouter = express.Router();


mainRouter.use('/account',AccountRouter);
mainRouter.use('/user',user_router);

