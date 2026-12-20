//We will create a service that will handle the authentication logic for our application. This service will be responsible for validating user credentials, generating JWT tokens, and managing user sessions.

import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import generateToken from "../utils/generateToken.js";

//We are usng controllers as well for this 

export const registerUser = async (userName: string, email: string, password: string) => {
    //Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new Error("User already exists");
    }
    //Create a new user 
    const newUser = new User({ userName, email, password });
    await newUser.save();

    //Generate a JWT token for the new user
    const token = generateToken(newUser);

    return token;
};  

export const loginUser = async (email: string, password: string) => {
    //Check if user exists
    const user = await User.findOne({ email });         

    if (!user) {
        throw new Error("User not found");
    }

    //Check if password is correct
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        throw new Error("Invalid credentials");
    }

    //Generate a JWT token for the logged-in user
    //NEED req.user = user information to be sent to the client for further use
    //const token = generateToken(user);
    const token = generateToken(user);
    return token;
};

export const logoutUser = async (token: string) => {
    // Invalidate the token (this can be done by adding it to a blacklist or changing the secret key)
    // For simplicity, we will just return a success message here
    return { message: "User logged out successfully" };
}
