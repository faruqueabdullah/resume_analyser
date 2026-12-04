const mongoose = require('mongoose')

const blackListedTokenSchema = new mongoose.Schema({
  token: {
    type: String,
    required: [true, "token is required"],
    unique: true
  }
}, { timestamps: true })

module.exports = mongoose.model('blackListedToken', blackListedTokenSchema)