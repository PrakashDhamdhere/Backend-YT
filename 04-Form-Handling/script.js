const express = require('express')
const app = express()

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get("/", (req, res)=>{
    res.send("Home page")
})
app.get("/about", (req, res)=>{
    res.send("about page")
})

app.listen(3000)