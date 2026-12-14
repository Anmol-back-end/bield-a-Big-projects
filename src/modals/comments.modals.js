import mongoose , {Schema} from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";
import { Viedo } from "./Viedo.modals";

const commentSchema = new Schema({
    content:{
        type:String,
        required:true
    },
    viedo:{
        type:Schema.Types.ObjectId,
        ref:"Viedo"
    },
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },

},{
    timestamps:true
})

commentSchema.plugin(mongooseAggregatePaginate);

export const Comment = mongoose.model("Comment",commentSchema)