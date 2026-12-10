import {asyncHandler} from '../utils/AsyncHandlear.js';

const rajestaerUser = asyncHandler(async (req , res) => {
    res.status(200).json({
        message:"ok"
    })
})

export default rajestaerUser;
