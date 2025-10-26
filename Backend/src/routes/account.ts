import express from 'express';
import { authMiddleware } from '../middleware';
import { currentBalance, transaction } from '../controller/Account.controller';

export const AccountRouter = express.Router();

AccountRouter.get('/balance',authMiddleware, currentBalance)
AccountRouter.post('/transfer',authMiddleware ,transaction)