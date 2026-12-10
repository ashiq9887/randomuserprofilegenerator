import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  // get how many users are saved so we can show it in the link
  const savedCount = useSelector((state) => state.saved.list.length);

  return (
    <nav className="navbar">
      <h2 className="logo">Random Users</h2>
      <div className="links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/saved">Saved Profiles ({savedCount})</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
