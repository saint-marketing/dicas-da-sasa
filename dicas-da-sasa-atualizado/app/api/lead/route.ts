import { NextResponse } from 'next/server'

const PIXEL_ID = process.env.META_PIXEL_ID ?? '1397307985649594'
const ACCESS_TOKEN = process.env.META_CONVERSIONS_API_TOKEN
const GRAPH_VERSION = 'v26.0'

export async function POST(request: Request) {
  // O rastreamento nunca deve bloquear o usuário: mesmo sem
  // credenciais respondemos 200 para o cliente seguir com o redirect.
  if (!PIXEL_ID || !ACCESS_TOKEN) {
    return NextResponse.json({ ok: false, skipped: 'missing_credentials' })
  }

  try {
    const body = await request.json().catch(() => ({}))
    const { eventId, eventSourceUrl, fbp, fbc } = body as {
      eventId?: string
      eventSourceUrl?: string
      fbp?: string
      fbc?: string
    }

    const headers = request.headers
    const clientIp =
      headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      headers.get('x-real-ip') ??
      undefined
    const userAgent = headers.get('user-agent') ?? undefined

    const userData: Record<string, unknown> = {}
    if (fbp) userData.fbp = fbp
    if (fbc) userData.fbc = fbc
    if (clientIp) userData.client_ip_address = clientIp
    if (userAgent) userData.client_user_agent = userAgent

    const payload = {
      data: [
        {
          event_name: 'Lead',
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId,
          event_source_url: eventSourceUrl,
          action_source: 'website',
          user_data: userData,
        },
      ],
    }

    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
    )

    if (!res.ok) {
      const detail = await res.text().catch(() => '')
      console.error('CAPI Lead falhou:', res.status, detail)
      return NextResponse.json({ ok: false }, { status: 200 })
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Erro na API /api/lead:', (error as Error).message)
    // Falha silenciosa — o cliente segue com o redirect normalmente.
    return NextResponse.json({ ok: false }, { status: 200 })
  }
}
