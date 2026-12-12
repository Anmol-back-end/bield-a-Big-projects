
import { User } from '../modals/User.modals.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/Apiresponce.js';
import { asyncHandler } from '../utils/AsyncHandlear.js';

const generateAccessAndRefreshToken = async (userId) => {
    try {

        const user = await User.findById(userId)
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken
        user.save({ validateBeforeSave: false });

        return {
            accessToken,
            refreshToken
        }

    } catch (error) {
        throw new ApiError(500, "somting went wrong please try again")
    }
}


const loginUser = asyncHandler(async (req, res) => {


    const { email, password, username } = req.body;

    if (!username && !email) {
        throw await new ApiError(401, "your email and username not required")
    }

    const user = await User.findOne({
        $or: [{ email }, { username }]
    })

    if (!user) {
        throw new ApiError(404, "please after that regiter login user")
    }

    const isPasswordvalid = await user.isPasswordCorrect(password)

    if (!isPasswordvalid) {
        throw new ApiError(409, "please enter your currect password")
    }

    const loggedinUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )

    const { refreshToken, accessToken } = await generateAccessAndRefreshToken(user._id);

    const options = {
        httpOnly: true,
        secure: true,
    }

    return res.
        status(200)
        .cookie("refreshToken", refreshToken, options)
        .cookie("accessToken", accessToken, options)
        .json(
            new ApiResponse(201, {
                user: loggedinUser, accessToken, refreshToken
            },
                "login sucessFully congrechulation"
            )
        )

})

export {
    loginUser,
    generateAccessAndRefreshToken
}