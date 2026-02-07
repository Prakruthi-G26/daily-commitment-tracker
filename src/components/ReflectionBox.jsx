import './ReflectionBox.css'
function ReflectionBox({ reflection, onChange, isLocked }) {
  return (
    <section className="reflection-box">
      <h2 className='reflection'>End of Day Reflection</h2>

      <textarea className='text-box'
        id="reflection"
        placeholder="What helped or blocked your commitments today?"
        value={reflection}
        onChange={onChange}
        disabled={isLocked}
      />

      {isLocked && (
        <p className="lock-message">
          Honor all commitments to unlock reflection.
        </p>
      )}
    </section>
  );
}

export default ReflectionBox;
