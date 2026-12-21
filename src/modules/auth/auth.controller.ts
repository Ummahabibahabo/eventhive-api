import type { Request, Response } from "express";
import { authService } from "./auth.service";



const createSignupUser = async (req: Request, res: Response) => {
    try {
        const result = await authService.createSignupUserIntoDB(req.body);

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
};

const createLoginUser = async (req: Request, res: Response) => {
    try {
        const result = await authService.createLoginUserIntoDB(req.body);

        res.status(201).json({
            success: true,
            message: "Login successful",
            data: result
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};
const getAllUsers= async (req:Request, res:Response) => { 
    try {
        const result = await authService.createGetAllUsersIntoDB() ;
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
}
export const authController = {
    createSignupUser,
    createLoginUser,getAllUsers
};