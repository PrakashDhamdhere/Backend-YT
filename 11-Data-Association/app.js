const express = require('express')
const app = express()
const userModel = require('./models/user')
const postModel = require('./models/post')
const user = require('./models/user')

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.get("/", (req, res)=>{
    res.send("welcome")
})
app.get("/create", async (req, res)=>{
    let user = await userModel.create({
        username: "harsh",
        email: "harsh@gmail.com",
        age: 25
    })
    res.send(user)
})
app.get("/post/create", async (req, res)=>{
    let post = await postModel.create({
        postData: "This is an post",
        userID: "69524507db2923c1344b878d"
    })
    let user = await userModel.findOne({_id: "69524507db2923c1344b878d"})
    user.posts.push(post._id)
    await user.save()
    res.send({post, user})
})

app.listen(3000)