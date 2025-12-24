import dotenv from 'dotenv'
import express from 'express'
import { connectDB } from './utils/db.js';
import userRoute from './routes/userRoute.js'
import cors from 'cors'

dotenv.config();
const app = express()
app.use(cors())

app.use(express.json())
app.use("/api/user", userRoute)
const port = process.env.PORT 
app.listen(port, () => {
    connectDB();
    console.log(`Server started on port - ${port}`)
})