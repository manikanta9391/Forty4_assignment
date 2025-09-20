const express=require('express')
const cors=require('cors')
const dotenv=require('dotenv')
dotenv.config()
const app=express()
const dbCon=require('./dbCon/dbCon')
const userRouter=require('./Routes/userRoutes')


app.use(express.json())
app.use(cors())
app.use('/user',userRouter)

const port=process.env.PORTNO || 3000
const url=process.env.MONGO_URL


dbCon(url);



app.listen(port,()=>{
    console.log(`server running on the port no ${port}`)
})