import express, { Request, Response } from 'express';
import z from "zod";
import { Signin, Signup } from '../controller/user.controller';
import { authMiddleware } from '../middleware';
import { UpdateDetails } from '../helpers/updateUser';
import User from '../models/usermodel';
export const user_router = express.Router();

user_router.post('/signin',Signin)

user_router.post('/signup',Signup)
user_router.get('/bulk',authMiddleware,async(req:Request,res:Response)=>{

    const filter = req.query.filter || "";

    const users = await User.aggregate([
        {
            $match:{
                $or:[
                    {
                        firstName:{
                            $regex:filter,
                            $options:"i" 
                        }
                    },
                    {
                        lastName:{
                            $regex:filter,
                            $options:"i" 
                        }
                    }
                ]
            }
        },
        {
            $project:{
                firstName:1,
                lastName:1,
                _id:1
            }
        }
    ])
    res.json(users)
})
user_router.patch('/update',authMiddleware,UpdateDetails);
