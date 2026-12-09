const express = require("express");
const path = require("path");
const { mongoose } = require("./server/model/Comment.js");

const app = express();
const port = process.env.PORT || 2024;
const build = path.join(__dirname, "client/build");

app.use(express.json());
app.use("/api/comment", require("./server/router/comment.js"));
app.use("/api", (req, res) => res.status(404).json({ success: false }));
app.use(express.static(build));
app.get(/.*/, (req, res) => res.sendFile(path.join(build, "index.html")));

app.listen(port, () => {
    console.log("Listening on port " + port);
});

if (process.env.MONGO_URI) {
    mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
        .then(() => console.log("MongoDB connected"))
        .catch((error) => console.error("MongoDB connection failed:", error.name));
} else {
    console.error("MONGO_URI is missing");
}
