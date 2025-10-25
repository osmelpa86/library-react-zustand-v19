import mongoose from "mongoose";

let isConnected = false;

export const connectMongo = async () => {
    if (isConnected) return;
    const uri = process.env.DB_CONN || '';
    if (!uri) throw new Error('MongoDb is not connect');
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri);
    isConnected = true;
    console.log('MongoDb is connect');
    mongoose.connection.on('error', (error) => {
        console.log(error);
    })
}