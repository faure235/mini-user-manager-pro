// src/components/UserList.jsx

import { useState } from 'react';

function UserList() {
  const [users, setUsers] = useState(['Ali', 'Sara', 'Karim']);
  const [newUser, setNewUser] = useState('');
  const [error, setError] = useState('');

  const addUser = () => {
    // Validation : champ vide
    if (newUser.trim() === '') {
      setError('❌ Le nom ne peut pas être vide');
      return;
    }
    
    // Validation : doublon
    if (users.includes(newUser.trim())) {
      setError('❌ Cet utilisateur existe déjà');
      return;
    }
    
    // Ajout avec spread operator
    setUsers([...users, newUser.trim()]);
    setNewUser('');
    setError('');
  };

  const deleteUser = (userToDelete) => {
    setUsers(users.filter(user => user !== userToDelete));
  };

  const sortUsers = () => {
    setUsers([...users].sort());
  };

  return (
    <div style={{
      padding: '20px',
      margin: '20px',
      backgroundColor: '#fff3e0',
      borderRadius: '10px'
    }}>
      <h2>📋 Liste des utilisateurs</h2>
      <p>Total : {users.length} utilisateur(s)</p>
      
      <div>
        <input
          type="text"
          value={newUser}
          onChange={(e) => setNewUser(e.target.value)}
          placeholder="Entrez un nom"
          style={inputStyle}
          onKeyPress={(e) => e.key === 'Enter' && addUser()}
        />
        <button onClick={addUser} style={buttonStyle}>➕ Ajouter</button>
        <button onClick={sortUsers} style={{...buttonStyle, backgroundColor: '#ff9800'}}>🔤 Trier</button>
      </div>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map((user, index) => (
          <li key={index} style={{
            padding: '10px',
            margin: '5px',
            backgroundColor: '#e0e0e0',
            borderRadius: '5px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span>👤 {user}</span>
            <button 
              onClick={() => deleteUser(user)}
              style={{ ...buttonStyle, backgroundColor: '#f44336', padding: '5px 10px' }}
            >
              ❌ Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const inputStyle = {
  padding: '10px',
  margin: '5px',
  fontSize: '16px',
  borderRadius: '5px',
  border: '1px solid #ccc',
  width: '200px'
};

const buttonStyle = {
  margin: '5px',
  padding: '10px 15px',
  fontSize: '16px',
  cursor: 'pointer',
  backgroundColor: '#4caf50',
  color: 'white',
  border: 'none',
  borderRadius: '5px'
};

export default UserList;