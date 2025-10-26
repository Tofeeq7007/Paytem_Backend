import mongoose from "mongoose";
const {Schema} = mongoose;


const userSchema = new Schema({
    username:{
        type:String,
        required:true
    },
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
    },
    password:{
        type:String,
        required:true
    },
    },
    {timestamps:true}
);

const Account = new Schema({
    userId:{
        type:Schema.Types.ObjectId,
        ref:"User", 
    },
    balance:{
        type:Number,
        default:0.0
    }
})
export const AccountModel = mongoose.model("Account",Account);
const User = mongoose.model("User",userSchema);
export default User;