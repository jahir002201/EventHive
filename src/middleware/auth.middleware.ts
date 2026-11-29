import type {Request, Response ,NextFunction } from "express";
import type{UserRole} from "./auth.interface.js";
import jwt, {type JwtPayload } from "jsonwebtoken";

import config from '../config/env.js';


// Authentication
const auth = (...roles: UserRole[])=>{
    return async(req: Request, res: Response, next: NextFunction)=>{
        try{
            // Check Token
            const header = req.headers.authorization;
            const token = header?.startsWith("Bearer ") ? header.slice(7):header;

            if(!token){
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized access",
                });
            }

            // Token verify
            const decode = jwt.verify(token, config.JWT_SECRET) as JwtPayload

            // Validate payload
            if(typeof decode.id !== "number" || !["attendee", "organizer"].includes(decode.role)){
                return res.status(401).json({
                    success: false,
                    message: "Invalid token",
                });
            }

            // Check role
            if(roles.length && !roles.includes(decode.role)){
                return res.status(403).json({
                    success: false,
                    message: "Forbidden",
                });
            }

            req.user = {
                id: decode.id,
                role: decode.role,
            };

            next();

        }catch(error){
            return res.status(401).json({
                success: false,
                message: "Unauthorized access",
            });
        }
    };
};

export default auth;