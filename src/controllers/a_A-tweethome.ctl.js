import mongoose from "mongoose";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/AsyncHandlear";
import { Tweet } from "../modals/tweet.modals";
import { ApiResponse } from "../utils/Apiresponce";

const tweet = asyncHandler(async (req, res) => {

    const user = req?.user?._id;

    if (!user) {
        throw new ApiError(401, "user not found")
    }

    const post = await Tweet.aggregate([
        {
            $lookup: {
                from: "likes",
                localField: "_id",
                foreignField: "tweet",
                as: "likebytweet"
            }
        },
        {
            $addFields: {
                likebytweet: {
                    $size: "$likebytweet"
                }
            }
        }
    ])

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                post,
                "archive tweet data( post )"
            )
        )

})

export { tweet }