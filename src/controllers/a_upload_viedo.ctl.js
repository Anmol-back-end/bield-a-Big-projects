import { asyncHandler } from "../middleware/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Viedo } from "../modals/Viedo.modals.js";

const uploadVideo = asyncHandler(async (req, res) => {
    const userId = req?.user?.id;
    const { title, description, publish } = req?.body;
    const videoFile = req?.files?.video?.path;
    const thumbnailFile = req?.files?.thumbnail?.path;

    if (!(userId && title && description && videoFile && thumbnailFile )) {
        throw new ApiError(400, "All fields are required");
    }

    const video = await uplodeFileOnCloudinary(videoFile);
    const thumbnail = await uplodeFileOnCloudinary(videoFile);

    await deleteFiles(videoFile);
    await deleteFiles(thumbnail);

    if (!(video?.secure_url && thumbnail?.secure_url)) {
        throw new ApiError(404, "somting went wrong please try again")
    }

    const newVideo = await Viedo.create({
        owner: userId,
        viedofile: video.secure_url,
        thumbnail : thumbnail.secure_url,
        title : title,
        description : description,
        duration : video.duration,
        ispublished: publish
    });

    return res
    .status(201)
    .json(
        new ApiResponse(
            201,
            newVideo,
            "viedo uploaded successfully",
        )
    )
});

export {
    uploadVideo
};
