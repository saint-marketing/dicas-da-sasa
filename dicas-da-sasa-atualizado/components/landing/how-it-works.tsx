import { MousePointerClick, MessagesSquare, Gift } from 'lucide-react'

const steps = [
  {
    icon: MousePointerClick,
    title: 'Clique no botão',
    description: 'Toque em "Quero entrar no Grupo VIP" aqui na página.',
  },
  {
    icon: MessagesSquare,
    title: 'Entre no grupo',
    description: 'Você é levado direto para o nosso grupo exclusivo.',
  },
  {
    icon: Gift,
    title: 'Receba as promoções',
    description: 'Pronto! As melhores ofertas chegam no seu celular.',
  },
]

export function HowItWorks() {
  return (
    <section className="bg-secondary/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Como funciona
          </h2>
          <p className="mt-3 text-pretty text-lg leading-relaxed text-muted-foreground">
            Em 3 passos simples você já começa a economizar.
          </p>
        </div>

        <ol className="mt-10 flex flex-col gap-5 lg:flex-row lg:gap-6">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative flex flex-1 flex-col items-center gap-4 rounded-2xl bg-card p-8 text-center shadow-sm ring-1 ring-border"
            >
              <span className="absolute -top-3 left-6 inline-flex size-8 items-center justify-center rounded-full bg-accent text-sm font-extrabold text-accent-foreground">
                {index + 1}
              </span>
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <step.icon className="size-7" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-foreground">
                {step.title}
              </h3>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
