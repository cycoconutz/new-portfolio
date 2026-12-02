// Render's free tier sleeps after 15 idle minutes and IronLog takes a while to
// start, so begin waking it as soon as someone opens the catalog.
const WAKE_URLS = ['https://ironlog-llgm.onrender.com/actuator/health']

export function wakeDemos() {
  for (const url of WAKE_URLS) {
    // Fire and forget: no-cors, because only the request itself matters.
    fetch(url, { mode: 'no-cors', cache: 'no-store' }).catch(() => {})
  }
}
