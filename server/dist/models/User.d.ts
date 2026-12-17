import { Document } from "mongoose";
export interface userIntrface extends Document {
    userName: string;
    email: string;
    password: string;
    comparePassword(condidate: string): Promise<boolean>;
}
export declare const User: import("mongoose").Model<userIntrface, {}, {}, {}, Document<unknown, {}, userIntrface, {}, import("mongoose").DefaultSchemaOptions> & userIntrface & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, userIntrface & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=User.d.ts.map