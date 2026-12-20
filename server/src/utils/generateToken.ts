//Creating a function that will generate a JWT token for a user. This function will take in a user object and return a signed JWT token that can be used for authentication.
import jwt from "jsonwebtoken";
import type { userIntrface } from "../models/User.js";

const generateToken = (user: userIntrface) => {
    const userObject = {
        id: user._id.toString(),
        email: user.email,
        userName: user.userName
    };
    return jwt.sign(userObject, process.env.JWT_SECRET as string, { expiresIn: "1h" });
};

export default generateToken;