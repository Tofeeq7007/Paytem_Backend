import { Request, Response } from "express";
import mongoose, { Mongoose } from "mongoose";
import poolClient from "../db";

export const currentBalance = async(req:Request,res:Response) =>{

    const userId = req.userId;
    try{
        const query = `SELECT balance FROM accounts WHERE userId = $1`

        console.log("Balance Check")
        const result = await poolClient.query(query,[userId]);

        return res.json({
            balance:result.rows[0].balance/100
        });
    }
    catch(err){
        console.log("currentBalacne error : " , err);
        return res.status(500).json({message:"Error in fetching balance"})
    }
}

export const transaction = async(req:Request,res:Response)=>{
    
    const client = await poolClient.connect(); // dedicated connection liya for transaction
    console.log("Trans 1")
    try{
        console.log("Trans 2")
        const {amount,to} = req.body; // {amount: 200 , to: userId of Reciever}
        const userId = req.userId;
        console.log("Trans 3")
        const transferAmount = parseInt(amount)*100;
        
        // connection established
        await client.query('BEGIN'); 
        console.log("Trans 4")
        
        const senderBalanceQuery = `SELECT balance FROM accounts WHERE userId = $1 FOR UPDATE`
        
        const senderBalanceResult = await client.query(senderBalanceQuery,[userId]);
        
        // Sender pe pese hai ki nahi ?    
        console.log("Trans 5")
        if(senderBalanceResult.rows[0].balance < transferAmount){
            await client.query('ROLLBACK');
            return res.status(403).json({message:"Insufficient Balance"});
        }
        console.log("Trans 6")
        
        // Receiver Jinda hai ki nahi ?
        const receiverBalanceQuery = `SELECT balance FROM accounts WHERE userId = $1 FOR UPDATE`
        console.log("Trans 7")
        
        const receiverBalanceResult = await client.query(receiverBalanceQuery,[to]);
        
        if(receiverBalanceResult.rows.length === 0){
            await client.query('ROLLBACK');
            return res.status(403).json({
                message: "Receiver Not found "
            });
        }
        console.log("Trans 8")
        
        await client.query(
            `UPDATE accounts SET balance = balance - $1 WHERE userId = $2`,
            [transferAmount,userId]
        );
        console.log("Trans 9")
        await client.query(
            `UPDATE accounts SET balance = balance + $1 WHERE userId = $2`,
            [transferAmount,to]
        );
        console.log("Trans 10")
        
        await client.query('COMMIT');
        
        console.log("Trans 11")
        return res.json({
            message:"Transaction Successful"
        });
        

    }
    catch(err){
        await client.query('ROLLBACK');
        console.log("Transaction error :", err)
        return res.status(500).json({
            message: "INternal server Error"
        })

    }
    finally{
        client.release()
    }
    

}