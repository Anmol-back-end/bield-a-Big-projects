import { Tweet } from "../modals/tweet.modals";
import { ApiError } from "../utils/ApiError";
import { ApiResponse } from "../utils/Apiresponce";
import { asyncHandler } from "../utils/AsyncHandlear";
import { uplodeFileOnCloudinary } from "../utils/Cloudinary";


const tweetpost = asyncHandler(async (req, res) => {

    const userId = req?.user?._id;
    const post = req?.file?.post?.path;

    if(!post){
        throw new ApiError(404,"please upload post")
    }

    if(!userId){
        throw new ApiError(404,"user not found")
    } 

    const posturl = await uplodeFileOnCloudinary(post)

    if(!posturl){
        throw new ApiError(500,"something went wrong")
    }

    const postDR = await Tweet.create({
        content:posturl,
        owner:userId
    }) 

    

    return res
    .status(200)
    .json(
        new ApiResponse(
            200,
            postDR,
            "successfully uploaded your post"
        )
    )

})

export { tweetpost }
