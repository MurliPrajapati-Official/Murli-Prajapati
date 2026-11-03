import { useEffect, useState } from 'react'

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

export function useClock() {
  // Starts as a placeholder so prerendered HTML and the first client render match.
  const [time, setTime] = useState('--:--')
  useEffect(() => {
    setTime(fmt.format(new Date()))
    const id = setInterval(() => setTime(fmt.format(new Date())), 10_000)
    return () => clearInterval(id)
  }, [])
  return time
}
