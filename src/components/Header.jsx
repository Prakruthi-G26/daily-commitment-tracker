import './Header.css';
function Header({ name, date }) {
  return (
    <header className="header">
        <h1 className="app-title">{name}'s Daily Commitment Tracker</h1>
        <p className="date-text">Date: {date}</p>
    </header>
  );
}
    

export default Header;