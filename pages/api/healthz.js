// import {connectDB} from "../../../lib_db";
// import { connectDB } from "../../../lib/db";

import { connectDB } from "@/lib/db";


export default async function handler(req,res){
  try {await connectDB(); return res.status(200).json({ok:true});}
  catch(e){return res.status(500).json({ok:false});}
}
