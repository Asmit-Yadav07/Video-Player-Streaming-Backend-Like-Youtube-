import mongoose from "mongoose"
import { Comment } from "../models/comment.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/AsyncHandler.js"

const getVideoComments = asyncHandler(async (req, res) => {
    //TODO: get all comments for a video
    const { videoId } = req.params
    const { page = 1, limit = 10 } = req.query
    if (!videoId) {
        throw new ApiError(400, "No Video Found")
    }
    const comment = await Comment.aggregate([
        {
            $match: {
                video: new mongoose.Types.ObjectId(videoId)
            }
        },
        {
            $lookup: {
                from: "users",
                localField: "owner",
                foreignField: "_id",
                as: "authorDetails"
            }
        },
        {
            $unwind: "$authorDetails"
        },
        {
            $project: {
                _id: 1,
                content: 1,
                createdAt: 1,
                author: {
                    username: "$authorDetails.username",
                    avatar: "$authorDetails.avatar",
                    fullName: "$authorDetails.fullName"
                }
            }
        }
    ])
    const options = {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10)
    }

    // 4. Execute pagination on the aggregation pipeline
    const paginatedComments = await Comment.aggregatePaginate(comment, options)
    return res
        .status(200)
        .json(new ApiResponse(200, { comments: paginatedComments }, "Comments Send Successfully")

        )

})

const addComment = asyncHandler(async (req, res) => {
    // TODO: add a comment to a video
    const { videoID } = req.params
    const { userID } = req.user?._id
    const { content } = req.body
    if (!userID) {
        throw new ApiError(400, 'User Not Found')
    }
    if (!videoID) {
        throw new ApiError(400, 'Video Not Found')
    }
    const comment = await Comment.create({
        content: content,
        video: videoID,
        owner: userID
    })
    return res
        .status(200)
        .json(new ApiResponse(200, { comments: comment }, "Comments Added Successfully")

        )

})

const updateComment = asyncHandler(async (req, res) => {
    // TODO: update a comment
    const { videoID } = req.params
    const userID = req.user?._id
    const { commentId } = req.params
    const { content } = req.body
    if (!userID) {
        throw new ApiError(400, 'User Not Found')
    }
    if (!videoID) {
        throw new ApiError(400, 'Video Not Found')
    }
    const comment = await Comment.findById(commentId)
    if (!comment) {
        throw new ApiError(404, "Comment not found")
    }
    if (comment.owner.toString() !== req.user?._id.toString()) {
        throw new ApiError(403, "You do not have permission to edit this comment")
    }
    const Updatedcomment = await Comment.findByIdAndUpdate(commentId, {
        $set: { content: content }
    })
    return res
        .status(200)
        .json(new ApiResponse(200, { comments: Updatedcomment }, "Comments Updated Successfully")

        )

})

const deleteComment = asyncHandler(async (req, res) => {
    // TODO: delete a comment
    const { videoID } = req.params
    const userID = req.user?._id
    const { commentId } = req.params

    if (!userID) {
        throw new ApiError(400, 'User Not Found')
    }
    if (!videoID) {
        throw new ApiError(400, 'Video Not Found')
    }
    const comment = await Comment.findById(commentId)


    if (!comment) {
        throw new ApiError(404, "Comment not found")
    }
    if (comment.owner.toString() !== req.user?._id.toString()) {
        throw new ApiError(403, "You do not have permission to edit this comment")
    }
    await Comment.findByIdAndDelete(commentId)
    return res
        .status(200)
        .json(new ApiResponse(200, {}, "Comments Deleted Successfully")

        )

})

export {
    getVideoComments,
    addComment,
    updateComment,
    deleteComment
}