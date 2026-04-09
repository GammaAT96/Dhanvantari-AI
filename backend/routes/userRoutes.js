const express = require("express");

const router = express.Router();

// import controller
const {
  getUsers,
  createUser,
} = require("../controller/userController");

// routes → controllers
router.get("/", getUsers);
router.post("/", createUser);

module.exports = router;
