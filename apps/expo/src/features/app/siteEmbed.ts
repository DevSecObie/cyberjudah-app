// The CyberJudah site (search.cyberjudah.io) serves this app's Bible reader on its own address,
// for its /bible pages. The site marks those pages with <meta name="cyberjudah-site">. There the
// app shows only the reader: the workspace's sidebar and side panel stay hidden, and the reader's
// Back leads to the site page the reader was opened from (usually the search results).
const RETURN_KEY = 'cyberjudah-site-return'

const detect = () => {
  if (typeof document === 'undefined') return false
  return document.querySelector('meta[name="cyberjudah-site"]') !== null
}

export const isSiteEmbed: boolean = detect()

// Where Back leads: the site page that opened the reader, kept for this tab's visit.
const rememberReturn = () => {
  if (!isSiteEmbed) return
  try {
    const from = document.referrer ? new URL(document.referrer) : null
    if (from && from.origin === window.location.origin && !from.pathname.startsWith('/bible')) {
      window.sessionStorage.setItem(RETURN_KEY, from.pathname + from.search)
    }
  } catch {
    // An unreadable referrer leaves the last remembered page.
  }
}
rememberReturn()

export const siteReturnPath = (): string => {
  try {
    return window.sessionStorage.getItem(RETURN_KEY) || '/'
  } catch {
    return '/'
  }
}

export const siteReturnLabel = (): string => (siteReturnPath().includes('q=') ? 'Results' : 'Search')

export const goBackToSite = () => {
  window.location.assign(siteReturnPath())
}
