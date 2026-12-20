import { asyncHandler } from "../utils/AsyncHandlear";
import { Viedo } from "../modals/Viedo.modals";
import { ApiError } from "../utils/ApiError";
import { ApiResponse } from "../utils/Apiresponce";


const homefeed = asyncHandler(async (req, res) => {

    const viedos = await Viedo.find({});

    if(!viedos){
        throw new ApiError(500, " check your network connection")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(
            200,
            viedos,
            "successfully data fetched"
        )
    )

})

export {
    homefeed
}