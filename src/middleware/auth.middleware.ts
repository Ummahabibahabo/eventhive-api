import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../config/env";
import { pool } from "../config/db";
import type { UserRole } from "../type";
const auth = (...roles:UserRole[]) => {
    console.log(roles) 
    return async (req:Request, res:Response, next:NextFunction) => { 
   
    // console.log(req.headers.authorization)
    const token = req.headers.authorization;
    if (!token) { 
        res.status(401).json({
            success: false,
            message: "Unauthorized access!!",
            
        });
    }
    const decode = jwt.verify(token as string, config.jwt_secret)as JwtPayload
    console.log(decode)
    const user = await pool.query(`
SELECT * FROM users WHERE id=$1`, [decode.id]);
    // console.log(user.rows[0])
    if (user.rowCount === 0) { 
         res.status(404).json({
            success: false,
            message: "User Not Found!!", 
        });
        }
         if (roles.length && !roles.includes(user.rows[0].role)) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden access!!",
                });
        }
            (req as any).userId=user.rows[0].id
     next();
} 
   
}
export default auth