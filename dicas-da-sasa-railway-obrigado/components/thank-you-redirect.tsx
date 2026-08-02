'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { VIP_GROUP_URL } from '@/lib/lead-tracking'

const REDIRECT_DELAY_MS = 3000

export function ThankYouRedirect() {
  const [seconds, setSeconds] = useState(3)

  useEffect(() => {
    const countdown = window.setInterval(() => {
      setSeconds((current) => Math.max(1, current - 1))
    }, 1000)

    const redirect = window.setTimeout(() => {
      window.location.replace(VIP_GROUP_URL)
    }, REDIRECT_DELAY_MS)

    return () => {
      window.clearInterval(countdown)
      window.clearTimeout(redirect)
    }
  }, [])

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5 py-12 text-foreground">
      <section className="w-full max-w-lg rounded-3xl bg-card px-6 py-10 text-center shadow-2xl ring-1 ring-border sm:px-10 sm:py-12">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
          <Check className="size-10" strokeWidth={3} aria-hidden="true" />
        </div>

        <span className="mt-6 inline-flex rounded-full bg-accent/15 px-4 py-1.5 text-sm font-bold text-accent">
          Tudo certo!
        </span>

        <h1 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
          Seu acesso ao Grupo VIP está quase liberado
        </h1>

        <p className="mx-auto mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Você será direcionado automaticamente para o grupo em {seconds}{' '}
          {seconds === 1 ? 'segundo' : 'segundos'}.
        </p>

        <div className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-primary">
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          Preparando seu acesso...
        </div>

        <a
          href={VIP_GROUP_URL}
          className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-bold text-primary-foreground shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
        >
          Entrar no Grupo VIP agora
          <ArrowRight
            className="size-5 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </section>
    </main>
  )
}
