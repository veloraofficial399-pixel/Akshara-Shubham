// Title, day, date, time and venue of one function. Empty fields are skipped.
export default function EventText({ event, className = '', children }) {
  return (
    <div className={`ev rv ${className}`}>
      {children}
      <h2>{event.title}</h2>
      {event.day && (
        <p className="ev-date">
          {event.day}
          <br />
          {event.date}
        </p>
      )}
      {event.time && <p className="ev-time">{event.time}</p>}
      {event.venue && <p className="ev-venue">{event.venue}</p>}
    </div>
  )
}
