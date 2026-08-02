import Image from 'next/image'
import { BadgePercent, Users } from 'lucide-react'
import { CtaButton } from '@/components/cta-button'
import heroImage from '@/public/images/hero-sasa.jpeg'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary/40">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-5 pb-14 pt-10 sm:pt-14 lg:flex-row lg:items-center lg:gap-14 lg:py-20">
        <div className="flex w-full flex-col items-center text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 text-sm font-semibold text-accent">
            <BadgePercent className="size-4" aria-hidden="true" />
            Dicas da Sasa
          </span>

          <h1 className="mt-5 text-balance text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Economize de verdade nas suas compras online
          </h1>

          <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Receba em primeira mão os melhores cupons, ofertas relâmpago e
            descontos das maiores lojas do Brasil direto no seu celular.
          </p>

          <div className="mt-8 w-full max-w-sm">
            <CtaButton />
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-full bg-card px-4 py-2 shadow-sm ring-1 ring-border">
            <Users className="size-5 text-primary" aria-hidden="true" />
            <p className="text-sm font-semibold text-foreground">
              +50 mil pessoas economizando todos os dias
            </p>
          </div>
        </div>

        <div className="relative w-full max-w-sm shrink-0 lg:max-w-md">
          <div className="overflow-hidden rounded-3xl bg-card shadow-2xl ring-1 ring-border">
            <Image
              src={heroImage || '/placeholder.svg'}
              alt="Mulher de blazer rosa segurando um celular com a mensagem Vem economizar aqui, cercada por sacolas de compras"
              className="h-auto w-full object-cover"
              priority
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
