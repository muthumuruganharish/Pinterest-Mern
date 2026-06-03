const express = require("express");
const mongoose = require("mongoose");

require("dotenv").config();
const cors = require("cors");

const signupRoute = require("./Router/Signup_router");
const loginRoute=require("./Router/Login_router")
const Mailer=require("./Router/Mail_route")

const app = express();

app.use(cors())
app.use(express.json());


app.use("/api", signupRoute);
app.use("/api",loginRoute)
app.use("/api",Mailer)

app.get("/", (req, res) => {
  res.send("Server is running");
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Database connection error:", err);
  });