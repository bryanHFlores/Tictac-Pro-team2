import type {  Request,  Response, NextFunction } from "express";

export function requestLogger(
    req: Request,
    res: Response,
    next: NextFunction
): void{
    const startTime = Date.now()

    res.on("finish", () => {
        const duration = Date.now() - startTime
        const log ={
        method: req.method,
        path: req.path,
        date: new Date().toISOString(),
        statusCode: res.statusCode,
        durationMs: duration
    }
    console.log(JSON.stringify(log))
});
      next()
}