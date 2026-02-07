import React, {useState} from "react";
import Header from "../components/Header";
import CommitmentForm from "../components/CommitmentForm";
import CommitmentCard from "../components/CommitmentCard";
import IntegrityScore from "../components/IntegrityScore";
import ReflectionBox from "../components/ReflectionBox";

function Home(){
  const [commitments, setCommitments] = useState([]);
  const [reflection, setReflection] = useState([]);
  const userName = "Prakruthi";
  const commitmentCount = commitments.length;

  //Commitment card operations
  const handleUpdateStatus = (id, newStatus) => {
    setCommitments(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
  };

  const handleDelete = (id) => {
    setCommitments(prev => prev.filter(c => c.id !== id));
  };

  ///IntegrityScore operations
  const allHonored = commitments.length > 0 && commitments.every(c => c.status === "honored");


  return (
    <div>
        {/* {<input value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Enter your name"/>} */}

        <Header name={userName} date={new Date().toLocaleDateString()}/>
        {commitments.length > 0 && (
            <IntegrityScore total={commitments.length} honored={commitments.filter(c => c.status === "honored").length} />
        )}

        <CommitmentForm onAddCommitment={(newC) => setCommitments([...commitments, {...newC, id: Date.now()}])}  commitmentCount={commitmentCount} />

        <div className="commitment-card">
        <h2 className="commitments-heading">Commitments for Today</h2>
        <div className="wrapper">
          {commitments.map((c) => (
            <CommitmentCard key={c.id} commitment={c} onUpdateStatus={handleUpdateStatus} onDelete={handleDelete}/>
          ))}
        </div>
        </div>


        
        <ReflectionBox reflection={reflection} onChange={(e) => setReflection(e.target.value)} isLocked={!allHonored} />

    </div>
  );

}

export default Home;