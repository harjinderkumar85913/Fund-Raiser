const express = require("express")
const app = express();
const port = 8080;
const cors = require("cors");
app.use(cors());
app.use(express.json({limit:"40mb"})); 
require("dotenv").config();
app.use(express.urlencoded({extended:true}))
const db = require("./server/config/db")
const adminSeed = require("./server/config/adminSeed")

const admin = require("./server/routes/adminRoutes")
const api = require("./server/routes/apiRoutes")

const user = require("./server/routes/userRoutes")
const organizer = require("./server/routes/organizerRoutes")
const volunteer = require("./server/routes/volunteerRoutes")
app.use("/api",api)
app.use("/admin", admin)
app.use("/user", user)
app.use("/organizer", organizer)
app.use("/volunteer", volunteer)
app.listen(port, ()=>{
    console.log("server listening to port");
    
})