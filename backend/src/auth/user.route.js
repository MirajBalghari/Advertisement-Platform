import e from "express";
import {
  login,
  logOut,
  signUp,
  userProfile,
  verificationCode,
} from "./user.controller.js";
import { authToken } from "../middlewares/authToken.js";

const router = e.Router();

router.post("/sign-up", signUp);
router.post("/login", login);
router.post("/verification", verificationCode);
router.get("/userProfile", authToken, userProfile);
router.get("/logout", authToken, logOut);

export default router;
