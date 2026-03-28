import express from 'express'
import mongoose from 'mongoose'
import studentRouter from './routers/studentRouter.js'
import userRouter from './routers/userRouter.js'
import authenticate from './middlewares/authenticate.js'
import productRouter from './routers/productRouter.js'

const mongoDBURI = "mongodb+srv://admin:1234@cluster0.x7bfw3z.mongodb.net/?appName=Cluster0"

mongoose.connect(mongoDBURI).then(
    ()=>{
        console.log("Connected to MongoDB successfully")
    }
)

const app = express()

app.use( express.json() )

app.use(authenticate)

app.use("/students",studentRouter)
app.use("/users" , userRouter)
app.use("/products" , productRouter)

app.listen(
    3000 ,
    ()=>{
        console.log('Server started successfully')
        console.log('Listening on port 3000')
    }
)
