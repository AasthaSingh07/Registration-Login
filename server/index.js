const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');
require('dotenv').config();
const jwt = require('jsonwebtoken');
const EmployeeModel = require('./models/Employee');
const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:5173'],
  methods: ['GET', 'POST'],
  credentials: true
}
));
app.use(cookieParser());
const verifyUser = (req, res, next) => {
  const token = req.cookies.token;
  if(!token){
    return res.json("The token was not available")
  }else {
    jwt.verify(token, "jwt-secret-key", (err, decoded) => {
      if(err){
        return res.json("Token is wrong")
        next();
      }
    })
  }
}

app.get('/home', verifyUser, (req, res) => {
  return res.json("Success")   
})

app.use((req, res, next) => {
  next();
});
const DB_URL = process.env.ATLAS_URL
mongoose.connect(DB_URL)

app.get('/register', (req, res) => {
  res.send('GET works. Use POST for signup.');
});

app.post('/register', (req, res) => {
  const { name, email, password } = req.body;
    bcrypt.hash(password, 10)
    .then(hash => {
    EmployeeModel.create({name, email, password: hash})
    .then(data => res.status(201).json(data))
    .catch(err => res.status(500).json(err));
    }).catch(err => console.log("bcrypt error", err.message));
      

})
app.post('/login', (req, res) => {
     const { email, password } = req.body;
    EmployeeModel.findOne({ email })
    .then(data => {
        if (data) {
          bcrypt.compare(password, data.password, (err, response) => {
          if(response){
              const token = jwt.sign({email: data.email}, "jwt-secret-key", {expiresIn: '1d'});
              res.cookie('token', token)
              return res.status(200).json({ message: "Success" });
            }       
          if(err){
            return res.json("the password is incorrect");
          }
    })}
        else {
          return res.status(404).json({ message: "User not found" });
        }     
    })
    .catch(err => res.status(500).json(err));

})

app.listen(3001, () => {
    console.log("Server is running on port 3001");
})