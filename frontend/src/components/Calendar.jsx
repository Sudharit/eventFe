import { useState } from 'react';
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, format, isSameMonth, isSameDay, isToday, addMonths, subMonths
} from 'date-fns';

export default function Calendar({ events, onEventClick, onDayClick }) {
  const [current, setCurrent] = useState(new Date());

  const monthStart = startOfMonth(current);
  const monthEnd = endOfMonth(current);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  const days = eachDayOfInterval({ start: calStart, end: calEnd });

  const getEventsForDay = (day) =>
    events.filter(e => isSameDay(new Date(e.date + 'T00:00:00'), day));

  return (
    <div className="calendar">
      <div className="cal-nav">
        <button className="nav-btn" onClick={() => setCurrent(subMonths(current, 1))}>‹</button>
        <h2 className="cal-title">{format(current, 'MMMM yyyy')}</h2>
        <button className="nav-btn" onClick={() => setCurrent(addMonths(current, 1))}>›</button>
        <button className="today-btn" onClick={() => setCurrent(new Date())}>Today</button>
      </div>

      <div className="cal-grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
          <div key={d} className="cal-weekday">{d}</div>
        ))}
        {days.map(day => {
          const dayEvents = getEventsForDay(day);
          const inMonth = isSameMonth(day, current);
          const today = isToday(day);
          return (
            <div
              key={day.toISOString()}
              className={`cal-day ${!inMonth ? 'out-of-month' : ''} ${today ? 'today' : ''}`}
              onClick={() => onDayClick(format(day, 'yyyy-MM-dd'))}
            >
              <span className="day-num">{format(day, 'd')}</span>
              <div className="day-events">
                {dayEvents.slice(0, 3).map(ev => (
                  <div
                    key={ev.id}
                    className="event-pill"
                    title={ev.title}
                    onClick={(e) => { e.stopPropagation(); onEventClick(ev); }}
                  >
                    {ev.title}
                  </div>
                ))}
                {dayEvents.length > 3 && (
                  <div className="event-more">+{dayEvents.length - 3} more</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
