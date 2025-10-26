import jwt, { JwtPayload } from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";
import { JWT_SECRET } from "./config";

export const authMiddleware = (req:Request, res:Response, next:NextFunction) => {
    console.log("M0")
    const authHeader = req.headers.authorization;
    console.log("M1")
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(403).json({});
    }
    console.log("M2")
    
    const token = authHeader.split(' ')[1];
    
    console.log("M3")
    try {
        const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
        console.log("M4")
        
        req.userId = decoded.userId;
        console.log("M5")

        next();
    } catch (err) {
        return res.status(403).json({
            message:"Middleware Error"
        });
    }
};
