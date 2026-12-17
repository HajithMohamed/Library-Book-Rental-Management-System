import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser"
import connectToDb from "./config/db.js";
import errorHandler from "./middleware/error-handler-middleware.js";
import authroutes from "./routes/auth.rutes.js";
import { PORT } from "./constants/env.js";

const app = express();


app.use(express.json());
app.use(express.urlencoded({
    extended:true
}))
app.use(
    cors({
        //origin: App_ORIGIN,
        credentials:true
    })
)

app.use(cookieParser())

app.use(errorHandler)

app.use("/api/auth",authroutes)

app.listen(PORT,async()=>{
    console.log(`Server is listening on Port ${PORT}`)
    await connectToDb()
})
