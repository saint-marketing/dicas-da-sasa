# Configuração no Railway

O Pixel já está instalado com o ID `1397307985649594`.

## 1. Criar o serviço

No Railway, crie um serviço conectado ao repositório privado do GitHub que
contém este projeto.

## 2. Cadastrar as variáveis

Abra o serviço e acesse a aba `Variables`. Clique em `New Variable` ou use o
`RAW Editor` para cadastrar:

```env
NEXT_PUBLIC_META_PIXEL_ID=1397307985649594
META_PIXEL_ID=1397307985649594
META_CONVERSIONS_API_TOKEN=cole_aqui_o_token_da_api_de_conversoes
```

Use no último campo o token fornecido para a API da Meta. Não coloque o token
diretamente no código nem em um arquivo enviado ao GitHub.

## 3. Fazer o deploy

O Railway deve detectar automaticamente o projeto Next.js. Caso seja necessário
preencher os comandos manualmente, use:

- Build Command: `pnpm build`
- Start Command: `pnpm start`

Após cadastrar ou alterar as variáveis, faça um novo deploy.

## Eventos configurados

- `PageView`: enviado pelo Meta Pixel quando a página é aberta.
- `Lead`: enviado ao clicar em qualquer botão “Quero entrar no Grupo VIP”,
  tanto pelo Meta Pixel quanto pela API de Conversões.

Os dois envios de `Lead` usam o mesmo `event_id` para deduplicação. O
redirecionamento leva para:

`https://sndflw.com/i/YGZYv0r4POOGxy0I0pR1`
