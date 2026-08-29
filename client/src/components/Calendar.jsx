// Calendar.jsx - FullCalendar component with event management
import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction';
import { fetchEvents, createEvent, updateEvent, deleteEvent } from '../services/api';
import EventModal from './EventModal';

const Calendar = ({ events, isModalOpen, selectedEvent, selectedDateInfo, onClose, onDateClick, onEventClick, onSubmit }) => {
  const [eventFormData, setEventFormData] = useState({
    title: '',
    description: '',
    color: '#3788d8',
    allDay: false
  });

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Update form data when date is selected
  useEffect(() => {
    if (selectedDateInfo) {
      setStartDate(selectedDateInfo.range.startStr);
      setEndDate(selectedDateInfo.range.endStr);
      setEventFormData(prev => ({
        ...prev,
        title: '',
        description: '',
        allDay: false
      }));
    } else if (selectedEvent) {
      setStartDate(selectedEvent.startStr);
      setEndDate(selectedEvent.endStr);
      setEventFormData({
        title: selectedEvent.title || '',
        description: selectedEvent.description || '',
        color: selectedEvent.backgroundColor || '#3788d8',
        allDay: selectedEvent.allDay || false
      });
    }
  }, [selectedDateInfo, selectedEvent]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEventFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    setEventFormData(prev => ({ ...prev, allDay: e.target.checked }));
  };

  const handleSubmit = async () => {
    const eventData = {
      id: selectedEvent?.id,
      title: eventFormData.title,
      description: eventFormData.description,
      color: eventFormData.color,
      start: startDate,
      end: endDate,
      allDay: eventFormData.allDay
    };

    try {
      if (selectedEvent) {
        await updateEvent(selectedEvent.id, eventData);
      } else {
        await createEvent(eventData);
      }
      onSubmit(eventData);
    } catch (error) {
      console.error('Error saving event:', error);
    }
  };

  return (
    <div>
      <FullCalendar
        style={{ width: '100%', height: 'auto' }}
        plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
        }}
        events={events}
        dateClick={(info) => {
          onDateClick(info);
        }}
        eventClick={(clickInfo) => {
          onEventClick(clickInfo);
        }}
        height="auto"
      />

      {isModalOpen && (
        <EventModal
          event={selectedEvent}
          selectedDateInfo={selectedDateInfo}
          formData={eventFormData}
          startDate={startDate}
          endDate={endDate}
          onClose={onClose}
          onChange={handleInputChange}
          onSubmit={handleSubmit}
          onCheckboxChange={handleCheckboxChange}
        />
      )}
    </div>
  );
};

export default Calendar;