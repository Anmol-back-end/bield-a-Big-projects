import { asyncHandler } from '../utils/AsyncHandlear.js';
import { uplodeFileOnCloudinary } from '../utils/Cloudinary.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/Apiresponce.js';
import { deleteFiles } from '../utils/deletefiles.js';
import { User } from "../modals/User.modals.js";


const updateAvatar = asyncHandler(async (req, res) => {

    const avatarLocalPath = req.file?.path;

    if (!avatarLocalPath) {
        return res.status(400).json({ message: 'No file uploaded' });
    }

    const avatar = await uplodeFileOnCloudinary(avatarLocalPath);
    await deleteFiles(avatarLocalPath);

    if (!avatar.url) {
        throw new ApiError(404, "somting went wrong please try again")
    }

    const user = await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {
                avatar: avatar.url
            }
        },
        { new: true }
    ).select("-password -refreshToken");

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                user,
                "avatar updated successfully",
            )
        );

})



const updatecoverImage = asyncHandler(async (req, res) => {

    const coverImageLocalPath = req.file?.path;

    if (!coverImageLocalPath) {
        return res.status(400).json({ message: 'No file uploaded' });
    }

    const coverImage = await uplodeFileOnCloudinary(coverImageLocalPath);
    await deleteFiles(coverImageLocalPath);

    if (!coverImage.url) {
        throw new ApiError(404, "somting went wrong please try again")
    }

    const user = await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {
                coverImage: coverImage.url
            }
        },
        { new: true }
    ).select("-password -refreshToken");

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                user,
                "cover image updated successfully",
            )
        );

})

export { updateAvatar, updatecoverImage };