import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import connectDB from './configs/db.js';
import userRouter from './routes/userRoute.js';
import chatRouter from './routes/chatRoute.js';
import messageRouter from './routes/messageRoute.js';

const app = express();
 await connectDB();

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("server");
})
app.use('/api/user',userRouter);
app.use('/api/chat',chatRouter);
app.use('/api/message',messageRouter);


const PORT = process.env.PORT || 8080;

app.listen(PORT,()=>{
    console.log("server is running on port");
})

