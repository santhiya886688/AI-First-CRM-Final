import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div>
        <h2>AI-First CRM</h2>
        <p>Pharmaceutical Customer Relationship Management</p>
      </div>

      <div className="profile">
        <div className="avatar">
          A
        </div>

        <div>
          <h4>Admin</h4>
          <span>Sales Representative</span>
        </div>
      </div>

    </header>
  );
}

export default Navbar;