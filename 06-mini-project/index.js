const express = require('express')
const app = express()
const path = require('path')
const fs = require('fs')

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.set('view engine', 'ejs')
app.use(express.static(path.join(__dirname, 'public')))

app.get("/", (req, res)=>{
    fs.readdir(`./files`, (err, files)=>{
        res.render('index',{files: files})
    })
})
app.get("/d", (req, res)=>{
    fs.rm('./files', {recursive : true, force: true}, (err)=>{
        console.log(err)
        fs.mkdir(`./files`,{ recursive: true }, (err)=>{
            console.log(err)
            res.redirect("/")
        })
    })
})
app.get("/file/:filename", (req, res)=>{
    fs.readFile(`./files/${req.params.filename}`, "utf-8", (err, data)=>{
        res.render("show", {filename: req.params.filename, data:data})
    })
})
app.get("/renamepage/:filename", (req, res)=>{
    fs.readFile(`./files/${req.params.filename}`, "utf-8", (err, data)=>{
        res.render("renamepage", {filename: req.params.filename, data:data})
    })
})
app.get("/delete/:filename", (req, res)=>{
    fs.rm(`./files/${req.params.filename}`, {recursive : true, force: true}, (err)=>{
        res.redirect("/")
    });
})
app.post("/rename", (req, res)=>{
    fs.rename(`./files/${req.body.oldname}.txt`, `./files/${req.body.newname.replace(".txt","").split(" ").map((val)=>val.charAt(0).toUpperCase()+val.split("").filter((item, idx)=>idx != 0).join("")).join("")}.txt`, (err)=>{
        res.redirect("/")
    })
})
app.post("/create", (req, res)=>{
    fs.writeFile(`./files/${req.body.name.replace(".txt","").split(" ").map((val)=>val.charAt(0).toUpperCase()+val.split("").filter((item, idx)=>idx != 0).join("")).join("")}.txt`, req.body.description, (err)=>{
        console.log(err)
        res.redirect('/')
    })
})


app.listen(3000)