const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
    {
        commentNum: Number,
        comment: String,
        nickName: String,
        password: { type: String, select: false },
        passwordHash: { type: String, select: false },
        uploadTime: {
            type: Date,
            default: Date.now
        }
    },
    { collection: "comments" }
);

const Comment = mongoose.model("Comment", commentSchema);

module.exports = { Comment, mongoose };
