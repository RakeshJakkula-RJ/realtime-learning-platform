const AssessmentCard = ({
  assessment,
  onSubmit,
}) => {
  return (
    <div className="card">
      <h3>
        {assessment.question}
      </h3>

      <div
        style={{
          marginTop: "15px",
        }}
      >
        {assessment.options.map(
          (option) => (
            <button
              key={option}
              className="btn"
              style={{
                marginRight: "10px",
              }}
              onClick={() =>
                onSubmit(
                  assessment._id,
                  option
                )
              }
            >
              {option}
            </button>
          )
        )}
      </div>
    </div>
  );
};

export default AssessmentCard;