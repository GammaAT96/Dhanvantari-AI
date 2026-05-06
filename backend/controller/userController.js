const {
  getUsersService,
  createUserService,
} = require("../services/userService");

const asyncHandler = require("../middleware/asyncHandler");

// GET /api/users
const getUsers = asyncHandler(async (req, res) => {
  const users = await getUsersService();

  res.json({
    success: true,
    message: "Users fetched successfully",
    data: users,
  });
});

// POST /api/users
const createUser = asyncHandler(async (req, res) => {
  const userData = req.body;
  const newUser = await createUserService(userData);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser,
  });
});

module.exports = {
  getUsers,
  createUser,
};