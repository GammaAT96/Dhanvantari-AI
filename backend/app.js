const express = require("express");

const app = express();

app.use(express.json());

// import routes
const testRoutes = require("./routes/testroutes");

// connect routes
app.use("/", testRoutes);

const userRoutes = require("./routes/userRoutes");

app.use("/api/users", userRoutes);

const patientRoutes = require("./routes/patientRoutes");

app.use("/api/patients", patientRoutes);
const errorHandler = require("./middleware/errorHandler");

app.use(errorHandler);

module.exports = app;