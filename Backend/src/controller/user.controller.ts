import express, { Request, Response } from 'express';
import User, { AccountModel } from '../models/usermodel';
import { check_signin, check_signup } from '../helpers/check_user';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config';
import bcrypt from 'bcrypt';

export const  Signin = async(req:Request,res:Response)=>{
    const {username , password} = req.body;
    console.log(username,password);
    const result = check_signin(req.body);
    if(!result.success){
        // console.log("Result is not successfull");
        const errorMessages = result.error.issues.map(issue => issue.message);
        // console.log("error Message")
        // console.log(errorMessages);
        return res.status(400).json({ errors: errorMessages[0] });

        // ex : {"errors":"Username must be at least 3 characters"}
    }   

    console.log("HI")
    const currentUser = await User.findOne({username});
    if(!currentUser){
        return res.status(401).json({errors:"Invalid Username or Password"});
    }
    console.log("HI2")
    try{
        console.log("HI3")
        // console.log(currentUser.password);
        const isMatched = await bcrypt.compare(password,currentUser.password);
        if(!isMatched){
            return res.status(401).json({errors:"Invalid Username or Password"});
        }
        console.log("HI4");
        const token = jwt.sign({
            userId:currentUser._id,
        },JWT_SECRET,{expiresIn:'4h'});
        console.log("Hi5");
        return res.json({
            message : "User Are Signed In",
            token:token
        })
    }
    catch(err){
        console.log(err)
        res.status(500).json({message:"Something went wrong in Server"});
    }
    
}
export const Signup = async(req:Request,res:Response)=>{
    const {username , firstName, lastName, password} = req.body;
    console.log(username,firstName,lastName,password);
    const result = check_signup(req.body);
    if(!result.success){
        // console.log("Result is not successfull");
        const errorMessages = result.error.issues.map(issue => issue.message);
        // console.log("error Message")
        // console.log(errorMessages);
        return res.status(400).json({ errors: errorMessages[0] });

        // ex : {"errors":"Username must be at least 3 characters"}
    }   

    
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ errors: "Username already exists" });
    }


    try{
        const hashedPassword = await bcrypt.hash(password,6);
        const user = new User({
            username,
            firstName,
            lastName,
            password:hashedPassword
        }); 
        await user.save();
        await AccountModel.create({
            userId:user._id,
            balance: 1 + Math.floor(Math.random() * 10000), // random number between 1 and 998
        })
        const token = jwt.sign({
            userId:user._id // jarurat padi tho password field bhi add kar dunga usmai hashedpassword dunga
        },JWT_SECRET,{expiresIn:'4h'});
        
        res.json({
            message : "User Are Signup Done",
            token:token
        })
    }
    catch(err){
        console.log(err)
        res.status(500).json({message:"Something went wrong in Server"});
    }

}
