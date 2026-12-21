import { Like } from "../modals/likes.modals";
import { ApiError } from "../utils/ApiError";
import { ApiResponse } from "../utils/Apiresponce";
import { asyncHandler } from "../utils/AsyncHandlear";

const likectl = asyncHandler(async (req, res) => {

    const { id } = req?.params;
    const { type } = req?.body;

    const user = req?.user?._id;

    if (!user) {
        throw new ApiError(404, "please login user")
    }

    let viedoId;

    if (type === "viedo") {
        viedoId = id
    }

    let tweetId;

    if (type === "tweet") {
        tweetId = id
    }


    const like = await Like.create({
        viedo: viedoId,
        likedBy: user,
        tweet: tweetId,
    })

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                like,
                "user like successfully archive"
            )
        )

})

export {
    likectl
};