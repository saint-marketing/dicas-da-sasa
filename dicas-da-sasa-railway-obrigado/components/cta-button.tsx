'use client'

import { useRef, useState } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { trackLead, VIP_GROUP_URL } from '@/lib/lead-tracking'

type CtaButtonProps = {
  children?: React.ReactNode
  className?: string
  variant?: 'primary' | 'accent'
}

export function CtaButton({
  children = 'Quero entrar no Grupo VIP',
  className,
  variant = 'primary',
}: CtaButtonProps) {
  const [loading, setLoading] = useState(false)
  // Proteção síncrona contra duplo clique.
  const firedRef = useRef(false)

  async function handleClick() {
    if (firedRef.current) return
    firedRef.current = true
    setLoading(true)

    try {
      await trackLead()
    } finally {
      // Redireciona independentemente do resultado do rastreamento.
      window.location.href = VIP_GROUP_URL
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={cn(
        'group inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-80 sm:text-lg',
        variant === 'primary'
          ? 'bg-primary text-primary-foreground hover:bg-primary/90'
          : 'bg-accent text-accent-foreground hover:bg-accent/90',
        className,
      )}
    >
      {loading ? (
        <>
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          Redirecionando...
        </>
      ) : (
        <>
          {children}
          <ArrowRight
            className="size-5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </>
      )}
    </button>
  )
}
