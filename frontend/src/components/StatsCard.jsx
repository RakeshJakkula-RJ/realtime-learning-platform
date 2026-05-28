const StatsCard = ({
  title,
  value,
}) => {
  return (
    <div className="card">
      <h3>{title}</h3>

      <h1
        style={{
          marginTop: "10px",
        }}
      >
        {value}
      </h1>
    </div>
  );
};

export default StatsCard;