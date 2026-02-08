const express = require('express')
const app = express()
const path = require('path')
const userModel = require('./model/user')
const bcrypt = require('bcrypt')
var jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser')

app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname, 'public')))
app.use(cookieParser())

app.get("/", async (req, res)=>{
    if(req.cookies.token){
        let decoded = jwt.verify(req.cookies.token, "secret")
        let find = await userModel.findOne({email: decoded.email})
        if(find){
            res.render('index', {user: find})
        }
    } else {
        res.redirect("/login")
    }
})
app.get("/signup", async (req, res)=>{
    if(req.cookies.token){
        let decoded = jwt.verify(req.cookies.token, "secret")
        let find = await userModel.findOne({email: decoded.email})
        if(find){
            res.redirect("/")
        }
    } else {
        res.render('signup')
    }
})
app.post("/create", (req, res)=>{
    const {username, email, password, age} = req.body
    bcrypt.genSalt(10, function(err, salt) {
        bcrypt.hash(password, salt, async function(err, hash) {
            // Store hash in your password DB.
            let newUser = await userModel.create({
                username,
                email,
                password: hash,
                age
            })
            res.redirect("/login")
        });
    });
})
app.get("/login", async (req, res)=>{
    if(req.cookies.token){
        let decoded = jwt.verify(req.cookies.token, "secret")
        let find = await userModel.findOne({email: decoded.email})
        if(find){
            res.redirect("/")
        }
    } else {
        res.render('login', {err: req.query.error})
    }
})
app.post("/login", async (req, res)=>{
    const {email, password} = req.body
    // let decoded = jwt.verify(req.cookies.token, "secret")
    // console.log(decoded)
    let read = await userModel.findOne({email})
    if(!read){
        res.redirect("/login?error=User_not_found")
    }
    // console.log(read)
    bcrypt.compare(password, read.password, function(err, result) {
        if(result){
            const token = jwt.sign({email: email}, "secret")
            res.cookie('token', token)
            res.redirect("/")
        }
        else{
            res.redirect("/login?error=User_not_found")
        }
    });
})
app.get("/logout", (req, res)=>{
    res.cookie("token", "")
    res.redirect("/login")
})




app.listen(3000)