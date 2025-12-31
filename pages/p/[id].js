// import {connectDB} from "../../lib_db";
// import Paste from "../../models_Paste";

// import { connectDB } from "../../../lib/db";
// import Paste from "../../../models/Paste";

// ------------
import { connectDB } from "@/lib/db";
import Paste from "@/models/Paste";

export async function getServerSideProps({params,req}){
  await connectDB();
  const paste = await Paste.findById(params.id);
  const now = new Date();
  if(!paste) return {notFound:true};

  if(paste.ttl_seconds){
    const expiresAt = new Date(paste.created_at.getTime()+paste.ttl_seconds*1000);
    if(now>expiresAt) return {notFound:true};
  }
  if(paste.max_views!==null && paste.views>=paste.max_views) return {notFound:true};
  paste.views+=1; await paste.save();
  return {props:{content:paste.content}};
}

export default function Page({content}){
  return <div style={{padding:"20px",fontFamily:"sans-serif"}}><pre>{content}</pre></div>
}

