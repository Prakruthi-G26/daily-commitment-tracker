import './IntegrityScore.css'
function IntegrityScore({ total, honored }) {
  const score =
    total === 0 ? null : Math.round((honored / total) * 100);

  let message = "No commitments yet.";
  if (score !== null) {
    if (score === 100) message = "Strong follow-through today.";
    else if (score >= 70) message = "Good effort. Stay consistent.";
    else message = "Reflect and reset tomorrow.";
  }

  return (
    <section className="integrity-score">
      <h2 className="head">Today’s Integrity Score</h2>

      <output className="score-value">
        {score === null ? "—" : `${score}%`}
      </output>

      <p className="score-message">{message}</p>
    </section>
  );
}

export default IntegrityScore;
