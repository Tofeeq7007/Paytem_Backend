import { Request, Response } from "express";
import { AccountModel } from "../models/usermodel";
import mongoose, { Mongoose } from "mongoose";

export const currentBalance = async(req:Request,res:Response) =>{
    const account  = await AccountModel.findOne({
        userId:req.userId
    })
    if(!account){
        // Generally Middleware hi kam tamam kar dega
        return res.status(401).json({message:"User not found"})
    }
    res.json({
        balance:account.balance/100
    })
}

export const transaction = async(req:Request,res:Response)=>{

    const session = await mongoose.startSession();
    session.startTransaction();
    
    try{
        let {amount , to} = req.body;
        amount *= 100;
        console.log(amount);
        console.log(typeof amount)
        const account = await AccountModel.findOne({
            userId:req.userId
        }).session(session);
        if(!account){
            await session.abortTransaction();
            await session.endSession();
            return res.status(401).json({message:"Sender not found"});
        }
        let senderBalance = account.balance;
        if(senderBalance< amount){
            await session.abortTransaction();
            await session.endSession(); 
            return res.status(403).json({message:"Insufficient Balance"});
        }
    
        const receiver = await AccountModel.findOne({
            userId:to
        }).session(session);
    
        if(!receiver){
            await session.abortTransaction();
            await session.endSession();   
            return res.status(403).json({message:"Receiver Not Found"});
        }
    
        await AccountModel.updateOne({userId:req.userId},{$inc:{balance:-amount}},).session(session);
        await AccountModel.updateOne({userId:to},{$inc:{balance:amount}}).session(session);
    
    
        session.commitTransaction();
        
        return res.json({
            message:"Transaction Successful"
        })
    }
    catch(err){
        await session.abortTransaction();
        console.error("Transaction Failed :",err);
        return res.status(500).json({message:"Transaction Failed"});
    }
    finally{
        await session.endSession();
    }


}