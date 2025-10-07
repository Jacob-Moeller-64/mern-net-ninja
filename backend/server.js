const express = require("express");
const mongoose = require("mongoose");
const workoutRoutes = require("./routes/workouts");
const dotenv = require("dotenv");
dotenv.config();

// express app
const app = express();

// middleware
app.use(express.json());
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

const port = process.env.PORT;
const mongo_uri = process.env.MONGO_URI;

// routes
app.use("/api/workouts", workoutRoutes);

// connect to db
mongoose
  .connect(mongo_uri)
  .then(() => {
    app.listen(port, () => {
      console.log(`Listening on port: ${port}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
