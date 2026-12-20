const getEnv = (key:string, dataValuse?: string):string=>{
    const value = process.env[key]||dataValuse;

    if(value===undefined){
        throw new Error(`Missing environment variable ${key}`);

    }
    return value;
}

export const MONGO_URI = getEnv("MONGO_URI")
export const PORT = process.env.PORT
export const JWT_Secret = process.env.JWT_SECRET