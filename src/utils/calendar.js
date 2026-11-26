/**
 * Calendar utilities to generate .ics file and Google Calendar link
 * for December 2, 2026 all-day event in Africa/Cairo timezone.
 */

export function generateIcsFile({ title, description, location, dateIso }) {
  // dateIso is format YYYY-MM-DD
  const cleanDate = dateIso.replace(/-/g, '');
  // Next day for all-day event end date in ICS standard
  const nextDay = new Date(dateIso);
  nextDay.setDate(nextDay.getDate() + 1);
  const cleanNextDate = nextDay.toISOString().slice(0, 10).replace(/-/g, '');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Noi Oggi E Domani//Love Letter//AR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@noiouggiedomani.love`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `DTEND;VALUE=DATE:${cleanNextDate}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description.replace(/\n/g, '\\n')}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'appuntamento-speciale.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function generateGoogleCalendarUrl({ title, description, location, dateIso }) {
  const cleanDate = dateIso.replace(/-/g, '');
  const nextDay = new Date(dateIso);
  nextDay.setDate(nextDay.getDate() + 1);
  const cleanNextDate = nextDay.toISOString().slice(0, 10).replace(/-/g, '');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${cleanDate}/${cleanNextDate}`,
    details: description,
    location: location,
    ctz: 'Africa/Cairo',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
