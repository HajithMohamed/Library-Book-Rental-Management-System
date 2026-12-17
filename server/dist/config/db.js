import mongoose from "mongoose";
import { MONGO_URI } from "../constants/env.js";
const connectToDb = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Database conncted successfully");
    }
    catch (error) {
        console.log('Could not connect to database', error);
        process.exit(1);
    }
};
export default connectToDb;
//# sourceMappingURL=db.js.map