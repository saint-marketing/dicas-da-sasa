# Configuração do rastreamento na Vercel

O Pixel já está instalado com o ID `1397307985649594`.

Para ativar também a API de Conversões sem expor o token no navegador ou no
GitHub, abra o projeto na Vercel e acesse:

`Settings` → `Environment Variables`

Cadastre estas variáveis para **Production**, **Preview** e **Development**:

- `NEXT_PUBLIC_META_PIXEL_ID`: `1397307985649594`
- `META_PIXEL_ID`: `1397307985649594`
- `META_CONVERSIONS_API_TOKEN`: use o token fornecido para a API da Meta

Depois, faça um novo deploy.

## Eventos configurados

- `PageView`: ao abrir a página, pelo Meta Pixel.
- `Lead`: ao clicar em qualquer botão “Quero entrar no Grupo VIP”, enviado
  pelo Meta Pixel e pela API de Conversões.

Os dois envios de `Lead` usam o mesmo `event_id`, permitindo que a Meta
deduplique o evento. O redirecionamento leva para:

`https://sndflw.com/i/YGZYv0r4POOGxy0I0pR1`
