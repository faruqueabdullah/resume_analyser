const blackListedTokenModel = require("../models/blackListedToken.model")
const jwt = require('jsonwebtoken')

const authVerify = async (req, res, next) => {

  try {
    const token = req.cookies.token
    // console.log(token)

    if (!token) {
      return res.status(401).json({ message: "token is required" })
    }

    const isTokenBlackListed = await blackListedTokenModel.findOne({ token })

    if (isTokenBlackListed) {
      return res.status(403).json({ message: "invalid token" })
    }


    const tokenVeryfied = jwt.verify(token, process.env.JWT_SECRET)
    req.user = tokenVeryfied
    return next()
  }
  catch (err) {
    return res.status(401).json({
      message: 'invalid or expired token. Please login again'
    })
  }


}


module.exports = authVerify 