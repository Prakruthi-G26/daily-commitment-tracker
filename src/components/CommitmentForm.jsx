import { useState } from "react";
import './style.css'

function CommitmentForm({ onAddCommitment, commitmentCount }) {
  const [commitment, setCommitment] = useState({
    title: "",
    purpose: "",
    effort: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCommitment((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!commitment.title || !commitment.purpose || !commitment.effort) {
      setError("All fields are required.");
      return;
    }

    onAddCommitment({
      ...commitment,
      status: "pending",
    });

    setCommitment({
      title: "",
      purpose: "",
      effort: "",
    });

    setError("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="heading">Add Today’s Commitment</h2>
      <div className="container">
      <label className="label">
        Commitment title
        <input className="input"
          name="title"
          value={commitment.title}
          onChange={handleChange}
          placeholder="What will you commit to?"
        />
      </label>

      <label className="label">
        Purpose
        <input className="input"
          name="purpose"
          value={commitment.purpose}
          onChange={handleChange}
          placeholder="Why does this matter?"
        />
      </label>

      <label className="label">
        Effort level
        <select className="effort"
          name="effort"
          value={commitment.effort}
          onChange={handleChange}
        >
          <option value="">Select effort</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
      

      {error && <p className="error">{error}</p>}

      <button className="btn" type="submit">Add Commitment</button>

      {commitmentCount >= 3 && (
        <p className="warning">
          You’ve added many commitments. Be realistic to maintain integrity.
        </p>
      )}
      </div>
    </form>
  );
}

export default CommitmentForm;
