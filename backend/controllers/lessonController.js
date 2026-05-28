const Lesson = require("../models/Lesson");
const User = require("../models/User");
const Progress = require("../models/Progress");
const Notification = require("../models/Notification");

exports.getLessons = async (req, res) => {
  try {
    const lessons = await Lesson.find();

    res.json(lessons);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.completeLesson = async (req, res) => {
  try {
    const { userId, lessonId } = req.body;

    const lesson = await Lesson.findById(lessonId);

    const user = await User.findById(userId);

    let progress = await Progress.findOne({
      userId,
    });

    if (!progress) {
      progress = await Progress.create({
        userId,
        completedLessons: [],
      });
    }

    progress.completedLessons.push(lessonId);

    progress.totalXP += lesson.xpReward;

    await progress.save();

    user.xp += lesson.xpReward;

    user.streak += 1;

    if (user.xp >= 200) {
      user.level = 2;
    }

    await user.save();

    const notification = await Notification.create({
      userId,
      message: `You earned ${lesson.xpReward} XP`,
    });

    req.io.emit("notification", notification);

    req.io.emit("leaderboard-update");

    res.json({
      success: true,
      xp: user.xp,
      streak: user.streak,
      level: user.level,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
