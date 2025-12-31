// import {connectDB} from "../../lib_db";
// import Paste from "../../models_Paste";

import { connectDB } from "@/lib/db";
import Paste from "@/models/Paste";


// import { connectDB } from "../../../lib/db";
// import Paste from "../../../models/Paste";

export default async function handler(req,res){
  if(req.method!=="POST") return res.status(405).json({error:"Method not allowed"});
  const {content,ttl_seconds,max_views}=req.body;
  if(!content||typeof content!=="string"||content.trim()==="")
    return res.status(400).json({error:"Invalid content"});
  if(ttl_seconds && (!Number.isInteger(ttl_seconds)||ttl_seconds<1))
    return res.status(400).json({error:"Invalid ttl_seconds"});
  if(max_views && (!Number.isInteger(max_views)||max_views<1))
    return res.status(400).json({error:"Invalid max_views"});
  await connectDB();
  const paste = await Paste.create({content,ttl_seconds,max_views});
  const baseUrl = process.env.VERCEL_URL?`https://${process.env.VERCEL_URL}`:`http://localhost:3000`;
  return res.status(201).json({id:paste._id,url:`${baseUrl}/p/${paste._id}`});
}

// export default async function handler(req,res){
//   if(req.method !== "POST")
//     return res.status(405).json({ error: "Method not allowed" });

//   const {content, ttl_seconds, max_views} = req.body;
//   if(!content || content.trim()==="")
//     return res.status(400).json({ error: "Invalid content" });

//   await connectDB();
//   const paste = await Paste.create({content, ttl_seconds, max_views});
//   const baseUrl = process.env.VERCEL_URL ? 
//     `https://${process.env.VERCEL_URL}` : "http://localhost:3000";

//   return res.status(201).json({
//     id: paste._id,
//     url: `${baseUrl}/p/${paste._id}`
//   });
// }

