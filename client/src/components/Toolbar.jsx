// Toolbar.jsx - Contains view controls and add event button
import React from 'react';

const Toolbar = ({ onAddEvent }) => {
  return (
    <div style={{ marginBottom: '1rem', padding: '0.5rem', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        <div style={{ marginRight: '0.5rem' }}>
          <select style={{ padding: '0.5rem' }}>
            <option>Month</option>
            <option>Week</option>
            <option>Day</option>
            <option>List</option>
          </select>
        </div>
        <button
          onClick={onAddEvent}
          style={{
            marginRight: 'auto',
            padding: '0.5rem 1rem',
            backgroundColor: '#3788d8',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Add Event
        </button>
      </div>
    </div>
  );
};

export default Toolbar;