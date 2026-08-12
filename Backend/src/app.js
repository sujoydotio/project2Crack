const express = require("express")
const authRouter = require("./routes/auth.route")
const musicRouter = require("./routes/music.route")
const postRouter = require("./routes/post.route")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
  }))
      

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRouter)
app.use("/api/music", musicRouter)
app.use("/api/post",postRouter)

module.exports = app