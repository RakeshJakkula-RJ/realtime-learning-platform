const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  {
    title: String,

    content: String,

    xpReward: {
      type: Number,
      default: 50,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Lesson", lessonSchema);
