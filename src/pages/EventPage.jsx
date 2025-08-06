import React, { useContext, useState } from 'react';
import { EventContext } from '../context/EventContext';
import { useNavigate } from 'react-router-dom';

export default function EventPage() {
  const { eventName, organizer, setEventName, setOrganizer } = useContext(EventContext);
  const [newEvent, setNewEvent] = useState(eventName);
  const [newOrganizer, setNewOrganizer] = useState(organizer);
  const navigate = useNavigate();

  const handleSave = () => {
    setEventName(newEvent);
    setOrganizer(newOrganizer);
    navigate('/');
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Event Info Manager</h2>
      <input
        type="text"
        value={newEvent}
        onChange={e => setNewEvent(e.target.value)}
        placeholder="Event Name"
      />
      <input
        type="text"
        value={newOrganizer}
        onChange={e => setNewOrganizer(e.target.value)}
        placeholder="Organizer Name"
      />
      <button onClick={handleSave}>Save Event Info</button>

      <p><b>Current Event:</b> {eventName}</p>
      <p><b>Organizer:</b> {organizer}</p>
    </div>
  );
}
