// import {connectDB} from "../../../lib_db";
// import Paste from "../../../models_Paste";
import { connectDB } from "@/lib/db";
import Paste from "@/models/Paste";


// import { connectDB } from "../../../lib/db";
// import Paste from "../../../models/Paste";

function getNow(req){
  if(process.env.TEST_MODE==="1" && req.headers["x-test-now-ms"]){
    return new Date(Number(req.headers["x-test-now-ms"]));
  }
  return new Date();
}
export default async function handler(req,res){
  const {id}=req.query;
  await connectDB();
  const paste = await Paste.findById(id);
  if(!paste) return res.status(404).json({error:"Not found"});
  const now = getNow(req);
  if(paste.ttl_seconds){
    const expiresAt = new Date(paste.created_at.getTime()+paste.ttl_seconds*1000);
    if(now>expiresAt) return res.status(404).json({error:"Expired"});
  }
  if(paste.max_views!==null && paste.views>=paste.max_views){
    return res.status(404).json({error:"View limit exceeded"});
  }
  paste.views+=1; await paste.save();
  const remaining_views = paste.max_views===null?null:paste.max_views-paste.views;
  const expires_at = paste.ttl_seconds?new Date(paste.created_at.getTime()+paste.ttl_seconds*1000):null;
  return res.status(200).json({content:paste.content,remaining_views,expires_at});
}
