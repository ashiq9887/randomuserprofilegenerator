import { useDispatch, useSelector } from "react-redux";
import { fetchUser, clearUsers } from "../features/usersSlice";
import UserCard from "../components/UserCard";

function HomePage() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.users);

  function handleGenerate() {
    dispatch(fetchUser());
  }

  function handleClear() {
    dispatch(clearUsers());
  }

  return (
    <div>
      <h1>Random User Profile Generator</h1>

      <div className="button-row">
        <button className="btn" onClick={handleGenerate} disabled={loading}>
          {loading ? "Loading..." : "Generate Random User"}
        </button>

        <button
          className="btn clear-btn"
          onClick={handleClear}
          disabled={list.length === 0}
        >
          Clear Users
        </button>
      </div>

      {error && <p className="error">Something went wrong: {error}</p>}

      {list.length === 0 && !loading && (
        <p className="empty">
          No users yet. Click "Generate Random User" to get started.
        </p>
      )}

      <div className="card-grid">
        {list.map((user, index) => (
          <UserCard key={user.id} user={user} index={index} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
