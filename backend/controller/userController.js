const { getUsersService } = require("../services/userService");

// GET /api/users
const getUsers = (req, res) => {
  const users = getUsersService();
  res.json({
    success: true,
    data: users,
  });
};

// POST /api/users
const createUser = (req, res) => {
  const userData = req.body;

  res.json({
    success: true,
    message: "User created successfully",
    data: userData,
  });
};

module.exports = {
  getUsers,
  createUser,
};
