
import { User } from "../modals/User.modals.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/AsyncHandlear.js";
import jwt from "jsonwebtoken";

export const verifyJWT = asyncHandler(async (req, res, next) => {

    const token =
        req.cookies?.accessToken ||
        req.get("Authorization")?.replace(/^Bearer\s+/i, "");

    if (!token) {
        throw new ApiError(401, "Access token is required");
    }

    let verifiedJwt;

    try {
        verifiedJwt = jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET
        );
    } catch (error) {
        throw new ApiError(401, "Invalid or expired access token");
    }

    const user = await User.findById(verifiedJwt?._id).select(
        "-password -refreshToken"
    );

    console.log( "jwt user id:", verifiedJwt?._id)
    console.log( "database user", user?._id)
 
    if (!user) {
        throw new ApiError(401, "User not found for this access token");
    }

    req.user = user;

    next();
});
