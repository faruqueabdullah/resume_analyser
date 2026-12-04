//local module
const User = require('../models/user.model')

const getUserDetails = async (req, res) => {
  const veryfiedUser = req.user

  const user = await User.findOne({ _id: veryfiedUser.id })

  if (!user) {
    return res.status(200).json({ message: "user not found" })
  }
  res.status(200).json({
    message: "user found",
    user: {
      id: user._id,
      email: user.email,
      username: user.username
    }
  })
}

module.exports = getUserDetails;