import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const INITIAL_ITEMS = [
  { id: 1, name: "Network Policy A" },
  { id: 2, name: "Network Policy B" },
  { id: 3, name: "Network Policy C" },
];

export default function Protected() {
  // retrieve info from useAuth
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  // hold the items in state
  const [items, setItems] = useState(INITIAL_ITEMS);
  // checks if user has permission 
  const canEdit = user?.role === "read-write";

  // delete item from the list of items,filter out the item with the id that was given 
  function handleDelete(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }
  // add new item to the list of items
  function handleAdd() {
    const name = `New Policy ${items.length + 1}`;
    setItems((prev) => [...prev, { id: Date.now(), name }]);
  }
  function handleLogout() {
    logout();
    navigate("/login");
  }
  return (
    <div className="auth-card wide">
      <div className="protected-header">
        <div>
          <h1>Protected Dashboard</h1>
          <p className="muted">
            Logged in as <strong>{user?.name}</strong> ({user?.email}) — role:{" "}
            <span className={`role-badge ${canEdit ? "rw" : "ro"}`}>{user?.role}</span>
          </p>
        </div>
        <button className="secondary" onClick={handleLogout}>
          Log Out
        </button>
      </div>
      {!canEdit && (
        <p className="muted small">You have read-only access. Edit actions are disabled.</p>
      )}

      <ul className="item-list">
        {items.map((item) => (
          <li key={item.id}>
            <span>{item.name}</span>
            {canEdit && (
              <button className="danger small-btn" onClick={() => handleDelete(item.id)}>
                Delete
              </button>
            )}
          </li>
        ))}
      </ul>
      <button onClick={handleAdd} disabled={!canEdit} title={!canEdit ? "Read-only users cannot add items" : ""}>
        + Add Item
      </button>
    </div>
  );
}

