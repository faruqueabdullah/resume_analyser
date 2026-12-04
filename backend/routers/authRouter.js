// external modules
const express = require('express')
const router = express.Router()

// local modules
const authController = require('../controllers/authController')
const getUserDetails = require('../controllers/userController')
const authVerify = require('../middlewares/authVerify')

router.post('/login', authController.loginUser)
router.post('/register', authController.createUser)
router.get('/logout', authController.logoutUser)
router.get('/getme', authVerify, getUserDetails)


module.exports = router
