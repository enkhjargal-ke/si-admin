function pad(number) {
   if (number < 10) {
      return '0' + number
   }
   return number
}

export function formatDateToCustomISO(date, timeZoneAbbreviation) {
   const offset = date.getTimezoneOffset()
   const offsetHours = Math.abs(Math.floor(offset / 60))
   const offsetMinutes = Math.abs(offset % 60)
   const offsetSign = offset < 0 ? '+' : '-'

   const isoString =
      date.getFullYear() +
      '-' +
      pad(date.getMonth() + 1) +
      '-' +
      pad(date.getDate()) +
      'T' +
      pad(date.getHours()) +
      ':' +
      pad(date.getMinutes()) +
      ':' +
      pad(date.getSeconds()) +
      offsetSign +
      pad(offsetHours) +
      ':' +
      pad(offsetMinutes) +
      ' ' +
      timeZoneAbbreviation

   return isoString
}
