import mongoose, { isValidObjectId } from "mongoose"
import { Like } from "../models/like.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/AsyncHandler.js"

const toggleVideoLike = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    //TODO: toggle like on video
    const userId = req.user?._id
    if (!isValidObjectId(videoId)) {
        throw new ApiError(400, "Video Not Found")
    }

    const alreadyLiked = await Like.findOne({
        video: videoId,
        likedBy: userId
    })

    if (alreadyLiked) {
        await Like.findByIdAndDelete(alreadyLiked._id)

        return res
            .status(200)
            .json(new ApiResponse(200, { isLiked: false }, " Video Liked Removed"))
    }

    await Like.create({
        video: videoId,
        likedBy: userId
    })
    return res
        .status(200)
        .json(new ApiResponse(200, { isLiked: true }, "Video Liked Succesfully"))



})

const toggleCommentLike = asyncHandler(async (req, res) => {
    const { commentId } = req.params
    //TODO: toggle like on comment
    const userId = req.user?._id

    const alreadyLiked = await Like.findOne({
        comment: commentId,
        likedBy: userId
    })
    if (alreadyLiked) {
        await Like.findByIdAndDelete(alreadyLiked._id)
        return res
            .status(200)
            .json(new ApiResponse(200, { isLiked: false }, "Comment Liked Removed"))

    }
    await Like.create({
        comment: commentId,
        likedBy: userId
    })
    return res
        .status(200)
        .json(new ApiResponse(200, { isLiked: true }, "Comment Liked Succesfully"))

})

const toggleTweetLike = asyncHandler(async (req, res) => {
    const { tweetId } = req.params
    //TODO: toggle like on tweet
    const userId = req.user?._id

    const alreadyLiked = await Like.findOne({
        tweet: tweetId,
        likedBy: userId
    })
    if (alreadyLiked) {
        await Like.findByIdAndDelete(alreadyLiked._id)
        return res
            .status(200)
            .json(new ApiResponse(200, { isLiked: false }, "Tweet Liked Removed"))

    }
    await Like.create({
        tweet: tweetId,
        likedBy: userId
    })
    return res
        .status(200)
        .json(new ApiResponse(200, { isLiked: true }, "Tweet Liked Succesfully"))
})

const getLikedVideos = asyncHandler(async (req, res) => {
    //TODO: get all liked videos
    const userId = req.user?._id
    const LikedVideos = await Like.aggregate([
        {
            $match: {
                likedBy: new mongoose.Types.ObjectId(userId),
                video: { $exists: true, $ne: null }
            }
        },
        {
            $lookup: {
                from: "videos",
                localField: "video",
                foreignField: "_id",
                as: "videoDetails"

            }
        },
        {
            $unwind: "$videoDetails"
        },
        {
            $project: {
                _id: 1,
                video: "$videoDetails"
            }
        }


    ])
    return res
        .status(200)
        .json(new ApiResponse(200, LikedVideos, "Liked videos fetched successfully"))
})


export {
    toggleCommentLike,
    toggleTweetLike,
    toggleVideoLike,
    getLikedVideos
}