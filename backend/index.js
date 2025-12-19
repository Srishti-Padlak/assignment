const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

mongoose.connect(process.env.MONGO_URL || "mongodb://127.0.0.1:27017/assignment");

const Project = mongoose.model("Project", new mongoose.Schema({
  image:String,
  name:String,
  description:String,
  createdAt:{type:Date,default:Date.now}
}));

const Client = mongoose.model("Client", new mongoose.Schema({
  image:String,
  name:String,
  description:String,
  designation:String,
  createdAt:{type:Date,default:Date.now}
}));

const Contact = mongoose.model("Contact", new mongoose.Schema({
  fullName:String,
  email:String,
  mobile:String,
  city:String,
  createdAt:{type:Date,default:Date.now}
}));

const Subscriber = mongoose.model("Subscriber", new mongoose.Schema({
  email:String,
  createdAt:{type:Date,default:Date.now}
}));

const storage = multer.diskStorage({
  destination:(r,f,c)=>c(null,"uploads"),
  filename:(r,f,c)=>c(null,Date.now()+"-"+f.originalname)
});
const upload = multer({storage});

app.post("/projects", upload.single("image"), async(req,res)=>{
  await new Project({image:req.file.path,name:req.body.name,description:req.body.description}).save();
  res.json({message:"Project added"});
});
app.get("/projects", async(req,res)=>res.json(await Project.find()));

app.post("/clients", upload.single("image"), async(req,res)=>{
  await new Client({
    image:req.file.path,
    name:req.body.name,
    description:req.body.description,
    designation:req.body.designation
  }).save();
  res.json({message:"Client added"});
});
app.get("/clients", async(req,res)=>res.json(await Client.find()));

app.post("/contact", async(req,res)=>{
  await new Contact(req.body).save();
  res.json({message:"Contact saved"});
});
app.get("/contact", async(req,res)=>res.json(await Contact.find()));

app.post("/subscribe", async(req,res)=>{
  await new Subscriber({email:req.body.email}).save();
  res.json({message:"Subscribed"});
});
app.get("/subscribe", async(req,res)=>res.json(await Subscriber.find()));

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>console.log("Server running on",PORT));
