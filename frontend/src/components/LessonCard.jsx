const LessonCard = ({
  lesson,
  onComplete,
}) => {
  return (
    <div className="card">
      <h3>{lesson.title}</h3>

      <p
        style={{
          marginTop: "10px",
        }}
      >
        {lesson.content}
      </p>

      <p
        style={{
          marginTop: "10px",
        }}
      >
        XP Reward: {lesson.xpReward}
      </p>

      <button
        className="btn"
        onClick={() =>
          onComplete(lesson._id)
        }
      >
        Complete Lesson
      </button>
    </div>
  );
};

export default LessonCard;