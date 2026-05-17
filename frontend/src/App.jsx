import { useState } from 'react';
import Calendar from './components/Calendar';
import EventModal from './components/EventModal';
import EventDetailPanel from './components/EventDetailPanel';
import { useEvents } from './hooks/useEvents';

export default function App() {
  const { events, loading, error, createEvent, updateEvent, deleteEvent } = useEvents();
  const [modal, setModal] = useState(null);      // null | { event? }
  const [detail, setDetail] = useState(null);    // null | event object

  const openNew = (date = '') => setModal({ event: { date } });
  const openEdit = (event) => setModal({ event });
  const closeModal = () => setModal(null);

  const handleSave = async (formData) => {
    if (modal.event?.id) {
      await updateEvent(modal.event.id, formData);
    } else {
      await createEvent(formData);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-icon">◈</span>
            <span className="brand-name">Events</span>
          </div>
          <button className="btn-primary" onClick={() => openNew()}>
            + New Event
          </button>
        </div>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-banner">
            ⚠ Could not connect to API — make sure the backend is running on port 8000.
          </div>
        )}
        {loading ? (
          <div className="loading">
            <div className="spinner" />
            <span>Loading events…</span>
          </div>
        ) : (
          <Calendar
            events={events}
            onEventClick={(ev) => setDetail(ev)}
            onDayClick={(date) => openNew(date)}
          />
        )}
      </main>

      {modal && (
        <EventModal
          event={modal.event}
          onSave={handleSave}
          onClose={closeModal}
        />
      )}

      {detail && (
        <EventDetailPanel
          event={detail}
          onEdit={openEdit}
          onDelete={deleteEvent}
          onClose={() => setDetail(null)}
        />
      )}
    </div>
  );
}
