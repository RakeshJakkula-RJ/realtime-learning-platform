const express = require("express");

const router = express.Router();

const {
  getLessons,
  completeLesson,
} = require("../controllers/lessonController");

router.get("/", getLessons);

router.post("/complete", completeLesson);

module.exports = router;
