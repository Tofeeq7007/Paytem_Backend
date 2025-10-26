import { Request, Response } from "express";
import zod from "zod";
import User from "../models/usermodel";

const updateBody = zod.object({
	password: zod.string().optional(),
    firstName: zod.string().optional(),
    lastName: zod.string().optional(),
})

export const UpdateDetails = async(req:Request,res:Response)=>{

    const { success } = updateBody.safeParse(req.body)
    if (!success) {
        res.status(411).json({
            message: "Error while updating information"
        })
    }
        console.log(req.userId);
        console.log("Did it work?")
        console.log(req.body);
		await User.updateOne({ _id: req.userId }, req.body);
	
    res.json({
        message: "Updated successfully"
    })
}