import type{NextFunction, Request, Response, } from 'express';

const errorMiddleware = (error:any, req: Request, res: Response, next: NextFunction)=>{
    // All Error
    res.status(500).json({
    success: false,
    message: error.message || "Internal Server Error",
  });
};

export default errorMiddleware;