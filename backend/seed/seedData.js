const mongoose = require("mongoose");

const dotenv = require("dotenv");

const connectDB = require("../config/db");

const Lesson = require("../models/Lesson");

const Assessment = require("../models/Assessment");

dotenv.config();

connectDB();

const seedData = async () => {
  try {
    await Lesson.deleteMany();

    await Assessment.deleteMany();

    const lessons = await Lesson.insertMany([
      {
        title: "React Basics",
        content: "React is a JavaScript library for building UI",
        xpReward: 50,
      },

      {
        title: "Node.js Basics",
        content: "Node.js allows JavaScript to run on server",
        xpReward: 50,
      },

      {
        title: "MongoDB Basics",
        content: "MongoDB is a NoSQL database",
        xpReward: 50,
      },
    ]);

    await Assessment.insertMany([
      {
        lessonId: lessons[0]._id,
        question: "What is React?",
        options: ["Database", "Library", "Browser", "OS"],
        correctAnswer: "Library",
      },

      {
        lessonId: lessons[1]._id,
        question: "What does Node.js do?",
        options: ["Frontend", "Backend", "Database", "Hosting"],
        correctAnswer: "Backend",
      },
    ]);

    console.log("Seed Data Inserted");

    process.exit();
  } catch (error) {
    console.log(error);

    process.exit(1);
  }
};

seedData();
