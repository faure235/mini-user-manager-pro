// src/components/ApiUsers.jsx

import { useState, useEffect } from 'react';

function ApiUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect avec [] = s'exécute UNE SEULE fois au chargement
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        setUsers(data);
        setError(null);
      } catch (err) {
        setError('❌ Impossible de charger les utilisateurs: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // Le tableau vide [] = exécuter une seule fois

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <div className="loader"></div>
        <p>⏳ Chargement des utilisateurs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} style={buttonStyle}>
          🔄 Réessayer
        </button>
      </div>
    );
  }

  return (
    <div style={{
      padding: '20px',
      margin: '20px',
      backgroundColor: '#e8f5e9',
      borderRadius: '10px'
    }}>
      <h2>🌐 Utilisateurs depuis l'API</h2>
      <p>{users.length} utilisateurs chargés</p>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {users.map(user => (
          <div key={user.id} style={{
  border: '1px solid #4caf50',
  borderRadius: '10px',
  padding: '15px',
  margin: '10px',
  width: '250px',
  backgroundColor: '#ffffff',
  color: '#000000',  // ← AJOUTE ceci
  transition: 'all 0.3s ease'
}}
className="api-user-card"
>
            <h3>👤 {user.name}</h3>
            <p>📧 {user.email}</p>
            <p>📍 {user.address?.city || 'Non spécifiée'}</p>
            <p>📞 {user.phone}</p>
            <p>🏢 {user.company?.name || 'Non spécifiée'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: '10px 20px',
  fontSize: '16px',
  cursor: 'pointer',
  backgroundColor: '#2196f3',
  color: 'white',
  border: 'none',
  borderRadius: '5px'
};

export default ApiUsers;