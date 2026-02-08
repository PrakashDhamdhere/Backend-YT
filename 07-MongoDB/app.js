const express = require('express')
const app = express()
const userModel = require('./usermodel')

app.get("/", (req, res)=>{
    res.send("welcome")
})
app.get("/create", async (req, res)=>{
    let createdUser = await userModel.create({
        name: "Prakash",
        username: "prakash_d",
        email: "prakash@email.com"
    })
    res.send(createdUser)
})
app.get("/read", async (req, res)=>{
    let read = await userModel.find()
    // let read = await userModel.findOne({username: "prakash_d"})
    res.send(read)
})
app.get("/update", async (req, res)=>{
    let updatedUser = await userModel.findOneAndUpdate({username: "prakash_d"}, {name: "paka"}, {new: true})
    res.send(updatedUser)
})
app.get("/delete", async (req, res)=>{
    let deleted = await userModel.findOneAndDelete({username: "prakash_d"})
    res.send(deleted)
})

app.listen(3000)