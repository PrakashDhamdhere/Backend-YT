const cookieParser = require('cookie-parser');
const express = require('express')
const app = express()
const jwt = require('jsonwebtoken');

app.set('view engine', 'ejs')
app.use(cookieParser())

app.get("/", (req, res)=>{
    let token = jwt.sign({email: "harsh@example.com"}, "secret")
    res.cookie("token", token)
    res.send("welcome")
})
app.get("/read", (req, res)=>{
    res.send("read page")
    let data = jwt.verify(req.cookies.token, "secret")
    console.log(data)
})

app.listen(3000)