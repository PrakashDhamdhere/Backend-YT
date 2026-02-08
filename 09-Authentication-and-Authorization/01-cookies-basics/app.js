const cookieParser = require('cookie-parser')
const express = require('express')
const app = express()
const path = require('path')

app.set('view engine', 'ejs')
app.use(cookieParser())

app.get("/", (req, res)=>{
    res.cookie("name", "harsh")
    res.render('index')
})
app.get("/read", (req, res)=>{
    console.log(req.cookies)
    res.send("read page")
})

app.listen(3000)