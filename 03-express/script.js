const express = require('express')
const app = express()

app.use((req, res, next)=>{
    console.log("Middleware chala")
    next();
})

app.get('/', (req, res) => {
  res.send('Hello World')
})
app.get('/about', (req, res) => {
  res.send('this is about route')
})
app.get('/profile', (req, res, next) => {
    return next(new Error("Not implimented!"))
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})

app.listen(3000)