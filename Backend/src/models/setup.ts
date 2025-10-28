import poolClient from "../db";
import path from 'path'
import fs from 'fs';

const sqlFilePath = path.join(__dirname, 'usermodel.sql' );

const sql = fs.readFileSync(sqlFilePath , 'utf-8');

export const initDB = async ()=>{
    try{
        await poolClient.query(sql);
        console.log("Table Created (if not exisited)");
    }
    catch(err){
        console.error("Error creating tables : ",err);
    }
}