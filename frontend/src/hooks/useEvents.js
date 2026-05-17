import { useState, useEffect, useCallback } from 'react';
import { api } from '../api/events';

export function useEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.list();
      setEvents(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const createEvent = async (data) => {
    const ev = await api.create(data);
    setEvents(prev => [...prev, ev].sort((a, b) => a.date.localeCompare(b.date)));
    return ev;
  };

  const updateEvent = async (id, data) => {
    const ev = await api.update(id, data);
    setEvents(prev => prev.map(e => e.id === id ? ev : e).sort((a, b) => a.date.localeCompare(b.date)));
    return ev;
  };

  const deleteEvent = async (id) => {
    await api.delete(id);
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  return { events, loading, error, createEvent, updateEvent, deleteEvent, reload: load };
}
