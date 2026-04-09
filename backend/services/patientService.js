// services/patientService.js

const getPatientsService = () => {
    return ["Patient1", "Patient2"];
  };
  
  const createPatientService = (data) => {
    return {
      id: 1,
      ...data
    };
  };
  
  module.exports = {
    getPatientsService,
    createPatientService
  };