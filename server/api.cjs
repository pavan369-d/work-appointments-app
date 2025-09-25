
const express = require("express");
const cors = require("cors");
const {MongoClient} = require("mongodb")

const app = express();

app.use(cors());

app.use(express.urlencoded({extended:true}));
app.use(express.json());

const connectionString = "mongodb://localhost:27017";
let db;

// connect once and reuse
MongoClient.connect(connectionString)
.then(client=>{
    db=client.db("todo-app")
    console.log("Connected to MongoDB");
})
.catch(err=>console.error("DB Connection Error:",err))



app.get("/",(req,res)=>{
    res.send("Welcome to Work Appointment");
    res.end();
})

// Get all users
app.get("/users",(req,res)=>{
   db.collection("users").find({}).toArray()
   .then(users=>res.json(users))
   .catch(err=>res.status(500).send(err));
})

// Get appointment by user_id

app.get("/appointments/users/:userid",(req,res)=>{
   db.collection("appointments").find({user_id:requestAnimationFrame.params.userid}).toArray()
   .then(appts=>res.json(appts))
   .catch(err=>res.status(500).send(err))
})

// Get appointment by appointment_id

app.get("/appointments/users/id/:id",(req,res)=>{
  db.collection("appointments").find({appointment_id:parseInt(req.params.id)})
  .then(appt=>res.json(appt))
  .catch(err=>res.status(500).send(err))
})

// Register user

app.post("/register-user",(req,res)=>{
    var user = {
        user_id:req.body.user_id,
        user_name:req.body.user_name,
        password:req.body.password,
        email:req.body.email
    }

  db.collection("users").insertOne(user)
    .then(() => res.send({ message: "User Registered" }))
    .catch(err => res.status(500).send(err));
})

// Add appointment

app.post("/add-appointment",(req,res)=>{
    var appointment = {
        appointment_id:parseInt(req.body.appointment_id),
        title:req.body.title,
        description:req.body.description,
        date:new Date(req.body.date),
        user_id:req.body.user_id
    }

   db.collection("appointments").insertOne(appointment)
    .then(() => res.send({ message: "Appointment Added" }))
    .catch(err => res.status(500).send(err));
})

// Edit appointment

app.put("/edit-appointment/:id",(req,res)=>{
    var appointment = {
        appointment_id : parseInt(req.body.appointment_id),
        title:req.body.title,
        description:req.body.description,
        date:new Date(req.body.date),
        user_id:req.body.user_id
    }

   db.collection("appointments").updateOne(
    { appointment_id: parseInt(req.params.id) },
    { $set: appointment }
  )
    .then(() => res.send({ message: "Appointment Updated" }))
    .catch(err => res.status(500).send(err));
})



// ✅ Delete appointment
app.delete("/delete-appointment/:id", (req, res) => {
  db.collection("appointments").deleteOne({ appointment_id: parseInt(req.params.id) })
    .then(() => res.send({ message: "Appointment Deleted" }))
    .catch(err => res.status(500).send(err));
});


app.listen(3000,()=>console.log("Server Started http://127.0.0.1:3000"))