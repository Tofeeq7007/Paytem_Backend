import express, { Request, Response } from 'express';
import { Signin, Signup } from '../controller/user.controller';
import { authMiddleware } from '../middleware';
import { UpdateDetails } from '../helpers/updateUser';
import poolClient from '../db';
export const user_router = express.Router();

user_router.post('/signin',Signin)

user_router.post('/signup',Signup)
user_router.get('/bulk',authMiddleware,async(req:Request,res:Response)=>{

    const filter = req.query.filter || "";
    try{

        const query = `SELECT _id , firstname , lastname FROM users WHERE firstName ILIKE $1 OR lastName ILIKE $1 `

        const value = `%${filter}%`;
        
        console.log("BUlk ");
        const result = await poolClient.query(query,[value]);
        return res.json({
            message:result.rows,
        });

    }
    catch(err){
        console.log("error",err);
        return res.status(500).json({
            error:"Internal Server Error",
        });
    }
})
user_router.patch('/update',authMiddleware,UpdateDetails);

///////////
