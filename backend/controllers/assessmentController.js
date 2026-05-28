const Assessment = require("../models/Assessment");
const User = require("../models/User");

exports.getAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find();

    res.json(assessments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.submitAssessment = async (req, res) => {
  try {
    const { userId, assessmentId, answer } = req.body;

    const assessment = await Assessment.findById(assessmentId);

    const user = await User.findById(userId);

    let score = 0;

    if (answer === assessment.correctAnswer) {
      score = 100;

      user.xp += 20;
    }

    await user.save();

    req.io.emit("leaderboard-update");

    res.json({
      score,
      xp: user.xp,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
