import express, { type Application, type Request, type Response } from "express"

import { initDB, pool } from "./config/db";
import { authRouter } from "./modules/auth/auth.route";
import { eventRouter } from "./modules/event/event.route";
import globalErrorHandler from "./middleware/error.middleware";
const app:Application = express()

// Middlerware
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended:true}))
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
app.use("/api/v1/events",eventRouter)
// Global Error
app.use(globalErrorHandler)
export default app