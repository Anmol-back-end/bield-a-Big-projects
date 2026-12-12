import { asyncHandler } from "../utils/AsyncHandlear.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../modals/User.modals.js";
import { uplodeFileOnCloudinary } from "../utils/Cloudinary.js";
import { ApiResponse } from "../utils/Apiresponce.js";
import { unlink } from 'node:fs/promises';
import jwt from "jsonwebtoken";
import {generateAccessAndRefreshToken} from "./Login.controller.js";


const registerUser = asyncHandler(async (req, res) => {

    const uploadedFiles = Object.values(req.files ?? {}).flat();

    try {
        // 1. Request body se user ki details lena
        const { username, fullName, email, password } = req.body;

        // 2. Required fields ki validation
        if (
            [username, fullName, email, password].some(
                (field) => typeof field !== "string" || field.trim() === ""
            )
        ) {
            throw new ApiError(400, "All fields are required");
        }

        // 3. Values ko clean aur normalize karna
        const normalizedUsername = username.trim().toLowerCase();
        const normalizedEmail = email.trim().toLowerCase();
        const normalizedFullName = fullName.trim();

        // 4. Check karna ki username ya email pehle se registered to nahi
        const existingUser = await User.findOne({
            $or: [
                { username: normalizedUsername },
                { email: normalizedEmail }
            ]
        });

        if (existingUser) {
            throw new ApiError(
                409,
                "Username or email already exists"
            );
        }
        // 5. Multer se aayi files ko access karna
        const avatarLocalPath = req.files?.avatar?.[0]?.path;
        const coverImageLocalPath = req.files?.coverImage?.[0]?.path;

        // 6. Avatar required hai
        if (!avatarLocalPath) {
            throw new ApiError(400, "Avatar image is required");
        }

        // 8. Avatar ko Cloudinary par upload karna
        const avatar = await uplodeFileOnCloudinary(avatarLocalPath);

        if (!avatar?.secure_url) {
            throw new ApiError(500, "Avatar upload failed");
        }

        // 9. Cover image optional hai
        let coverImage = null;

        if (coverImageLocalPath) {
            coverImage = await uplodeFileOnCloudinary(coverImageLocalPath);
        }

        // 10. Database mein user create karna
        const user = await User.create({
            fullName: normalizedFullName,
            username: normalizedUsername,
            email: normalizedEmail,
            password,
            avatar: avatar.secure_url,
            coverImage: coverImage?.secure_url || ""
        });

        // 11. Password aur refreshToken ko response se exclude karna
        const createdUser = await User.findById(user._id).select(
            "-password -refreshToken"
        );

        if (!createdUser) {
            throw new ApiError(
                500,
                "Something went wrong while registering the user"
            );
        }


        // 12. Successful response bhejna
        return res.status(201).json(
            new ApiResponse(
                201,
                createdUser,
                "User registered successfully"
            )
        );
    } catch (error) {
        throw await new ApiError(500, error || "somthing went wrong your registration")
    } finally {
        await Promise.all(
            uploadedFiles.map(async (file) => {
                try {
                    await unlink(file.path);
                } catch (error) {
                    if (error.code !== "ENOENT") {
                        console.log("file deletion failed", error.message)
                    }
                }
            })
        )
    }

});
const requestGenerateAccessToken = asyncHandler(async (req, res) => {
    const incomingRefreshToken = await req.cookies?.refreshToken || req.body?.refreshToken;

    if(!incomingRefreshToken){
        throw new ApiError(400, "Refresh token is required");
    }

    const decodedToken = jwt.verify(
        incomingRefreshToken,
        process.env.REFRESH_TOKEN_SECRET
    );

    if(!decodedToken?._id){
        throw new ApiError(401, "Invalid refresh token");
    }

    const user = await User.findById(decodedToken._id)

    if(!user){
        throw new ApiError(404, "User not found for this refresh token");
    }

    const {accessToken, refreshToken} = await generateAccessAndRefreshToken(user._id);

    const options = {
        httpOnly: true,
        secure: true,
    }

    return res
        .status(200)
        .cookie("refreshToken", refreshToken, options)
        .cookie("accessToken", accessToken, options)
        .json(
            new ApiResponse(200, {
                accessToken, refreshToken
            },
                "Access token generated successfully"
            )
        )

})

export default registerUser;
export {requestGenerateAccessToken};