import { ApiResponse } from "../utils/Apiresponce.js";
import { asyncHandler } from "../utils/AsyncHandlear.js";

const getCurrentUser = asyncHandler(async (req, res) => {
    return res.status(200).json(
        new ApiResponse(200, req.user, "Current user retrieved successfully")
    );
});

export { getCurrentUser }; 