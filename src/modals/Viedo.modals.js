import mongoose , {Schema} from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";


const viedoSchema = new Schema(
    {
        owner:{
            type:Schema.Types.ObjectId,
            ref:"User"
        },
        viedofile:{
            type:String, //cloudnary uri
            requried:true
        },
        thumbnail:{
            type:String, //cloudnary uri
            requried:true
        },
        title:{
            type:String,
            requried:true
        },
        description:{
            type:String,
            requried:true
        },
        duration:{
            type:Number, // cloudnary se
            requried:true
        },       
        ispublished:{
            type:Boolean,
            requried:true
        }
    },{
        timestamps:true
    }
)

viedoSchema.plugin(mongooseAggregatePaginate);

export const Viedo = mongoose.model("Viedo",viedoSchema)


