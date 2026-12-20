import express, { type Application, type Request, type Response } from "express"

import { initDB, pool } from "./config/db";
import { authRouter } from "./modules/auth/auth.route";
const app:Application = express()

// Middlerware
app.use(express.json());
app.set("json spaces", 4)
// neon database url
initDB()
app.get('/', (req:Request, res:Response) => {
    res.status(200).json({
        success: true,
        message: "This is root route",
        author:"PH"
    })
})
app.use("/api/v1/auth",authRouter)
app.get("/api/v1/auth/signup", async (req:Request, res:Response) => { 
    try {
        const result = await pool.query(`
SELECT*FROM users`);
 res.status(201).json({
            success: true,
            message: "User retrived successfully",
            data: result.rows
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
})

export default app