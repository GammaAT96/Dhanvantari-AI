const {
    getPatientsService,
    createPatientService
  } = require("../services/patientService");
  
  // GET
  const getPatients = (req, res) => {
    const patients = getPatientsService();
  
    res.json({
      success: true,
      data: patients
    });
  };
  
  // POST
  const createPatient = (req, res) => {
    const patientData = req.body;
  
    const newPatient = createPatientService(patientData);
  
    res.json({
      success: true,
      data: newPatient
    });
  };
  
  module.exports = {
    getPatients,
    createPatient
  };