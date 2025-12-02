import e from "express";
import { googleCallbackController } from "./userwithGoogle.controller.js";
import passport from "./userwithGoogle.service.js";
const router = e.Router();

router.get(
  "/google",
  passport.authenticate("google", {
    session: false,
    scope: ["profile", "email"],
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/login",
  }),
  googleCallbackController
);

export default router;
