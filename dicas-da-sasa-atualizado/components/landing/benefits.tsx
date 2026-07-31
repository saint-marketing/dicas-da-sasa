import { Ticket, Zap, ShieldCheck, Sparkles } from 'lucide-react'

const benefits = [
  {
    icon: Ticket,
    title: 'Cupons exclusivos',
    description:
      'Códigos de desconto que você não encontra em nenhum outro lugar, só para o Grupo VIP.',
  },
  {
    icon: Zap,
    title: 'Ofertas relâmpago',
    description:
      'Avisamos na hora quando um produto despenca de preço, antes que acabe o estoque.',
  },
  {
    icon: ShieldCheck,
    title: 'Sem spam',
    description:
      'Nada de mensagens chatas. Só promoção de verdade, com respeito ao seu tempo.',
  },
  {
    icon: Sparkles,
    title: 'Curadoria diária',
    description:
      'A Sasa garimpa as melhores ofertas todos os dias para você não perder tempo.',
  },
]

export function Benefits() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Por que entrar no Grupo VIP?
        </h2>
        <p className="mt-3 text-pretty text-lg leading-relaxed text-muted-foreground">
          Tudo pensado para você gastar menos e comprar melhor.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-5">
        {benefits.map((benefit) => (
          <article
            key={benefit.title}
            className="flex w-full flex-col items-start gap-4 rounded-2xl bg-card p-6 shadow-sm ring-1 ring-border transition-shadow hover:shadow-md sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]"
          >
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <benefit.icon className="size-6" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold text-foreground">
              {benefit.title}
            </h3>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {benefit.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
