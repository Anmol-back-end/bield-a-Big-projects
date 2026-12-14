import { User } from "../modals/User.modals.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/Apiresponce.js";
import { asyncHandler } from "../utils/AsyncHandlear.js";

const changecurrantPassword = asyncHandler(async (req, res) => {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req?.user?._id);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const isPasswordValid = await user.isPasswordCorrect(oldPassword);

    if (!isPasswordValid) {
        throw new ApiError(401, "Old password is incorrect");
    }

    if(isPasswordValid && oldPassword === newPassword){
        throw new ApiError(400, "New password cannot be the same as the old password");
    }

    if (isPasswordValid) {
        user.password = newPassword;
        await user.save({ validateBeforeSave: true });
    }

    return res.status(200).json(
        new ApiResponse(200,
             {},
            "Password changed successfully"
        )
    )

})

export {changecurrantPassword};