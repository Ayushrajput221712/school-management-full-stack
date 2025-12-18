const Admission = require('../models/Admission');

exports.submitAdmission = async (req, res) => {
  try {
    const {
      studentName,
      dateOfBirth,
      gender,
      classApplyingFor,
      parentName,
      parentContact,
      email,
      address,
    } = req.body;

    if (
      !studentName ||
      !dateOfBirth ||
      !gender ||
      !classApplyingFor ||
      !parentName ||
      !parentContact ||
      !email ||
      !address
    ) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }

    const admission = new Admission({
      studentName,
      dateOfBirth,
      gender,
      classApplyingFor,
      parentName,
      parentContact,
      email,
      address,
    });

    await admission.save();
    res.status(201).json({
      message: 'Admission application submitted successfully',
      admission,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAdmissions = async (req, res) => {
  try {
    const admissions = await Admission.find();
    res.status(200).json({ admissions });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAdmissionById = async (req, res) => {
  try {
    const admission = await Admission.findById(req.params.id);
    if (!admission) {
      return res.status(404).json({ message: 'Admission not found' });
    }
    res.status(200).json({ admission });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateAdmission = async (req, res) => {
  try {
    const { status } = req.body;

    const admission = await Admission.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!admission) {
      return res.status(404).json({ message: 'Admission not found' });
    }

    res.status(200).json({ message: 'Admission updated successfully', admission });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.deleteAdmission = async (req, res) => {
  try {
    const admission = await Admission.findByIdAndDelete(req.params.id);
    if (!admission) {
      return res.status(404).json({ message: 'Admission not found' });
    }
    res.status(200).json({ message: 'Admission deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
