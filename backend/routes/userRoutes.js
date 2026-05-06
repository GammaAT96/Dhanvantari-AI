const express = require("express");
const router = express.Router();

const validate = require("../middleware/validate");
const userSchema = require("../validators/userValidator");

const {
  getUsers,
  createUser,
} = require("../controller/userController");
router.get("/users", getUsers);
router.post("/users", validate(userSchema), createUser);

module.exports = router;
