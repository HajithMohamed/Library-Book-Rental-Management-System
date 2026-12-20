
import { BAD_REQUEST, CONFLICT, INTERNAL_SERVER_ERROR, NOT_FOUND, OK, UNAUTHERIZED } from "../constants/http.js";
import catchErrors from "../utils/catchError.js";
import {registerUser,loginUser, logoutUser} from "../service/auth.servicee.js";

export const registerHandler = catchErrors(
    async(req, res, next)=>{
        //validate request
        const {userName, email, password} = req.body;

        if(!userName || !email || !password){
            return res.status(BAD_REQUEST).json({
                error :"All imput fields are must be filled"
            })
        }
        //call service
        const token = await registerUser(userName, email, password);

        //return response
        res.status(OK).json({
            message : "User registered successfully",
            token
        })
    }
)

export const loginHandler = catchErrors(
    async(req, res, next)=>{
        //validate request
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(BAD_REQUEST).json({
                error :"All imput fields are must be filled"
            })
        }
        //call service
        //NEED req.user = user information to be sent to the client for further use
        //const token = await loginUser(email, password);
        const token = await loginUser(email, password);

        //return response
        res.status(OK).json({
            message : "User logged in successfully",
            token
        })
    }
)

export const logoutHandler = catchErrors(
    async(req, res, next)=>{
        //validate request
        const {token} = req.body;       
        //call service
        const result = await logoutUser(token);
        //return response
        res.status(OK).json(result);
    }
)

