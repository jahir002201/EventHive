import type { Jwt, JwtPayload } from "jsonwebtoken";
import { pool } from "../../config/db.js";
import config from "../../config/env.js";
import type { ILoginPayload, IRegisterPayload } from "./auth.interface.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppError } from "../../utils/AppError.js";

// Signup
const registerUserDB = async(payload: IRegisterPayload)=>{
    const {name, email, password, role = "attendee"} = payload;

    // Validation
    if (!name || !email || !password) {
        throw new AppError(400, "All fields are required");
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        throw new AppError(400, "Invalid email address");
    }

    if (!["attendee", "organizer"].includes(role)) {
        throw new AppError(400, "Invalid user role");
    }

    const emailExists = await pool.query(
        "SELECT id FROM users WHERE email = $1",
        [email]
    );

    if(emailExists.rows.length > 0){
        throw new AppError(409, "Email already registered");
    }

    // Hash Password
    const hashPassword = await bcrypt.hash(password, 10);

    // Create User
    const result = await pool.query(
        `INSERT INTO USERS (name, email, password,role)
        VALUES ($1,$2,$3,$4)
        RETURNING *`,
        [name, email, hashPassword, role]
    );

    delete result.rows[0].password;
    return result.rows[0];
}

// Login
const loginUserDB = async(payload: ILoginPayload)=>{
    const {email, password} = payload;

    // Validation
    if (!email || !password) {
        throw new AppError(400, "Email and password are required");
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        throw new AppError(400, "Invalid email address");
    }

    // Uesr
    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    if(result.rows.length == 0){
        throw new AppError(401, "Invalid email or password");
    }

    const user = result.rows[0];

    // Check Password
    const userPassword = await bcrypt.compare(password,user.password);

    if(!userPassword){
        throw new AppError(401, "Invalid email or password");
    }

    // JWT payload
    const jwtPayload = {
        id: user.id,
        role: user.role,
    };

    // Generate JWT
    const token = jwt.sign(jwtPayload, config.JWT_SECRET,{
        expiresIn: "1d",
    });

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
};

export const authservice = {
    registerUserDB,
    loginUserDB,
}