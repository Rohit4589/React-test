import React from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import VisitorPage from './pages/VisitorPage';
import EventPage from './pages/EventPage';
import { EventProvider } from './context/EventContext';

export default function App() {
  return (
    <HashRouter>
      <EventProvider>
        <nav>
          <Link to="/">Visitor Page</Link> | <Link to="/event">Event Manager</Link>
        </nav>

        <Routes>
          <Route path="/" element={<VisitorPage />} />
          <Route path="/event" element={<EventPage />} />
        </Routes>
      </EventProvider>
    </HashRouter>
  );
}
