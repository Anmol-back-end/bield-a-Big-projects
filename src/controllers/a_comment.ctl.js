import  { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import {ApiResponse} from "../utils/ApiResponse.js";

const comment = asyncHandler(async (req, res) => {
  
    const userId = req?.user?.id;
    const { content } = req.body;
    const { videoId } = req.params;

    if (!userId) {
        throw new ApiError(404, "User not found");
    }



});

export { 
    comment 
};