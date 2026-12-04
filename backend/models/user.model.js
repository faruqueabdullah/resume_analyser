const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'username is required'],
    unique: [true, 'username is taken']
  },
  email: {
    type: String,
    required: [true, 'email is required'],
    match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'please provide a valid email'],
    unique: [true, 'email is already exists']
  },
  password: {
    type: String,
    required: [true, 'password is required']
  }

})

module.exports = mongoose.model('user', userSchema)