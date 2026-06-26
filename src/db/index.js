import mongoose from 'mongoose'
import { DB_NAME } from '../constant.js';


const connectDB = async () => {
    try {
        console.log(DB_NAME);
        console.log(process.env.MONGODB_URI);


        const connection = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        // console.log("\n MONGODB Connected : ",connection);
        console.log("\n MONGODB Connected : ", connection.connection.host);

    } catch (error) {
        console.log("\n MONGODB Connected : ", connection.connection.host);

    }
}

export default connectDB
