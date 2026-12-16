export function getISTDateParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date)
  return {
    year: Number(parts.find(part => part.type === "year")?.value),
    month: Number(parts.find(part => part.type === "month")?.value),
    day: Number(parts.find(part => part.type === "day")?.value),
  }
}

export function getEventStatus(eventDate, today = getISTDateParts()) {
  const [year, month, day] = eventDate.split("-").map(Number)
  const eventValue = year * 10000 + month * 100 + day
  const todayValue = today.year * 10000 + today.month * 100 + today.day
  if (eventValue < todayValue) return "past"
  if (eventValue === todayValue) return "current"
  return "upcoming"
}
