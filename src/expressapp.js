import express from 'express';
import coinRoutes from './routes/coinRoute.js'
const app=express();
app.use(express.json())


app.get('/',(req,res)=>{
    res.send("HELLO")
})

app.use("/coins",coinRoutes)




export default app;
