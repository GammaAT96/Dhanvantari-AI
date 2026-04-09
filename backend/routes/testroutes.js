const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

router.post("/test", (req, res) => {
  console.log(req.body);
  res.send("Data received");
});

module.exports = router;