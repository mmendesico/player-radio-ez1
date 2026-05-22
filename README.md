# EZ1 FM Player

Player web da **EZ1 FM**, feito em React + Vite para transmissão de rádio online com capa, metadata da música atual, próxima música, controles de áudio, volume, banner publicitário e notificações sociais.

Este projeto está sendo disponibilizado publicamente para quem quiser estudar, adaptar, melhorar ou utilizar até mesmo na sua própria rádio.

Faça bom uso. Só peço que não remova os créditos do código:

**EZ1 FM ~~ By Mateus Mendes**

## Preview

### Desktop

<p align="center">
  <img src="./docs/ez1-player-desktop.png" alt="Preview desktop do EZ1 FM Player" width="900" />
</p>

### Mobile

<p align="center">
  <img src="./docs/ez1-player-mobile.png" alt="Preview mobile do EZ1 FM Player" width="397" />
</p>

## Recursos

- Player de rádio online responsivo
- Reprodução de stream ao vivo
- Busca automática de metadata da música atual
- Exibição da próxima música
- Capa da música como fundo dinâmico
- Controle de play/pause e volume
- Reconexão automática do stream
- Retry automático da API de metadata
- Fallback visual caso a metadata falhe
- Pronto para deploy

## Stack

- React 18
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React

## Streaming e metadata

Por padrão, o player usa os endpoints da EZ1 FM:

```bash
VITE_RADIO_STREAM_URL=https://azura.ez1fm.com/listen/pop/radio.mp3
VITE_RADIO_NOW_PLAYING_URL=https://azura.ez1fm.com/api/nowplaying/pop
```

Para usar em outra rádio, copie o arquivo `.env.example` para `.env` e troque as URLs pelo stream e pela API de metadata da sua rádio.

## Rodando localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

O build final fica na pasta `dist/`.

## Deploy

### Vercel / Netlify

- Build command: `npm run build`
- Publish directory: `dist`

### VPS / Hospedagem estática

1. Execute `npm run build`.
2. Envie o conteúdo da pasta `dist/` para o diretório público da hospedagem.
3. Se usar como SPA, configure fallback para `index.html`.

## Créditos

Código liberado por:

**EZ1 FM ~~ By Mateus Mendes**

Use, adapte, compartilhe e faça bom uso.
