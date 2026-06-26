
import mongoose, { isValidObjectId } from "mongoose"
import { Playlist } from "../models/playlist.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/AsyncHandler.js"


const createPlaylist = asyncHandler(async (req, res) => {
    const { name, description } = req.body

    //TODO: create playlist
    const userId = req.user?._id
    if (!userId) {
        throw new ApiError(400, "User Not Found")
    }
    const playlist = await Playlist.create({
        name: name.trim(),
        description: description?.trim() || "",
        owner: userId
    })
    return res
        .status(200)
        .json(new ApiResponse(200, playlist, "Playlist Created  Succesfully"))

})

const getUserPlaylists = asyncHandler(async (req, res) => {
    const { userId } = req.params
    //TODO: get user playlists
    if (!isValidObjectId(userId)) {
        throw new ApiError(400, "User Not Found")
    }
    const userPlaylist = await Playlist.aggregate([
        {
            $match: {
                owner: new mongoose.Types.ObjectId(userId)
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
                name: 1,
                description: 1,
                videos: 1,
                createdAt: 1,
                updatedAt: 1,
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
        .json(new ApiResponse(200, { playlist: userPlaylist }, "Playlist Sent  Succesfully"))
})

const getPlaylistById = asyncHandler(async (req, res) => {
    const { playlistId } = req.params
    //TODO: get playlist by id
    if (!isValidObjectId(playlistId)) {
        throw new ApiError(400, "User Not Found")
    }
    const userPlaylistById = await Playlist.aggregate([
        {
            $match: {
                _id: new mongoose.Types.ObjectId(playlistId)
            }
        },
        {
            $project: {
                _id: 1,
                name: 1,
                description: 1,
                videos: 1,
                createdAt: 1,
                updatedAt: 1,
            }
        }
    ])
    const userPlaylist = userPlaylistById[0]
    if (!userPlaylist) {
        throw new ApiError(400, "Playlist Not Found")
    }
    return res
        .status(200)
        .json(new ApiResponse(200, { playlist: userPlaylist }, "Playlist Sent  Succesfully"))

})

const addVideoToPlaylist = asyncHandler(async (req, res) => {
    const { playlistId, videoId } = req.params

    const userId = req.user?._id

    if (!userId) {
        throw new ApiError(400, "User Not Found")
    }
    if (!isValidObjectId(playlistId)) {
        throw new ApiError(400, "Playlist Not Found / Playlist ID Invalid")
    }
    if (!isValidObjectId(videoId)) {
        throw new ApiError(400, "Video Not Found / Video ID Invalid")
    }
    const playlist = await Playlist.findById(playlistId)
    if (!playlist) {
        throw new ApiError(404, "Playlist not found")
    }
    if (playlist.owner.toString() !== userId.toString()) {
        throw new ApiError(400, "You Are Not Permitted To Add A Video")
    }
    const addedVideoToPlaylist = await Playlist.findByIdAndUpdate(playlistId, {
        $push: {
            videos: videoId
        }
    },
        { new: true })
    return res
        .status(200)
        .json(new ApiResponse(200, { newUpdatedPlaylist: addedVideoToPlaylist }, "Playlist Created  Succesfully"))
})

const removeVideoFromPlaylist = asyncHandler(async (req, res) => {
    const { playlistId, videoId } = req.params
    // TODO: remove video from playlist
    const userId = req.user?._id
    if (!userId) {
        throw new ApiError(400, "User Not Found")
    }
    if (!isValidObjectId(playlistId)) {
        throw new ApiError(400, "Playlist Not Found / Playlist ID Invalid")
    }
    if (!isValidObjectId(videoId)) {
        throw new ApiError(400, "Video Not Found / Video ID Invalid")
    }
    const playlist = await Playlist.findById(playlistId)
    if (!playlist) {
        throw new ApiError(404, "Playlist not found")
    }
    if (playlist.owner.toString() !== userId.toString()) {
        throw new ApiError(400, "You Are Not Permitted To Add A Video")
    }
    const updatedPlaylist = await Playlist.findByIdAndUpdate(playlistId, {
        $pull: {
            videos: videoId
        }
    },
        { new: true })
    return res
        .status(200)
        .json(new ApiResponse(200, { playlist: updatedPlaylist }, "Video Deleted In Playlist  Succesfully"))

})

const deletePlaylist = asyncHandler(async (req, res) => {
    const { playlistId } = req.params
    // TODO: delete playlist
    const userId = req.user?._id
    if (!userId) {
        throw new ApiError(400, "User Not Found")
    }
    if (!isValidObjectId(playlistId)) {
        throw new ApiError(400, "Playlist Not Found / Playlist ID Invalid")
    }

    const playlist = await Playlist.findById(playlistId)
    if (!playlist) {
        throw new ApiError(404, "Playlist not found")
    }
    if (playlist.owner.toString() !== userId.toString()) {
        throw new ApiError(400, "You Are Not Permitted To Delete This Playlist")
    }
    await Playlist.findByIdAndDelete(playlistId)
    return res
        .status(200)
        .json(new ApiResponse(200, {}, "Playlist Deleted Succesfully"))

})

const updatePlaylist = asyncHandler(async (req, res) => {
    const { playlistId } = req.params
    const { name, description } = req.body
    //TODO: update playlist
    const userId = req.user?._id

    if (!userId) {
        throw new ApiError(400, "User Not Found")
    }
    if (!name || name.trim() === "") {
        throw new ApiError(400, "Playlist Name Is Required")
    }
    if (!isValidObjectId(playlistId)) {
        throw new ApiError(400, "Playlist Not Found / Playlist ID Invalid")
    }
    const playlist = await Playlist.findById(playlistId)
    if (!playlist) {
        throw new ApiError(404, "Playlist not found")
    }
    if (playlist.owner.toString() !== userId.toString()) {
        throw new ApiError(400, "You Are Not Permitted To Update This Playlist")
    }
    const updatedPlaylist = await Playlist.findByIdAndUpdate(playlistId, {
        $set: {
            name: name.trim(),
            description: description?.trim() || ""
        }
    },
        { new: true })
    return res
        .status(200)
        .json(new ApiResponse(200, { Playlist: updatedPlaylist }, "Playlist Updated Succesfully"))
})



export {
    createPlaylist,
    getUserPlaylists,
    getPlaylistById,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    deletePlaylist,
    updatePlaylist
}