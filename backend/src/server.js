
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

/* MongoDB Connection */

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log(err));

/* Schema */

const StudentSchema = new mongoose.Schema({
 name:String,
 roll:Number,
 branch:String
});

const Student = mongoose.model("Student",StudentSchema);

/* Routes */

app.get("/", (req,res)=>{
res.send("Backend + MongoDB Connected")
});

app.post("/addStudent",async(req,res)=>{
const student=new Student(req.body);
await student.save();
res.send("Student Added Successfully")
});

app.get("/students",async(req,res)=>{
const data=await Student.find();
res.json(data)
});

app.listen(PORT,()=>{
console.log(`Server running at http://localhost:${PORT}`)
});
