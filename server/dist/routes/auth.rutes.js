import { Router } from "express";
import { registerHandler } from "../controller/auth.controller.js";
const authroutes = Router();
authroutes.post("/register", registerHandler);
export default authroutes;
//# sourceMappingURL=auth.rutes.js.map