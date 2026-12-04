// external modules
const dotenv = require('dotenv')
dotenv.config()
const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cors = require('cors')
const cookieParser = require('cookie-parser')

// local modules
const userAuth = require('./routers/authRouter')

app.use(express.json())
app.use(cookieParser())
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))

app.use(userAuth)

mongoose.connect(process.env.DB_PATH)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log('you server is running on port http://localhost:5000')
    })
  })
  .catch((err) => {
    console.log(err.message)
  })
