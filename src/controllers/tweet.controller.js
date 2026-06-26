import mongoose, { isValidObjectId } from "mongoose"
import { Tweet } from "../models/tweets.model.js"
import { User } from "../models/user.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/AsyncHandler.js"

const createTweet = asyncHandler(async (req, res) => {
    //TODO: create tweet
    const { content } = req.body
    const userID = req.user?._id
    if (!(userID)) {
        throw new ApiError(400, "User Not Found For Tweets")
    }
    await Tweet.create({
        content: content,
        owner: userID
    })
    return res
        .status(200)
        .json(new ApiResponse(200, {}, "Tweet Added Succesfully"))
})

const getUserTweets = asyncHandler(async (req, res) => {
    // TODO: get user tweets
    const { userID } = req.params
    if (!isValidObjectId(userID)) {
        throw new ApiError(400, "User Not Found")
    }
    const tweets = await Tweet.aggregate([
        {
            $match: {
                owner: new mongoose.Types.ObjectId(userID)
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
                content: 2,
                createdAt: 1,
                author: {
                    username: "$authorDetails.username",
                    avatar: "$authorDetails.avatar",
                    fullName: "$authorDetails.fullName"
                }
            }
        }
    ])
    return res
        .status(200)
        .json(new ApiResponse(200, { tweets: tweets }, "Tweets Send Successfully")

        )
})

const updateTweet = asyncHandler(async (req, res) => {
    //TODO: update tweet
    const { tweetID } = req.params
    const { content } = req.body
    if (!isValidObjectId(tweetID)) {
        throw new ApiError(400, "Invalid Tweet ID format")
    }
    const tweet = await Tweet.findById(tweetID)
    if (!tweet) {
        throw new ApiError(404, "Tweet not found")
    }
    if (tweet.owner.toString() !== req.user?._id.toString()) {
        throw new ApiError(403, "You do not have permission to edit this tweet")
    }
    const updatedTweet = await Tweet.findByIdAndUpdate(tweetID, {
        $set: { content: content }
    },
        { new: true }
    )
    return res
        .status(200)
        .json(new ApiResponse(200, { tweets: updatedTweet }, "Tweets Updated Successfully")

        )

})

const deleteTweet = asyncHandler(async (req, res) => {
    //TODO: delete tweet
    const { tweetID } = req.params

    if (!isValidObjectId(tweetID)) {
        throw new ApiError(400, "Invalid Tweet ID format")
    }
    const tweet = await Tweet.findById(tweetID)
    if (!tweet) {
        throw new ApiError(404, "Tweet not found")
    }
    if (tweet.owner.toString() !== req.user?._id.toString()) {
        throw new ApiError(403, "You do not have permission to edit this tweet")
    }
    await Tweet.findByIdAndDelete(tweetID)
    return res
        .status(200)
        .json(new ApiResponse(200, {}, "Tweets Deleted Successfully")

        )
})

export {
    createTweet,
    getUserTweets,
    updateTweet,
    deleteTweet
}