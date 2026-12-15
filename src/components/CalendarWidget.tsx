import './CalendarWidget.css'

export function CalendarWidget() {
  const today = new Date()
  const month = new Intl.DateTimeFormat(undefined, { month: 'long' }).format(today)
  const day = new Intl.DateTimeFormat(undefined, { day: 'numeric' }).format(today)
  const weekday = new Intl.DateTimeFormat(undefined, { weekday: 'long' }).format(today)
  const dateTime = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('-')

  return (
    <aside className="calendar-widget" aria-label="Calendar">
      <span className="calendar-widget__month">{month}</span>
      <time className="calendar-widget__date" dateTime={dateTime}>
        <span className="calendar-widget__day">{day}</span>
        <span className="calendar-widget__weekday">{weekday}</span>
      </time>
    </aside>
  )
}
