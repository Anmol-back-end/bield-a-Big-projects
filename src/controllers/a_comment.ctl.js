import  { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { Comment } from "../modals/comments.modals.js";
import { ApiResponse } from "../utils/Apiresponce.js";

const comment = asyncHandler(async (req, res) => {
  
    const userId = req?.user?._id;
    const { content } = req?.body;
    const viedoId = req?.params?.viedoId;

    if (!userId) {
        throw new ApiError(404, "User not found");
    }

    const comment = await Comment.create({
        content: content,
        viedo:viedoId,
        owner:userId
    })

    return res
    .status(200)
    .json(
       new ApiResponse(
        200,
        comment,
        "comment uploaded successfully"
       )
    )

});

export { 
    comment 
};