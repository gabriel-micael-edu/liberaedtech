# LiberaEdTech — Site Oficial

Portal institucional minimalista, rápido e acessível da **LiberaEdTech** (`https://liberaedtech.pages.dev`), desenvolvido para apresentar ferramentas educacionais **gratuitas e 100% offline** para profissionais da educação.

## Programas em destaque

- **Escape Room (Oficial) 3.0** — criado no âmbito do **PIBID Matemática • IFRJ Campus Volta Redonda (2025–2027)** em parceria com a LiberaEdTech. Permite transformar aulas em dinâmicas em equipe direto no projetor, sem depender da internet da escola.
  - Microsoft Store: `https://apps.microsoft.com/detail/9NLQD4VZZWQ0` (`Store ID: 9NLQD4VZZWQ0`)
- **SintelAula — Gestão Escolar & Lousa Digital** — sistema de gestão escolar 100% offline e em conformidade com a LGPD para organizar turmas, chamadas, avaliações, notas, boletins em PDF e agenda.
  - Microsoft Store: `https://apps.microsoft.com/detail/9NZ3BKMGJK4L` (`Store ID: 9NZ3BKMGJK4L`)

## Acessibilidade e experiência

- Temas **Claro**, **Escuro** e **Alto contraste (WCAG AAA)**.
- Escala dinâmica de fonte (**85% a 160%**), destaque de cursor e navegação completa por teclado.
- Linguagem simples, acolhedora e direta para professores, coordenadores e estudantes de licenciatura.
- Carregamento sob demanda (`React.lazy`), imagens otimizadas em WebP (`1280×720`) e zero rastreadores ou fontes externas bloqueantes.

## Stack técnica

- **Vite 7** (build estático rápido em `dist/`)
- **React 19**
- **TypeScript 7.1.2** (modo estrito com 15 flags + `import attributes` para JSON)
- **Tailwind CSS v4**
- **`lucide-react`** (apenas importações nomeadas)

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Verificação e build de produção

```bash
npm run typecheck
npm run build
npm run preview
```

## Deploy (Cloudflare Pages)

- **Build command:** `npm run build`
- **Output directory:** `dist`
- Cabeçalhos de segurança (CSP, `X-Frame-Options`, cache imutável para `/assets/*`) configurados em `public/_headers`.
- Documentos legais e arquivos de verificação preservados em `public/`:
  - `google4bcb2f62dfbab350.html`
  - `Politica de Privacidade - Escape Room.pdf`
  - `Politica de Privacidade.pdf`
  - `sintelaula_policy_text.txt`

*(A pasta `Colocar no site/` também permanece sincronizada com o build final para compatibilidade com publicações diretas.)*

## Contato

- **E-mail:** `contato.gabrielmicael@gmail.com`
- **GitHub:** `https://github.com/gabriel-micael-edu`
- **LinkedIn:** `https://www.linkedin.com/in/gabriel-micael`
