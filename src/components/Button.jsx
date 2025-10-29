import React from 'react';

function Button({ children, onClick, type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        padding: '10px 20px',
        borderRadius: '5px',
        backgroundColor: '#646cff',
        color: 'white',
        border: 'none',
        cursor: 'pointer',
        fontWeight: 'bold',
        marginTop: '10px'
      }}
    >
      {children}
    </button>
  );
}

export default Button;