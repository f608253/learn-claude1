// App.jsx - Main application component that combines all parts of the UI
import React, { useState, useEffect } from 'react';
import Toolbar from './Toolbar';
import Calendar from './Calendar';
import { fetchEvents } from '../services/api';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedDateInfo, setSelectedDateInfo] = useState(null);
  const [events, setEvents] = useState([]);

  // Load events on mount
  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const data = await fetchEvents();
      setEvents(data);
    } catch (error) {
      console.error('Error loading events:', error);
    }
  };

  const handleDateClick = (info) => {
    setSelectedEvent(null);
    setSelectedDateInfo(info);
    setIsModalOpen(true);
  };

  const handleEventClick = (clickInfo) => {
    setSelectedEvent(clickInfo.event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
    setSelectedDateInfo(null);
  };

  const handleSubmit = async (eventData) => {
    // Refresh events from API after successful submit
    await loadEvents();
    handleCloseModal();
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>My Calendar Application</h1>
      <Toolbar onAddEvent={() => {
        setSelectedEvent(null);
        setSelectedDateInfo(null);
        setIsModalOpen(true);
      }} />
      <Calendar
        events={events}
        isModalOpen={isModalOpen}
        selectedEvent={selectedEvent}
        selectedDateInfo={selectedDateInfo}
        onClose={handleCloseModal}
        onDateClick={handleDateClick}
        onEventClick={handleEventClick}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default App;