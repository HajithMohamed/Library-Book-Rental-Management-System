import { Router } from "express";
import { registerHandler,loginHandler, logoutHandler, } from "../controller/auth.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";


const authroutes = Router();

authroutes.post("/register", registerHandler)
authroutes.post("/login", loginHandler)
authroutes.post("/logout", logoutHandler)
authroutes.get("/test-protected", authMiddleware, (req, res) => {
    res.json({ message: "This is a protected route", user: req.user });
});

export default authroutes 