require("dotenv").config()
const express = require("express")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cors())

app.listen(5000,()=>{
    console.log("Backend service is running on port 5000 and http://localhost:5000")
})