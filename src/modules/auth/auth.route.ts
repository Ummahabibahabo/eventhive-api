import { Router} from "express";
import { authController } from "./auth.controller";

const router = Router()
router.post("/signup",authController.createSignupUser );
router.post("/login",authController.createLoginUser );
export const authRouter=router