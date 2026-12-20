import { asyncHandler } from "../utils/AsyncHandlear.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/Apiresponce.js";
import { Viedo } from "../modals/Viedo.modals.js";
import mongoose from "mongoose";

const currentViedo = asyncHandler(async (req, res) => {

    const viedoId = req?.params?.viedoId

    const viedo = await Viedo.aggregate([
        {
            $match: mongoose.Types.ObjectId(viedoId)
        },
        {
            $lookup: {
                from: "likes",
                localField: "_id",
                foreignField: "viedo",
                pipeline: [
                    {
                        $count: "likeed"
                    }
                ],
                as: "likeedisViedo",
            }
        },
        {
            $lookup: {
                from: "comments",
                localField: "_id",
                foreignField: "viedo",
                as: "commentIt"
            }
        },
        {
            $lookup: {
                from: "users",
                localField: "owner",
                foreignField: "_id",
                pipeline: [
                    {
                        $lookup: {
                            from: "subscriptions",
                            localField: "_id",
                            foreignField: "channel",
                            pipeline: [
                                {
                                    $count: "subscribered"
                                }
                            ],
                            as: "subscriber"
                        }
                    }
                ],
                as: "subscribers"
            }
        },
        {
            $addFields: {
                likeedisViedo: {
                    $ifNull: [
                        {
                            $arrayElemAt: ["$likeedisViedo.likeed", 0]

                        }, 0
                    ]
                },
                subscribers: {
                    $ifNull: [
                        {
                            $arrayElemAt: ["subscribers?.subscriber?.subscribered", 0]
                        }, 0
                    ]
                },
                comment: {
                    $ifNull: [
                        {
                            $arrayElemAt: ["commentIt", 0]
                        }, 0
                    ]
                }
            }
        },
        {
            $project:{
                viedofile:1,
                thumbnail:1,
                title:1,
                description:1,
                duration:1,
                createdAt:1,
            }
        }
    ])

    if(!viedo){
        throw new ApiError(404 , "something went wrong")
    }

    return res
    .status(201)
    .json(
        new ApiResponse(
            201,
            viedo,
            "viedo play successfully"
        )
    )

})

export {
    currentViedo
}