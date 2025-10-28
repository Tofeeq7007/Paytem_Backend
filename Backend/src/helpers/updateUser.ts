import { Request, Response } from "express";
import zod from "zod";
import poolClient from "../db";
import bcrypt from 'bcrypt';
const updateBody = zod.object({
	password: zod.string().optional(),
    firstName: zod.string().optional(),
    lastName: zod.string().optional(),
})
export const UpdateDetails = async(req:Request,res:Response)=>{

    const { success } = updateBody.safeParse(req.body)
    if (!success) {
        return res.status(411).json({
            message: "Error while updating information"
        });
    }
        const userId = req.userId;
        const {firstName , lastName,password} = req.body;

        console.log("USERID",userId);
        console.log("BODY",req.body);

        try{
            
            const fields : string[] = [];
            const values :  string[] = [];
            let index = 1;
            console.log("U1")
            if(firstName){
                fields.push(`firstName = $${index++}`)
                values.push(firstName);
            }
            console.log("U2")
            if(lastName){
                fields.push(`lastName = $${index++}`)
                values.push(lastName);
            }
            console.log("U3")
            if(password){
                const hashpassword = await bcrypt.hash(password,6);
                fields.push(`password = $${index++}`)
                values.push(hashpassword);
            }
            console.log("U4")
            if(fields.length ===0){
                return res.status(400).json({
                    message:"No changes made"
                })
            }
            console.log("U5")
            values.push(userId as string);
            console.log("U6")
            
            const updateQuery = `UPDATE users SET ${fields.join(",")} , updated_at = CURRENT_TIMESTAMP WHERE _id = $${index}`
            console.log("U7")
            
            await poolClient.query(updateQuery,values);
            console.log("U8")

            return res.json({
                message:"Successfully updated"
            })


        }
        catch(err){
            console.log("Error in updating user details : " , err)
            return res.status(500).json({
                message:`Internal Server Error`
            });
        }

    
}