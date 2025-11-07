const mongoose = require("mongoose")
const express = require("express")
const dotenv = require('dotenv')
dotenv.config()

const { MONGO_URI, PORT } = process.env

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
    res.status(200).send({ success: true, message: "Server connected", mongoStatus: mongoose.connection.readyState })
})

mongoose.connect(MONGO_URI).then(() => {
    app.listen(PORT, () => {
        console.log("server connected successfully", "http://localhost:" + PORT)
    })
})