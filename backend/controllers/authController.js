// external modules
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

// local modules
const User = require('../models/user.model')
const BlackListedToken = require('../models/blackListedToken.model')



const loginUser = async (req, res) => {
  const { email, password } = req.body

  if (!email.trim() || !password.trim()) {
    return res.status(400).json({ message: "email or password is required" })
  }

  // check existing user
  const userFound = await User.findOne({ email })

  if (!userFound) {
    return res.status(404).json({
      message: "invalid email or password"
    })
  }

  // matching password
  const passwordMatched = await bcrypt.compare(password, userFound.password)

  if (!passwordMatched) {
    return res.status(404).json({
      message: "invalid email or password"
    })
  }

  // creating token
  const payload = { id: userFound._id, username: userFound.username }
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" })
  res.cookie('token', token)

  res.status(200).json({
    message: "successfully loggedIn",
    user: {
      id: userFound._id,
      username: userFound.username,
      email: userFound.email,
    }
  })

}


const createUser = async (req, res) => {

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/

  const { username, email, password } = req.body

  // basic validation
  if (!username.trim() || !email.trim() || !password.trim()) {
    return res.status(400).json({ message: "username, email, password is required" })
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "please provide a valid email" })
  }

  if (!passwordRegex.test(password)) {
    return res.status(400).json({ message: "password must be 6 characters long and contains uppercase, lowercase, number and special characters." })
  }

  // check if user already exists
  const ifUserAlreadyExists = await User.findOne({ $or: [{ username }, { email }] })

  if (ifUserAlreadyExists) {
    return res.json({ message: "user already exists" })
  }

  //password hashing
  const hashedpassword = await bcrypt.hash(password, 10)

  // creating user in the database

  const userObj = new User({ username, email, password: hashedpassword })
  const savedUser = await userObj.save()

  // creating token (because I want the user to login automatically after registeration)

  const payload = { id: savedUser._id, username: savedUser.username }
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" })

  res.cookie("token", token)

  return res.status(200).json({
    message: "user has been created successfully",
    user: {
      id: savedUser._id,
      username: savedUser.username,
      email: savedUser.email
    }
  })

}


const logoutUser = async (req, res) => {

  const token = req.cookie.token

  if (!token) {
    return res.status(400).json({ message: "token is required" })
  }

  await new BlackListedToken({ token }).save()

  res.status(200).json({ message: "user has been logout successfully" })
}

module.exports = { loginUser, createUser, logoutUser }