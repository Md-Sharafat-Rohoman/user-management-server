const express = require('express')
var cors = require('cors')
const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.get('/', (req, res)=>{
    res.send('user server is running')
})

const users = [
    {id:1, name:'sharafat', email:'sharafat@gmail.com'},
    {id:2, name:'saru', email:'saru@gmail.com'},
    {id:3, name:'fat', email:'fat@gmail.com'},
]

app.get('/users', (req, res)=>{
    res.send(users)
})

app.post('/users',(req, res)=>{
    console.log('users post method')
    console.log(req.body)
    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser)
    res.send(newUser)
})

app.listen(port, ()=>{
    console.log('example app listing on port', port)
})