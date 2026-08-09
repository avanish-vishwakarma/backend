require('dotenv').config()
const express=require('express')

const app=express()

const port=3000

app.get('/',(req,res)=>{
    res.send("<h1>Hello welcome To Home page </h1>")
})

app.get('/home',(req,res)=>{
    res.send("<h2>This home side</h2>")
})

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port no ${port}`);
    
})