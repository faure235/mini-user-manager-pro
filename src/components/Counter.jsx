// src/components/Counter.jsx

import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  const increment = () => {
    if (count < 10) {
      setCount(count + 1);
      setMessage('');
    } else {
      setMessage('⚠️ Limite maximale atteinte ! (10)');
    }
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
      setMessage('');
    }
  };

  const reset = () => {
    setCount(0);
    setMessage('');
  };

  return (
    <div style={{
      textAlign: 'center',
      padding: '20px',
      margin: '20px',
      backgroundColor: '#e3f2fd',
      borderRadius: '10px',
      border: '2px solid #2196f3'
    }}>
      <h2 style={{ color: '#1976d2' }}>🧮 Compteur d'utilisateurs</h2>
      
      {/* Chiffre du compteur - GROS et CLAIR */}
      <div style={{
        fontSize: '72px',
        fontWeight: 'bold',
        color: '#2196f3',
        backgroundColor: 'white',
        display: 'inline-block',
        padding: '20px 40px',
        borderRadius: '20px',
        margin: '20px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
      }}>
        {count}
      </div>
      
      <div>
        <button onClick={increment} style={{
          margin: '5px',
          padding: '10px 20px',
          fontSize: '18px',
          cursor: 'pointer',
          backgroundColor: '#4caf50',
          color: 'white',
          border: 'none',
          borderRadius: '5px'
        }}>
          ➕ +1
        </button>
        
        <button onClick={decrement} style={{
          margin: '5px',
          padding: '10px 20px',
          fontSize: '18px',
          cursor: 'pointer',
          backgroundColor: '#f44336',
          color: 'white',
          border: 'none',
          borderRadius: '5px'
        }}>
          ➖ -1
        </button>
        
        <button onClick={reset} style={{
          margin: '5px',
          padding: '10px 20px',
          fontSize: '18px',
          cursor: 'pointer',
          backgroundColor: '#ff9800',
          color: 'white',
          border: 'none',
          borderRadius: '5px'
        }}>
          🔄 Reset
        </button>
      </div>
      
      {message && <p style={{ 
        color: 'red', 
        fontWeight: 'bold',
        marginTop: '15px'
      }}>{message}</p>}
    </div>
  );
}

export default Counter;