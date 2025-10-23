'use client';

import { useState } from 'react';
import './calendar.css';

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [eventText, setEventText] = useState('');

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const firstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleDateClick = (day) => {
    const dateKey = `${currentDate.getFullYear()}-${currentDate.getMonth()}-${day}`;
    setSelectedDate(dateKey);
    setEventText(events[dateKey] || '');
  };

  const saveEvent = () => {
    if (selectedDate) {
      setEvents({
        ...events,
        [selectedDate]: eventText
      });
      setSelectedDate(null);
      setEventText('');
    }
  };

  const deleteEvent = () => {
    if (selectedDate) {
      const newEvents = { ...events };
      delete newEvents[selectedDate];
      setEvents(newEvents);
      setSelectedDate(null);
      setEventText('');
    }
  };

  const renderCalendar = () => {
    const days = [];
    const totalDays = daysInMonth(currentDate);
    const firstDay = firstDayOfMonth(currentDate);
    const today = new Date();

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    for (let day = 1; day <= totalDays; day++) {
      const dateKey = `${currentDate.getFullYear()}-${currentDate.getMonth()}-${day}`;
      const isToday =
        day === today.getDate() &&
        currentDate.getMonth() === today.getMonth() &&
        currentDate.getFullYear() === today.getFullYear();
      const hasEvent = events[dateKey];

      days.push(
        <div
          key={day}
          className={`calendar-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}`}
          onClick={() => handleDateClick(day)}
        >
          <span className="day-number">{day}</span>
          {hasEvent && <div className="event-indicator">•</div>}
        </div>
      );
    }

    return days;
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <h1>📅 Calendar App</h1>
      </div>

      <div className="calendar-controls">
        <button onClick={prevMonth} className="nav-button">‹</button>
        <h2>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
        <button onClick={nextMonth} className="nav-button">›</button>
      </div>

      <div className="calendar-weekdays">
        <div>Sun</div>
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
      </div>

      <div className="calendar-grid">
        {renderCalendar()}
      </div>

      {selectedDate && (
        <div className="event-modal">
          <div className="event-modal-content">
            <h3>Add/Edit Event</h3>
            <textarea
              value={eventText}
              onChange={(e) => setEventText(e.target.value)}
              placeholder="Enter event details..."
              rows="4"
            />
            <div className="event-modal-buttons">
              <button onClick={saveEvent} className="save-button">Save</button>
              <button onClick={deleteEvent} className="delete-button">Delete</button>
              <button onClick={() => setSelectedDate(null)} className="cancel-button">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
