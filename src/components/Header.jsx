// src/components/Header.jsx

function Header() {
  return (
    <header style={{ 
      backgroundColor: '#2c3e50', 
      color: 'white', 
      padding: '20px',
      textAlign: 'center',
      borderRadius: '10px',
      marginBottom: '20px'
    }}>
      <h1>👥 Mini User Manager</h1>
      <p>Gérez vos utilisateurs simplement et efficacement</p>
    </header>
  );
}

export default Header;