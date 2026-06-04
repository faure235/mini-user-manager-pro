import { FaTrash, FaEdit, FaEnvelope, FaPhone, FaMapMarker } from 'react-icons/fa';
import { useState } from 'react';
function UserCard({ user, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user.name);
  const [editedEmail, setEditedEmail] = useState(user.email);
  const handleUpdate = () => {
    onUpdate({ ...user, name: editedName, email: editedEmail });
    setIsEditing(false);
  };
  return (
    <div className="user-card">
      <img src={user.avatar} alt={user.name} className="avatar" />
      {isEditing ? (
        <div>
          <input value={editedName} onChange={e => setEditedName(e.target.value)} />
          <input value={editedEmail} onChange={e => setEditedEmail(e.target.value)} />
          <button onClick={handleUpdate}>💾 Sauver</button>
          <button onClick={() => setIsEditing(false)}>❌ Annuler</button>
        </div>
      ) : (
        <>
          <h3>{user.name}</h3>
          <p><FaEnvelope /> {user.email}</p>
          <p><FaMapMarker /> {user.city}</p>
          <p><FaPhone /> {user.phone}</p>
          <div className="card-actions">
            <button onClick={() => setIsEditing(true)}><FaEdit /></button>
            <button onClick={() => onDelete(user.id)}><FaTrash /></button>
          </div>
        </>
      )}
    </div>
  );
}
export default UserCard;
