import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>🍽️ Restaurant Reservation System</h2>

      <div>
        <Link to="/">Home</Link>{" | "}
        <Link to="/reserve">Make Reservation</Link>{" | "}
        <Link to="/reservations">Reservations</Link>
      </div>
    </nav>
  );
}

export default Navbar;