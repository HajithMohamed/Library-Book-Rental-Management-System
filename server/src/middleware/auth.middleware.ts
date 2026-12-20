//Create a middleware that will check if the user is authenticated before allowing access to certain routes. This middleware will verify the JWT token sent in the request headers and decode it to get the user information.

import { UNAUTHERIZED } from "../constants/http.js";
import catchErrors from "../utils/catchError.js";
import jwt from "jsonwebtoken";

const authMiddleware = catchErrors(
    async(req, res, next)=>{
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer")){
            return res.status(UNAUTHERIZED).json({
                error : "No token provided"
            })
        }
        const token = authHeader.split(" ")[1];
        if (!token) {
            return res.status(UNAUTHERIZED).json({
                error: "No token provided"
            });
        }

        try{
            const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
            if (
                typeof decoded !== "object" ||
                decoded === null ||
                typeof decoded.id !== "string" ||
                typeof decoded.email !== "string" ||
                typeof decoded.userName !== "string"
            ) {
                return res.status(UNAUTHERIZED).json({
                    error: "Invalid token"
                });
            }

            req.user = {
                id: decoded.id,
                email: decoded.email,
                userName: decoded.userName
            };
            next();
        }   
        catch(err){
            return res.status(UNAUTHERIZED).json({
                error : "Invalid token"
            })
        }       
    }
)

export default authMiddleware;