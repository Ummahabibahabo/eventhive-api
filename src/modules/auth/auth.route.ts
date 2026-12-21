import { Router} from "express";
import { authController } from "./auth.controller";
import auth from "../../middleware/auth.middleware";

const router = Router()
router.post("/signup", authController.createSignupUser);
router.get("/signup",auth("attendee",  "organizer"),authController.getAllUsers)
router.post("/login", authController.createLoginUser);

export const authRouter=router