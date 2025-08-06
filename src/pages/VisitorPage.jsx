import React, { useContext, useEffect, useRef, useState } from 'react';
import { EventContext } from '../context/EventContext';

export default function VisitorPage() {
  const inputRef = useRef(null);
  const counterRef = useRef(0);
  const [name, setName] = useState('');
  const [visitors, setVisitors] = useState([]);
  const [welcomeMsg, setWelcomeMsg] = useState('');
  const { eventName, organizer } = useContext(EventContext);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    if (name) {
      setWelcomeMsg(`Welcome, ${name}!`);
    }
  }, [visitors]);

  const handleCheckIn = () => {
    if (name.trim() !== '') {
      setVisitors(prev => [...prev, name]);
      counterRef.current++;
      setName('');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Visitor Check-In</h2>
      <input
        ref={inputRef}
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <button onClick={handleCheckIn}>Check In</button>
      <h3>{welcomeMsg}</h3>
      <p>Total Visitors: {counterRef.current}</p>

      <h4>Visitor List:</h4>
      <ul>
        {visitors.map((v, i) => (
          <li key={i}>{v}</li>
        ))}
      </ul>

      <p><b>Event:</b> {eventName}</p>
      <p><b>Organizer:</b> {organizer}</p>
    </div>
  );
}
