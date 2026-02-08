const express = require('express')
const app = express()
const path = require('path')
const userModel = require('./models/user')
const postModel = require('./models/post')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser')
const crypto = require('crypto')
const upload = require('./utils/multer-config')
const fs = require('fs')

app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname, 'public')))
app.use(cookieParser())



app.get("/", (req,res)=>{
    res.render('index')
})
app.get("/login", (req,res)=>{
    res.render('login', {msg: req.query.msg})
    // console.log(req.cookies)
})
app.post("/login", async (req,res)=>{
    const {email, password} = req.body
    let user = await userModel.findOne({email})
    if(!user){
        res.redirect("/login?msg=something wend wrong")
    }
    bcrypt.compare(password, user.password, function(err, result) {
        if(result){
            const token = jwt.sign({email, userid: user._id}, 'secret');
            console.log(token)
            res.cookie("token", token)
            res.redirect("/profile")
        }
    });
})
app.get("/logout", (req, res)=>{
    res.cookie("token", "")
    res.redirect("/login")
})
app.post("/register", async (req,res)=>{
    const {name, username, email, password, age} = req.body
    let find = await userModel.findOne({email})
    if(find){
        res.send("User already exist")
    } else {
        bcrypt.genSalt(10, function(err, salt) {
            bcrypt.hash(password, salt, async function(err, hash) {
                let user = await userModel.create({name, username, email, password: hash, age})
                res.redirect("/login")
            });
        });
    }
})
app.get("/profile", isLoggedIn, async (req, res)=>{
    let user = await userModel.findOne({email: req.user.email})
    await user.populate("posts")
    // console.log(user)
    res.render('profile', {user})
})
app.post("/post", isLoggedIn, async (req, res)=>{
    let user = await userModel.findOne({email: req.user.email})
    let {content} = req.body
    let post = await postModel.create({
        user: user._id,
        content
    })
    user.posts.push(post._id)
    await user.save()
    res.redirect("/profile")
})
app.get("/like/:id", isLoggedIn, async (req, res)=>{
    let post = await postModel.findOne({_id: req.params.id})
    await post.populate("user")
    // console.log(post)
    if(post.likes.indexOf(req.user.userid) === -1){
        post.likes.push(req.user.userid)
    } else {
        post.likes.splice(post.likes.indexOf(req.user.userid),1)
    }
    await post.save()
    res.redirect("/profile")
})
app.get("/edit/:id", isLoggedIn, async (req, res)=>{
    let user = await userModel.findOne({email: req.user.email}).populate('posts')
    let post = await postModel.findOne({_id: req.params.id})
    console.log(post)
    res.render('edit', {user, postid:req.params.id, post})
    
})
app.post("/edit/:id", isLoggedIn, async (req, res)=>{
    let post = await postModel.findOneAndUpdate({_id: req.params.id}, {content: req.body.content})
    console.log(post)
    res.redirect("/profile")
})
app.get("/delete/:id", isLoggedIn, async (req, res)=>{
    let post = await postModel.findOneAndDelete({_id: req.params.id})
    let user = await userModel.findOne({_id: req.user.userid})
    user.posts.splice(user.posts.indexOf(req.params.id),1)
    await user.save()
    res.redirect("/profile")
})

app.get("/upload", isLoggedIn,  (req, res)=>{
    res.render('upload')
})
app.post("/upload", upload.single('img'), isLoggedIn,  async (req, res)=>{
    let user = await userModel.findOne({email: req.user.email})
    if(user.profileImage != "user-default.jpg"){
        fs.rm(`./public/images/${user.profileImage}`, {recursive : true, force: true}, async (err)=>{
            res.redirect("/profile")
            user.profileImage = req.file.filename;
            await user.save()
        });
    } else {
        user.profileImage = req.file.filename;
        await user.save()
        res.redirect("/profile")
    }
})


function isLoggedIn(req, res, next){
    if(req.cookies.token === ""){
        res.redirect("/login")
    } else {
        var decoded = jwt.verify(req.cookies.token, 'secret');
        req.user = decoded
        next()
    }
}

app.listen(3000)