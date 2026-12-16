import mongoose from "mongoose";
const connectToDb = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Database conncted successfully");
    }
    catch (error) {
        console.log('Could not connect to t database', error);
        process.exit(1);
    }
};
export default connectToDb;
//# sourceMappingURL=db.js.map