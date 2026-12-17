
import { BAD_REQUEST, CONFLICT, INTERNAL_SERVER_ERROR, OK } from "../constants/http.js";
import catchErrors from "../utils/catchError.js";
import { User } from "../models/User.js";

export const registerHandler = catchErrors(
    async(req, res, next)=>{
        //validate request
        try {
            const {userName, email, password} = req.body;
    
            if(!userName || !email || !password){
                return res.status(BAD_REQUEST).json({
                    error :"All imput fields are must be filled"
                })
            }
    
            const existing = await User.findOne({email})
            if(existing){
                return res.status(CONFLICT).json({
                    error:"User already exisit, please sign in"
                })
            }
    
            const user = await User.create({
                userName,
                password,
                email
            })
    
            res.status(OK).json({
                message : "user created successfully",
                data : user
            })
        } catch (error) {
            res.status(INTERNAL_SERVER_ERROR).json({
                error: "Something went wrong when this account creation"
            })
        }
        //call service

        //return response
    }
)