// Title, day, date, time and venue of one function. Empty fields are skipped.
export default function EventText({ event, className = '', children }) {
  const { title, day, date, time, venue } = event
  return (
    <div className={`ev rv ${className}`}>
      {children}
      <h2>{title}</h2>
      {day && (
        <p className="ev-date">
          {day}
          <br />
          {date}
        </p>
      )}
      {time && <p className="ev-time">{time}</p>}
      {venue && <p className="ev-venue">{venue.name}</p>}
      {venue?.map && <MapLink venue={venue} />}
    </div>
  )
}

export const MapLink = ({ venue }) => (
  <a className="ev-map" href={venue.map} target="_blank" rel="noopener noreferrer" aria-label={`View map for ${venue.name}`}>
    <svg viewBox="0 0 12 16" aria-hidden="true"><path d="M6 0a6 6 0 0 0-6 6c0 4.4 6 10 6 10s6-5.6 6-10a6 6 0 0 0-6-6zm0 8.3A2.3 2.3 0 1 1 6 3.7a2.3 2.3 0 0 1 0 4.6z" fill="currentColor" /></svg>
    View map
  </a>
)
