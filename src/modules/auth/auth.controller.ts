import type {Request, Response} from 'express';
import { authservice } from './auth.service.js';



// Signup
const registerUser = async (req: Request, res: Response)=>{
    try{
        const result = await authservice.registerUserDB(req.body);
        res.status(201).json({
            success: true,
            message: "User Register Successfully!",
            data: result,
        });
    }catch(error: any){
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
    }
};

// Login
const loginUser = async (req: Request, res: Response)=>{
    try{
        const result = await authservice.loginUserDB(req.body);
        res.status(200).json({
            success: true,
            message: "Login Successfully!",
            data: result,
        });
    }catch(error: any){
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
    }
};


export const authController = {
    registerUser,
    loginUser,
};