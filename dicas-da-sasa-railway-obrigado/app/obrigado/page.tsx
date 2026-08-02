import type { Metadata } from 'next'
import { ThankYouRedirect } from '@/components/thank-you-redirect'

export const metadata: Metadata = {
  title: 'Tudo certo! — Dicas da Sasa',
  description: 'Você será direcionado para o Grupo VIP da Dicas da Sasa.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function ThankYouPage() {
  return <ThankYouRedirect />
}
