import express, { type Application, type Request, type Response } from "express"
import { Pool } from "pg"
import bcrypt from "bcrypt"
const app:Application = express()
const port = 8000
// Middlerware
app.use(express.json());
app.set("json spaces", 4)
// neon database url
const pool = new Pool({
    connectionString:"postgresql://neondb_owner:npg_XkeGb16lZoVO@ep-wandering-mud-bo66bsp8.c-11.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
    
})
const initDB = async () => { 
   try {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            role VARCHAR(255) NOT NULL DEFAULT 'attendee'
                CHECK (role IN ('attendee', 'organizer')),
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        )
    `)
    console.log("Database connected successfully!!")
} catch (error) {
    console.log(error)
}
}
initDB()
console.log(initDB)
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
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
});
app.listen(port, () => {
  console.log(`The server is running successfully on port ${port}`)
})