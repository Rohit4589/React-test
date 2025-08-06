import React, { createContext, useState } from 'react';

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [eventName, setEventName] = useState('');
  const [organizer, setOrganizer] = useState('');

  return (
    <EventContext.Provider value={{ eventName, setEventName, organizer, setOrganizer }}>
      {children}
    </EventContext.Provider>
  );
};
