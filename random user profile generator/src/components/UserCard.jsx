import { useDispatch, useSelector } from "react-redux";
import { saveUser } from "../features/savedSlice";

// props: user = the user object, index = position in the list
function UserCard({ user, index }) {
  const dispatch = useDispatch();
  const savedList = useSelector((state) => state.saved.list);

  // is this user already in the saved list?
  const isSaved = savedList.some((u) => u.id === user.id);

  function handleSave() {
    dispatch(saveUser(user));
  }

  return (
    <div className="card">
      <p className="slno">#{index + 1}</p>
      <img src={user.picture} alt={user.name} className="avatar" />
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Gender: {user.gender}</p>
      <p>Country: {user.country}</p>

      <button
        className="btn save-btn"
        onClick={handleSave}
        disabled={isSaved}
      >
        {isSaved ? "Saved" : "Save"}
      </button>
    </div>
  );
}

export default UserCard;
