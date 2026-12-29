# IGO — Instituto Guskuma de Odontologia

@AGENTS.md

Site institucional (proposta de redesign). Next.js 16 App Router, React 19, TypeScript strict, Tailwind 4, lucide-react. Tudo estático, sem backend.

## Comandos
- `npm run dev`: desenvolvimento. Mostra os avisos "Pendente: ...", que não aparecem em produção.
- `npm run build:pages`: versão estática para o GitHub Pages (`GITHUB_PAGES=true`, publicada por `.github/workflows/pages.yml`).
- `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm start`

## Onde fica cada coisa
- `src/config/site.ts`: contato, endereço, horários, redes, WhatsApp. Única fonte desses dados.
- `src/data/`: tratamentos, profissionais, perguntas, fotos.
- `src/components/{layout,sections,ui}`; `src/lib/`: links, metadados, schema.org.
- `src/app/globals.css`: tokens de cor e tipografia, movimento.
- `PENDENCIAS.md`: tudo o que a clínica precisa confirmar. Atualizar ao resolver um item.

## Convenções
- Server Components por padrão. Client só em `MobileMenu`, `NavLink`, `Analytics`.
- Cores pelo índigo do logotipo, só em botões, links e números. Fundos: `paper`, `mist` (cinza neutro), `sand`; `night` apenas em implantes e rodapé. Sem blocos grandes de índigo.
- Cada seção da home tem composição própria; não repetir a da seção vizinha.
- Dourado só nas estrelas e no pilar do diagrama.
- Títulos em Livvic, texto em DM Sans. Evitar vícios de IA: seta em link, "Saiba mais", rótulo acima do título, fileira de colunas iguais, caixa vazia.
- Animação só em CSS (`.rise`, `.settle`), com conteúdo visível sem JS.
- Alvos de toque de 44px ou mais; texto de corpo em 18px; contraste AA.
- Foto de banco: `illustrative: true` (legenda visível). Foto real: `false`. Falta de foto: `PhotoSlot`.

## Restrições
- Não inventar profissionais, CRO, títulos, números, prazos, preços ou depoimentos.
- Publicidade segue o Código de Ética Odontológica, arts. 41 a 46: sem preço, gratuidade, antes e depois ou promessa de resultado.
- Tratamento novo só com confirmação da clínica.
- Sem `aggregateRating` no schema.org.
- `NEXT_PUBLIC_INDEXABLE=true` apenas na publicação oficial.
