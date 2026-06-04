import UserCard from './UserCard';
function UserList({ users, onDelete, onUpdate }) {
  if (users.length === 0) return <div className="empty-state">🤷 Aucun utilisateur trouvé</div>;
  return (
    <div className="user-grid">
      {users.map(user => <UserCard key={user.id} user={user} onDelete={onDelete} onUpdate={onUpdate} />)}
    </div>
  );
}
export default UserList;
