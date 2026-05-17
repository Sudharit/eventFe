import { format } from 'date-fns';

export default function EventDetailPanel({ event, onEdit, onDelete, onClose }) {
  if (!event) return null;

  const handleDelete = () => {
    if (window.confirm(`Delete "${event.title}"?`)) {
      onDelete(event.id);
      onClose();
    }
  };

  return (
    <div className="detail-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="detail-panel">
        <div className="detail-header">
          <div className="detail-date">
            {format(new Date(event.date + 'T00:00:00'), 'EEEE, MMMM d, yyyy')}
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="detail-body">
          <h2 className="detail-title">{event.title}</h2>
          {event.description && (
            <p className="detail-desc">{event.description}</p>
          )}
          {!event.description && (
            <p className="detail-desc empty">No description provided.</p>
          )}
        </div>
        <div className="detail-footer">
          <button className="btn-danger" onClick={handleDelete}>Delete</button>
          <button className="btn-primary" onClick={() => { onEdit(event); onClose(); }}>Edit</button>
        </div>
      </div>
    </div>
  );
}
