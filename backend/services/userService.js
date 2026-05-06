const prisma = require("../prismaClient");

const getUsersService = async () => {
  return prisma.user.findMany();
};

const createUserService = async (data) => {
  return prisma.user.create({
    data,
  });
};

module.exports = {
  getUsersService,
  createUserService,
};
