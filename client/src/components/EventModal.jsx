// EventModal.jsx - Modal form for adding/editing events
import React from 'react';

const EventModal = ({
  event,
  selectedDateInfo,
  formData,
  startDate,
  endDate,
  onClose,
  onChange,
  onSubmit,
  onCheckboxChange
}) => {
  return (
    <div>
      <div aria-hidden="true" style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
      }}>
        <div style={{
          background: 'white', padding: '1.5rem', borderRadius: '4px', width: '400px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
        }}>
          <h3 style={{ marginTop: 0 }}>{event ? 'Edit Event' : 'New Event'}</h3>

          <div style={styles.formGroup}>
            <label>
              Title
              <input type="text" name="title" value={formData.title} onChange={onChange} required />
            </label>
          </div>

          <div style={styles.formGroup}>
            <label>
              Start Date/Time
              <input type="datetime-local" name="start" value={startDate} onChange={onChange} />
            </label>
          </div>

          <div style={styles.formGroup}>
            <label>
              End Date/Time
              <input type="datetime-local" name="end" value={endDate} onChange={onChange} />
            </label>
          </div>

          <div style={styles.formGroup}>
            <label>
              All Day
              <input type="checkbox" name="allDay" checked={formData.allDay} onChange={onCheckboxChange} />
            </label>
          </div>

          <div style={styles.formGroup}>
            <label>
              Color
              <input type="color" name="color" value={formData.color} onChange={onChange} />
            </label>
          </div>

          <div style={styles.formGroup}>
            <label>
              Description
              <textarea name="description" value={formData.description} onChange={onChange}
                        placeholder="Optional description" />
            </label>
          </div>

          <div style={styles.actions}>
            <button type="button" style={{ marginRight: '0.5rem' }} onClick={onClose}>
              Cancel
            </button>
            <button type="button" style={styles.primaryButton} onClick={onSubmit}>
              {event ? 'Update' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  formGroup: {
    marginBottom: '1rem'
  },
  primaryButton: {
    backgroundColor: '#3788d8',
    color: 'white',
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default EventModal;