import type { Request, Response, NextFunction } from "express";

export function errorHandler(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
): void {
    if(res.headersSent){
        return next(err)
    }
    const status = 500
    const message = "Internal Server error"
    //console.error(err)
    res.status(status).json({error:status,message:message})
}