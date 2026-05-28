const express = require("express");

const router = express.Router();

const {
  getAssessments,
  submitAssessment,
} = require("../controllers/assessmentController");

router.get("/", getAssessments);

router.post("/submit", submitAssessment);

module.exports = router;
