import { asyncHandler } from "../utils/AsyncHandlear.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../modals/User.modals.js";
import { ApiResponse } from "../utils/Apiresponce.js";
import mongoose from "mongoose";

const watchHistory = asyncHandler(async (req, res) => {

    const user = User.aggregate([
        {
            $match: {
                _id: mongoose.Types.ObjectId(req?.user?._id)
            }
        },
        {
            $lookup: {
                from: "videos",
                localField: "watchHistory",
                foreignField: "owner",
                as: "watchedVideos",
                pipeline: [
                    {
                        $lookup: {
                            from: "users",
                            localField: "owner",
                            foreignField: "_id",
                            as: "owner",
                            pipeline: [
                                {
                                    $project: {
                                        usename: 1,
                                        fullName: 1,
                                        avatar: 1
                                    }
                                },
                                {
                                    $addFields: {
                                        owner: {
                                            $first: "owner"
                                        }
                                    }
                                }
                            ],
                        }
                    }
                ],
            }
        }
    ])

    if(!user){
        throw new ApiError(404, "User not found")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(200, user[0], "Watch history fetched successfully")
    )
})

export { watchHistory };

