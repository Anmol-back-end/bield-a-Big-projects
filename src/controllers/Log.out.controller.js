import { User } from "../modals/User.modals.js";
import { ApiResponse } from "../utils/Apiresponce.js";
import { asyncHandler } from "../utils/AsyncHandlear.js";


export const logout = asyncHandler(async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $unset: {
                refreshToken:1 // this remove the field from the document
            },
        },
        {
            new: true
        }
    )

    const options = {
        httpOnly: true,
        secure: true,
    }

    return res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(new ApiResponse(201, {}, "user log out"))
})