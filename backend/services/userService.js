// services/userService.js

const getUsersService = () => {
    return ["User1", "User2"];
  };
  
  const createUserService = (data) => {
    return {
      id: 1,
      ...data
    };
  };
  
  module.exports = {
    getUsersService,
    createUserService
  };