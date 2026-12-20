import express, { type Application, type Request, type Response } from "express"

import bcrypt from "bcrypt"
import config from "./config/env";
import { initDB, pool } from "./config/db";
const app:Application = express()
const port = 8000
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
app.post("/api/v1/auth/signup", async (req: Request, res: Response) => {
    try {
        const { name, email, password, role } = req.body;

        // Password hash
        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(`
            INSERT INTO users(name, email, password, role)
            VALUES($1, $2, $3, $4)
            RETURNING id, name, email, role, created_at, updated_at
        `, [name, email, hashedPassword, role || "attendee"]);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
});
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
app.listen(config.port, () => {
  console.log(`The server is running successfully on port ${config.port}`)
})