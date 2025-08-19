import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import cors from "cors"
import authRoutes from "./routes/authRoutes.js"
import mongoose from "mongoose"


dotenv.config()
const app = express()

const port = process.env.PORT

app.use(cors({
    origin: "htttp://localhost:5173",
    credentials: true,
}))

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRoutes)


mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log("mongodb connected")
    app.listen(port, () => {
    console.log(`Your app is running on port: ${port}`)
    })
}).catch((err) =>{
    console.error("db connection failed", err.message)
})



// app.listen(port, () => {
//     console.log(`Your app is running on port: ${port}`)
// })