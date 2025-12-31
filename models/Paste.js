import mongoose from "mongoose";
const PasteSchema = new mongoose.Schema({
  content:{type:String,required:true},
  ttl_seconds:{type:Number,default:null},
  max_views:{type:Number,default:null},
  views:{type:Number,default:0},
  created_at:{type:Date,default:Date.now}
});
export default mongoose.models.Paste || mongoose.model("Paste",PasteSchema);
