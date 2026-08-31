# Mystic Tarot — Site da Cartomante

Landing page estática (HTML/CSS/JS puro) para divulgação de serviços de tarot, búzios, numerologia e mapa astral.

## Como rodar localmente

Basta abrir o arquivo `index.html` no navegador, ou servir a pasta com um servidor local, por exemplo:

```bash
npx serve .
```

## O que trocar antes de publicar

- **Nome/marca**: procure por "Mystic Tarot" em `index.html` e troque pelo nome real.
- **Textos**: seção "Sobre" (`#sobre`) tem um texto de exemplo — substitua pela história real.
- **Serviços e preços**: seção "Serviços" (`#servicos`).
- **Depoimentos**: seção "Depoimentos" (`#depoimentos`) — troque pelos depoimentos reais dos clientes.
- **Contato**: WhatsApp já configurado (+55 91 8064-0578). Falta trocar o link do Instagram e o e-mail pelos reais.
- **Foto**: o círculo com o ícone ✦ em "Sobre" é um placeholder — substitua por uma foto real (adicione a imagem em `assets/` e troque o `<div class="image-placeholder">` por uma tag `<img>`).
- **Formulário de contato**: atualmente é apenas uma demonstração (não envia e-mail de verdade). Para funcionar, integre com um serviço como Formspree, EmailJS, ou um backend próprio.

## Estrutura

```
cartomante/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/        (para fotos e imagens reais)
```

## Deploy

Como é um site 100% estático, pode ser hospedado gratuitamente em:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
