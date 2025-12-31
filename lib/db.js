import mongoose from "mongoose";
let conn = null;

export async function connectDB(){
  if(conn) return conn;
  conn = await mongoose.connect(process.env.MONGODB_URI);
  return conn;
}

