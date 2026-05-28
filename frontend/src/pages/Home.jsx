import { useEffect, useState } from "react";

import Confetti from "react-confetti";

import API from "../services/api";

import socket from "../sockets/socket";

import useStore from "../store/useStore";

import LessonCard from "../components/LessonCard";

import AssessmentCard from "../components/AssessmentCard";

import Leaderboard from "../components/Leaderboard";

import NotificationPopup from "../components/NotificationPopup";

import StatsCard from "../components/StatsCard";

import Loader from "../components/Loader";

const Home = () => {
  const [lessons, setLessons] =
    useState([]);

  const [
    assessments,
    setAssessments,
  ] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [
    showConfetti,
    setShowConfetti,
  ] = useState(false);

  const {
    leaderboard,
    setLeaderboard,
    notifications,
    addNotification,
    xp,
    streak,
    level,
    setStats,
  } = useStore();

  // IMPORTANT:
  // Replace with your real MongoDB user ID
  const userId =
    "6a1824dc58a7e65c4147b033";

  useEffect(() => {
    fetchData();

    socket.on(
      "notification",
      (data) => {
        addNotification(data);
      }
    );

    socket.on(
      "leaderboard-update",
      () => {
        fetchLeaderboard();
      }
    );

    return () => {
      socket.off("notification");

      socket.off(
        "leaderboard-update"
      );
    };
  }, []);

  const fetchData = async () => {
    try {
      await Promise.all([
        fetchLessons(),
        fetchAssessments(),
        fetchLeaderboard(),
      ]);

      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchLessons = async () => {
    const { data } =
      await API.get("/lessons");

    setLessons(data);
  };

  const fetchAssessments =
    async () => {
      const { data } =
        await API.get(
          "/assessments"
        );

      setAssessments(data);
    };

  const fetchLeaderboard =
    async () => {
      const { data } =
        await API.get(
          "/leaderboard"
        );

      setLeaderboard(data);
    };

  const completeLesson =
    async (lessonId) => {
      try {
        const { data } =
          await API.post(
            "/lessons/complete",
            {
              userId,
              lessonId,
            }
          );

        setStats(
          data.xp,
          data.streak,
          data.level
        );

        setShowConfetti(true);

        setTimeout(() => {
          setShowConfetti(false);
        }, 3000);
      } catch (error) {
        console.log(error);
      }
    };

  const submitAssessment =
    async (
      assessmentId,
      answer
    ) => {
      try {
        const { data } =
          await API.post(
            "/assessments/submit",
            {
              userId,
              assessmentId,
              answer,
            }
          );

        alert(
          `Score: ${data.score}`
        );

        setStats(
          data.xp,
          streak,
          level
        );
      } catch (error) {
        console.log(error);
      }
    };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container">
      {showConfetti && (
        <Confetti />
      )}

      <NotificationPopup
        notifications={
          notifications
        }
      />

      <h1
        style={{
          marginBottom: "30px",
        }}
      >
        Student Dashboard
      </h1>

      <div
        className="grid stats-grid"
      >
        <StatsCard
          title="XP"
          value={xp}
        />

        <StatsCard
          title="Streak"
          value={streak}
        />

        <StatsCard
          title="Level"
          value={level}
        />
      </div>

      <h2 className="section-title">
        Lessons
      </h2>

      <div
        className="grid lesson-grid"
      >
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson._id}
            lesson={lesson}
            onComplete={
              completeLesson
            }
          />
        ))}
      </div>

      <h2 className="section-title">
        Assessments
      </h2>

      <div
        className="grid lesson-grid"
      >
        {assessments.map(
          (assessment) => (
            <AssessmentCard
              key={assessment._id}
              assessment={
                assessment
              }
              onSubmit={
                submitAssessment
              }
            />
          )
        )}
      </div>

      <h2 className="section-title">
        Top Students
      </h2>

      <Leaderboard
        leaderboard={leaderboard}
      />
    </div>
  );
};

export default Home;