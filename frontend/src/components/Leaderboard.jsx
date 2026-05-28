const Leaderboard = ({
  leaderboard,
}) => {
  return (
    <div className="card">
      <h2>Leaderboard</h2>

      <div
        style={{
          marginTop: "20px",
        }}
      >
        {leaderboard.map(
          (user, index) => (
            <div
              key={user._id}
              style={{
                marginBottom: "10px",
              }}
            >
              #{index + 1} {user.name}
              — XP: {user.xp}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Leaderboard;