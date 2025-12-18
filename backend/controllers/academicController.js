const Academic = require('../models/Academic');

exports.createAcademic = async (req, res) => {
  try {
    const { className, subjects, curriculum, teachers } = req.body;

    if (!className || !subjects || !curriculum) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }

    const academic = new Academic({
      className,
      subjects,
      curriculum,
      teachers: teachers || [],
    });

    await academic.save();
    res.status(201).json({
      message: 'Academic information created successfully',
      academic,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAcademics = async (req, res) => {
  try {
    const academics = await Academic.find();
    res.status(200).json({ academics });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAcademicById = async (req, res) => {
  try {
    const academic = await Academic.findById(req.params.id);
    if (!academic) {
      return res.status(404).json({ message: 'Academic information not found' });
    }
    res.status(200).json({ academic });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateAcademic = async (req, res) => {
  try {
    const { className, subjects, curriculum, teachers } = req.body;

    const academic = await Academic.findByIdAndUpdate(
      req.params.id,
      { className, subjects, curriculum, teachers },
      { new: true, runValidators: true }
    );

    if (!academic) {
      return res.status(404).json({ message: 'Academic information not found' });
    }

    res.status(200).json({ message: 'Academic information updated successfully', academic });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.deleteAcademic = async (req, res) => {
  try {
    const academic = await Academic.findByIdAndDelete(req.params.id);
    if (!academic) {
      return res.status(404).json({ message: 'Academic information not found' });
    }
    res.status(200).json({ message: 'Academic information deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
