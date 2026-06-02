// src/components/UserCard.jsx

function UserCard(props) {
  return (
    <div 
      className="user-card"
      style={{
        border: '1px solid #ddd',
        borderRadius: '10px',
        padding: '15px',
        margin: '10px',
        width: '250px',
        display: 'inline-block',
        backgroundColor: props.color || '#f9f9f9',
        transition: 'all 0.3s ease'
      }}
    >
      <h3 style={{ color: '#2196f3', marginBottom: '10px' }}>👤 {props.name}</h3>
      <p style={{ margin: '5px 0' }}>📧 {props.email}</p>
      <p style={{ margin: '5px 0' }}>📍 {props.city}</p>
      <p style={{ margin: '5px 0' }}>📞 {props.phone}</p>
    </div>
  );
}

export default UserCard;