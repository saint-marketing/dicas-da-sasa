import { BadgePercent } from 'lucide-react'
import { CtaButton } from '@/components/cta-button'

export function FinalCta() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-5 py-16 text-center sm:py-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-sm font-semibold">
          <BadgePercent className="size-4" aria-hidden="true" />
          Vagas abertas
        </span>

        <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
          Pronto para parar de pagar caro?
        </h2>
        <p className="mt-3 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
          Entre agora no Grupo VIP da Dicas da Sasa e receba as melhores
          promoções do dia. É grátis e você sai quando quiser.
        </p>

        <div className="mt-8 w-full max-w-sm">
          <CtaButton variant="accent" />
        </div>

        <p className="mt-10 text-sm text-primary-foreground/70">
          © {new Date().getFullYear()} Dicas da Sasa. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  )
}
