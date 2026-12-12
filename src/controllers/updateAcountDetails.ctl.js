import { ApiResponse } from "../utils/Apiresponce.js";
import { asyncHandler } from "../utils/AsyncHandlear.js";
import { User } from "../modals/User.modals.js";
import { ApiError } from "../utils/ApiError.js";

const updateAccountDetails = asyncHandler(async (req, res) => {
    const { fullName, email } = req.body;

    if (!fullName || !email) {
        throw new ApiError(400, "Full name and email are required");
    }

    const user = await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {
                fullName,
                email
            }
        },
        { new: true }
    ).select("-password");

    return res.status(200).json(
        new ApiResponse(200, user, "Account details updated successfully")
    );
});

export { updateAccountDetails };