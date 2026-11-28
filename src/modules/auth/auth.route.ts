import { Router } from "express";
import { authController } from "./auth.controller.js";


const router = Router();

// Signup
router.post("/signup",authController.registerUser);

// login
router.post("/login",authController.loginUser);


export const authRoute = router;