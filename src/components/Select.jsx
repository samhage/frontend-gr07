import React from 'react';

function Select({ label, value, onChange, options }) {
  return (
    <div style={{ marginBottom: '10px', width: '100%' }}>
      {label && <label>{label}</label>}
      <select
        value={value}
        onChange={onChange}
        style={{
          width: '100%',
          padding: '8px',
          marginTop: '5px',
          borderRadius: '5px',
          border: '1px solid #ccc',
        }}
      >
        <option value="">Selecione...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;