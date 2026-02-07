import React from "react";
import './CommitmentCard.css'
function CommitmentCard({ commitment, onUpdateStatus, onDelete }) {
    return (
        <div className="wrapper">
        <div className={`card ${commitment.status}`}>
            <h3>{commitment.title}</h3>
            <p>Purpose: {commitment.purpose}</p>
            <p>Effort: <strong>{commitment.effort}</strong></p>
            <p>Status: <strong>{commitment.status}</strong></p>
            <select className="status" value={commitment.status} onChange={(e) => onUpdateStatus(commitment.id, e.target.value)}>
                <option value="pending">Pending</option>
                <option value="honored">Honored</option>
                <option value="broken">Broken</option>
            </select>
            <button className="delete" onClick={() => onDelete(commitment.id)}> Delete</button>
        </div>
        </div>
    );
}

export default CommitmentCard;