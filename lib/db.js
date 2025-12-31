// import mongoose from "mongoose";
// let conn = null;

// export async function connectDB(){
//   if(conn) return conn;
//   conn = await mongoose.connect(process.env.MONGODB_URI);
//   return conn;
// }



// lib/db.js
import mongoose from "mongoose";

let conn = global.mongooseConn;

if (!conn) {
  conn = global.mongooseConn = { isConnected: null };
}

export async function connectDB() {
  if (conn.isConnected) return;

  if (!process.env.MONGODB_URI) {
    throw new Error("❌ MONGODB_URI is not defined in .env file");
  }

  const db = await mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  conn.isConnected = db.connections[0].readyState;
  console.log("✅ MongoDB Connected");
}
