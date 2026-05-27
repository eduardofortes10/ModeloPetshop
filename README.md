# PetCare Feliz

Landing page fictícia e responsiva para um pet shop chamado **PetCare Feliz**. O projeto foi criado como modelo para portfólio freelancer, com foco em agendamento pelo WhatsApp, apresentação de serviços, produtos, confiança no atendimento e boa experiência mobile.

## Tecnologias

- React com Vite
- JavaScript
- Tailwind CSS
- Lucide React para ícones
- Componentes organizados por seção

## Como rodar localmente

```bash
npm install
npm run dev
```

Depois, acesse a URL mostrada no terminal, normalmente `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview
```

## Deploy na Vercel

1. Suba o projeto para um repositório no GitHub.
2. Na Vercel, clique em **Add New Project**.
3. Importe o repositório.
4. Mantenha as configurações padrão para Vite:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Clique em **Deploy**.

## Como personalizar

- Telefone do WhatsApp: altere `whatsappLink` em `src/data.js`.
- Endereço, horário, e-mail e telefone exibidos: altere `contactItems` em `src/data.js`.
- Serviços e preços: altere a lista `services` em `src/data.js`.
- Produtos: altere a lista `products` em `src/data.js`.
- Avaliações: altere a lista `testimonials` em `src/data.js`.
- Imagem principal: substitua `public/petcare-hero.png` mantendo o mesmo nome, ou atualize o caminho nos componentes.

## Estrutura

```text
src/
  components/
    Header.jsx
    Hero.jsx
    Services.jsx
    Benefits.jsx
    Products.jsx
    About.jsx
    SpecialOffer.jsx
    Testimonials.jsx
    FAQ.jsx
    Contact.jsx
    Footer.jsx
  App.jsx
  data.js
  index.css
  main.jsx
```

## Aviso

Este é um modelo fictício criado para demonstração em portfólio freelancer. Nome, endereço, preços, depoimentos e contatos são exemplos.
