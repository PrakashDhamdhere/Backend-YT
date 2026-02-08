const express = require('express')
const app = express()
const bcrypt = require('bcrypt')


app.set('view engine', 'ejs')

// app.get("/", (req, res)=>{
//     bcrypt.genSalt(10, function(err, salt) {
//         bcrypt.hash("Prakash@123", salt, function(err, hash) {
//             console.log(hash)
//         });
//     });
// })
app.get("/", (req, res)=>{
    bcrypt.compare("Prakash@123", "$2b$10$EhtzE/xOUmC3l4O0F/PmDeqb8gruI9B2rX/EuvaMu55Sb0gwD9zMu", function(err, result) {
        console.log(result)
    });
})


app.listen(3000)