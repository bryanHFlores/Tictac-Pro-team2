import type { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError.js";

export function errorHandler(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
): void {
    //console.log("Is AppError:", err instanceof AppError);
    if(res.headersSent){
        return next(err)
    }
    let status = 500
    let message = "Internal Server error"

    if(err instanceof AppError){
        message = err.message 
        status = err.statusCode
    }
    //console.error(err)
    res.status(status).json({error:status,message:message})
}