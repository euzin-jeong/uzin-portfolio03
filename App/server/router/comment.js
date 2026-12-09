const express = require("express");
const { randomBytes, scrypt, timingSafeEqual } = require("node:crypto");
const { promisify } = require("node:util");
const { Comment, mongoose } = require("../model/Comment.js");

const router = express.Router();
const deriveKey = promisify(scrypt);

router.use((req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ success: false });
    }
    next();
});

async function hashPassword(password) {
    const salt = randomBytes(16).toString("hex");
    const key = await deriveKey(password, salt, 64);
    return salt + ":" + key.toString("hex");
}

function validPassword(password) {
    return typeof password === "string" && password.length > 0 && password.length <= 1024;
}

function validText(text) {
    return typeof text === "string" && text.trim().length > 0;
}

function handle(action) {
    return (req, res, next) => action(req, res).catch(next);
}

router.post("/submit", handle(async (req, res) => {
    const { commentNum, comment, nickName, password } = req.body || {};
    if (!validText(comment) || !validText(nickName) || !validPassword(password)) {
        return res.status(400).json({ success: false });
    }

    await Comment.create({ commentNum, comment, nickName, passwordHash: await hashPassword(password) });
    res.json({ success: true });
}));

router.post("/getComments", handle(async (req, res) => {
    const comments = await Comment.find()
        .select("commentNum comment nickName uploadTime")
        .sort({ uploadTime: 1, _id: 1 })
        .lean();
    res.json({ success: true, comments });
}));

function changeComment(action) {
    return handle(async (req, res) => {
        const { commentId, password } = req.body || {};
        if (!mongoose.isObjectIdOrHexString(commentId) || !validPassword(password)) {
            return res.status(400).json({ success: false });
        }

        const saved = await Comment.findById(commentId).select("+password +passwordHash").lean();
        if (!saved) return res.status(404).json({ success: false });

        const filter = { _id: saved._id };
        if (saved.passwordHash) {
            const [salt, hex] = saved.passwordHash.split(":");
            const expected = Buffer.from(hex, "hex");
            const actual = await deriveKey(password, salt, expected.length);
            if (!timingSafeEqual(expected, actual)) return res.status(403).json({ success: false });
            filter.passwordHash = saved.passwordHash;
        } else {
            if (password !== saved.password) return res.status(403).json({ success: false });
            filter.password = saved.password;
            filter.passwordHash = { $exists: false };
        }

        return action(req, res, filter, saved);
    });
}

router.post("/edit", changeComment(async (req, res, filter, saved) => {
    const { comment, nickName, password } = req.body;
    if (!validText(comment) || (nickName !== undefined && !validText(nickName))) {
        return res.status(400).json({ success: false });
    }
    const changes = { comment, passwordHash: saved.passwordHash || await hashPassword(password) };
    if (nickName !== undefined) changes.nickName = nickName;
    const result = await Comment.updateOne(filter, { $set: changes, $unset: { password: 1 } });
    if (!result.matchedCount) return res.status(409).json({ success: false });
    res.json({ success: true });
}));

router.post("/delete", changeComment(async (req, res, filter) => {
    const result = await Comment.deleteOne(filter);
    if (!result.deletedCount) return res.status(409).json({ success: false });
    res.json({ success: true });
}));

router.use((error, req, res, next) => {
    const status = error.status || (error.name === "ValidationError" ? 400 : 500);
    if (status >= 500) console.error("Comment request failed:", error.name);
    res.status(status).json({ success: false });
});

module.exports = router;
