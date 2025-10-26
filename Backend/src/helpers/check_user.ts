import z from "zod";
export const check_signup = (body : any)=>{
    
    const schema = z.object({
        username : z.string()
                    .min(3,{message:'Username must be at least 3 characters'})
                    .max(50,{message:'Username cannot exceed 12 characters'})
                    .refine((value) => /^[a-zA-Z0-9]+$/.test(value), {
                        message: 'Username can only contain letters and numbers'},
                    ),
        firstName : z.string().min(3,{message:'First Name must be at least 3 characters'})
                     .max(50,{message:'First Name cannot exceed 50 characters'}),
        password : z.string().min(6,{message:'Password must be at least 6 characters'})
                            .max(50,{message:'Password cannot exceed 50 characters'})
                            .refine((value) => /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(value), {
                                message: 'Password must contain at least one letter and one number'},
                            ),
        lastName : z.string().optional()
    })                         
    
    const result = schema.safeParse(body);
    return result;
}
export const check_signin = (body : any)=>{
    
    const schema = z.object({
        username : z.string()
                    .min(3,{message:'Username must be at least 3 characters'})
                    .max(50,{message:'Username cannot exceed 12 characters'})
                    .refine((value) => /^[a-zA-Z0-9]+$/.test(value), {
                        message: 'Username can only contain letters and numbers'},
                    ),
        password : z.string().min(6,{message:'Password must be at least 6 characters'})
                            .max(50,{message:'Password cannot exceed 50 characters'})
                            .refine((value) => /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(value), {
                                message: 'Password must contain at least one letter and one number'},
                            ),
    })                         
    
    const result = schema.safeParse(body);
    return result;
}
