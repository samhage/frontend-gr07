import React from 'react';

function InputText({ label, value, onChange, type = 'text', placeholder }) {
  return (
    <div style={{ marginBottom: '10px', width: '100%' }}>
      {label && <label>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '8px',
          marginTop: '5px',
          borderRadius: '5px',
          border: '1px solid #ccc',
        }}
      />
    </div>
  );
}

export default InputText;