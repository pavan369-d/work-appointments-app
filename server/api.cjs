const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const bcrypt = require("bcrypt");
const app = express();

app.use(cors());

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const connectionString = "mongodb://localhost:27017";
let db;

// connect once and reuse
MongoClient.connect(connectionString)
  .then((client) => {
    db = client.db("todo-app");
    console.log("Connected to MongoDB");
  })
  .catch((err) => console.error("DB Connection Error:", err));

app.get("/", (req, res) => {
  res.send("Welcome to Work Appointment");
  res.end();
});

// check user login

app.post("/users/login", async (req, res) => {
  try {
    const { user_id, password } = req.body;
    const user = await db.collection("users").findOne({ user_id });
    console.log(user);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid password" });
    }

    if (user) {
      delete user.password;
    }

    res.json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Register user

app.post("/register-user", async (req, res) => {
  try {
    const { user_id, user_name, password, email } = req.body;

    // check if user exists already
    const existingUser = await db.collection("users").findOne({ user_id });
    if (existingUser) {
      return res.status(400).json({ error: "User already exits" });
    }

    // hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = { user_id, user_name, password: hashedPassword, email };
    await db.collection("users").insertOne(user);

    res.json({ message: "User Registered" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get appointment by user_id

app.get("/appointments/users/:userid", (req, res) => {
  db.collection("appointments")
    .find({ user_id: req.params.userid })
    .toArray()
    .then((appts) => res.json(appts))
    .catch((err) => res.status(500).send(err));
});

// Get appointment by appointment_id

app.get("/appointments/:id", async(req, res) => {
 
 try{
  const appointments = await db.collection("appointments")
  .find({user_id:req.params.id})
  .toArray();
  res.json(appointments);
 }catch(err){
  console.error("Error fetching appointments: ",err);
  res.status(500).send(err);
 }
});


// Add appointment

app.post("/add-appointment", async(req, res) => {
  var appointment = {
    appointment_id: parseInt(req.body.appointment_id),
    title: req.body.title,
    description: req.body.description,
    date: req.body.date,
    time:req.body.time,
    duration:req.body.duration,
    user_id: req.body.user_id
    
  };

  try{
    await db.collection("appointments").insertOne(appointment)
    res.json({message:"Appointment Added", appointment})
  }catch(err){
    console.error("Error adding appointment: ",err);
    res.status(500).send(err);
  }
 
});

// Edit appointment

app.put("/edit-appointment/:id", async(req, res) => {
  const userId = req.params.id;
  var appointment = {
    appointment_id: parseInt(req.body.appointment_id),
    title: req.body.title,
    description: req.body.description,
    date: req.body.date,
    time:req.body.time,
    duration:req.body.duration,
    user_id: req.body.user_id
    
  };
  console.log("Put",appointment);

  try{
    await db.collection("appointments").updateOne({user_id:userId},{$set:appointment})
    res.json({message:"Appointment Added", appointment})
 
    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "No appointment found to update" });
    }

    res.json({ message: "Appointment updated successfully" });
  }catch(err){
    console.error("Error updating appointment: ",err);
    res.status(500).send(err);
  }
});

// ✅ Delete appointment
app.delete("/delete-appointment/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    console.log("Deleting appointments for user:", userId);

    const result = await db.collection("appointments").deleteOne({ user_id: userId });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "No appointment found for this user ID" });
    }

    res.json({ message: "Appointment Deleted" });
  } catch (err) {
    console.error("Error deleting appointment:", err);
    res.status(500).send(err);
  }
});


app.listen(3000, () => console.log("Server Started http://127.0.0.1:3000"));
