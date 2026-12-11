import "../styles/scoreboard.css";

export default function Scoreboard({ score, bestScore, setScore, setSelected }) {
  function handleRestart() {
    setScore(() => 0);
    setSelected(() => []);
  }
  return (
    <div className="scoreboard">
      <p>Current Score: {score}</p>
      <p>Best Score: {bestScore}</p>
      <button onClick={handleRestart}>Restart Game</button>
    </div>
  );
}
