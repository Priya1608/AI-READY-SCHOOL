import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">AI Ready School</h1>

      <ul className="nav-links">
        <li>Products</li>
        <li>Solutions</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <button className="demo-btn">Book Demo</button>
    </nav>
  );
}

export default Navbar;