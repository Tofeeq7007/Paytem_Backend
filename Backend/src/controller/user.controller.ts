import express, { Request, Response } from 'express';
import { check_signin, check_signup } from '../helpers/check_user';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config';
import bcrypt from 'bcrypt';
import poolClient from '../db';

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
    const currentUserQueru = `SELECT * FROM users WHERE username = $1`;
    const currentUser = await poolClient.query(currentUserQueru,[username]);
    
    if(!currentUser.rows.length){
        return res.status(401).json({errors:"Invalid Username or Password"});
    }
    console.log("HI2")
    try{
        console.log("HI3")
        // console.log(currentUser.password);
        const isMatched = await bcrypt.compare(password,currentUser.rows[0].password);
        if(!isMatched){
            return res.status(401).json({errors:"Invalid Username or Password"});
        }
        console.log("HI4");
        const token = jwt.sign({
            userId:currentUser.rows[0]._id,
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




    // SQL
    const checkUserQuery = `SELECT * FROM users WHERE username = $1`;

    const responseUserExist = await poolClient.query(checkUserQuery,[username]);

    console.log("CHECK 1");
    console.log(responseUserExist.rows)

    if(responseUserExist.rows.length > 0){
        return res.status(400).json({ errors: "Username already exists" });
    }


    try{
        const hashedPassword = await bcrypt.hash(password,6);

        const insertNewUserQuery = `INSERT INTO users(username,firstName,lastName,password) VALUES($1 , $2 , $3 , $4) RETURNING _id`;
        const savedUser = await poolClient.query(insertNewUserQuery,[username,firstName,lastName,hashedPassword]);

        console.log("CHECK 2")
        console.log(savedUser.rows);

        const accountCreateQuery = `INSERT INTO accounts(userId , balance) VALUES($1 , $2)`;
        const balance = 1 + Math.floor(Math.random()*10000);
        await poolClient.query(accountCreateQuery,[savedUser.rows[0]._id, balance ]);

        const token = jwt.sign({
            userId:savedUser.rows[0]._id // jarurat padi tho password field bhi add kar dunga usmai hashedpassword dunga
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
