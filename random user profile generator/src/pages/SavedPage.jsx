import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../features/savedSlice";

function SavedPage() {
  const dispatch = useDispatch();
  const savedList = useSelector((state) => state.saved.list);

  return (
    <div>
      <h1>Saved Profiles</h1>

      {savedList.length === 0 && (
        <p className="empty">
          You have not saved anyone yet. Go to Home and save a profile.
        </p>
      )}

      <div className="card-grid">
        {savedList.map((user) => (
          <div className="card" key={user.id}>
            <img src={user.picture} alt={user.name} className="avatar" />
            <h3>{user.name}</h3>
            <button
              className="btn remove-btn"
              onClick={() => dispatch(removeUser(user.id))}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SavedPage;
