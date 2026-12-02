import type {Request, Response} from 'express';
import { authService } from './auth.service.js';



// Signup
const registerUser = async (req: Request, res: Response)=>{
    try{
        const result = await authService.registerUserDB(req.body);
        res.status(201).json({
            success: true,
            message: "User registered successfully",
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
        const result = await authService.loginUserDB(req.body);
        res.status(200).json({
            success: true,
            message: "Login successful",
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