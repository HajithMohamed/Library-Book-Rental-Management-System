import { Schema, model, Document } from "mongoose";
import bcrypt from "bcrypt";

export interface userIntrface extends Document {
    userName : string,
    email :string,
    password :string,
    comparePassword(condidate:string):Promise<boolean>
}

const userSchema = new Schema<userIntrface>(
    {
        userName:{
            type: String,
            required:true,
            unique:true,
            trim:true
        },
        email:{
            type: String,
            required:true,
            unique:true,
            trim:true,
            lowercase:true
        },
        password:{
            type: String,
            required:true,
        }
    },{timestamps:true}
)

userSchema.pre("save", async function (){
    if(!this.isModified("password")) {
        return ;
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt)
    
})

userSchema.methods.comparePassword = function (condidate:string){
    return bcrypt.compare(condidate, this.password)
};

export const User = model<userIntrface>("User",userSchema);