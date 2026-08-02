export const VIP_GROUP_URL = 'https://sndflw.com/i/YGZYv0r4POOGxy0I0pR1'

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
}

/** Gera um event_id único para deduplicação Pixel + CAPI. */
function generateEventId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `lead-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

/** Lê um cookie pelo nome (client-side). */
function getCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined
  const match = document.cookie.match(
    new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1') + '=([^;]*)'),
  )
  return match ? decodeURIComponent(match[1]) : undefined
}

/**
 * Dispara o evento de Lead no navegador (Pixel) e no servidor (CAPI)
 * usando o MESMO event_id para deduplicação. Qualquer falha de
 * rastreamento é silenciosa e NUNCA impede o retorno da função.
 */
export async function trackLead(): Promise<void> {
  const eventId = generateEventId()
  const eventSourceUrl = typeof window !== 'undefined' ? window.location.href : undefined
  const fbp = getCookie('_fbp')
  const fbc = getCookie('_fbc')

  // 1) Pixel no navegador (uma única vez por clique)
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {}, { eventID: eventId })
    }
  } catch {
    // ignora falhas do Pixel (ex.: AdBlock)
  }

  // 2) Conversions API server-side com o mesmo event_id
  try {
    await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventId, eventSourceUrl, fbp, fbc }),
      keepalive: true,
    })
  } catch {
    // ignora falhas de rede/credenciais
  }
}
