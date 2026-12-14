import { asyncHandler } from "../utils/AsyncHandlear.js";
import { ApiResponse } from "../utils/Apiresponce.js";
import { User } from "../modals/User.modals.js";
import { ApiError } from "../utils/ApiError.js";

const subscribe = asyncHandler(async (req, res) => {
    const { username } = req.params;

    if (!username.trim()) {
        throw new ApiError(404, "username is required")
    }

    const channel = await User.aggregate([
        {
            $match: {
                username: username?.toLowerCase()
            }
        },
        {
            $lookup: {
                from: "subscriptions",
                localField: "_id",
                foreignField: "channel",
                as: "subscriber"
            }
        },
        {
            $lookup: {
                from: "subscriptions",
                localField: "_id",
                foreignField: "subscriber",
                as: "subscribme"
            }
        },
        {
            $addFields: {
                subscribers: {
                    $size: "$subscriber"
                },
                subscribme: {
                    $size: "$subscribme"
                },
                isSubscribed: {
                    $cond: {
                        if: {
                            $in: [
                                req?.user?._id, "$subscriptions.subscriber"
                            ]
                        },
                        then: true,
                        else: false
                    }
                }
            }
        },
        {
            $project: {
                username: 1,
                subscribers: 1,
                subscribme: 1,
                isSubscribed: 1,
                fullName: 1,
                avatar: 1,
                coverImage: 1,
                email: 1,
            }
        }

    ])

    if (!channel?.length) {
        throw new ApiError(404, "Channel not found")
    }

    return res
        .status(200)
        .json(
            new ApiResponse(200, channel[0], "Channel fetched successfully")
        )
})


export { subscribe };