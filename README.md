# IGO — Instituto Guskuma de Odontologia

## Rodar localmente
```bash
npm install
npm run dev        # http://localhost:3000
```

## Publicar no GitHub Pages
1. No GitHub, em **Settings > Pages > Build and deployment > Source**, escolha **GitHub Actions** (uma vez só).
2. Cada push na branch principal publica o site (`.github/workflows/pages.yml`). O endereço é detectado sozinho, inclusive com domínio próprio.
3. Sem variáveis, o site sai como demonstração, com `noindex`. Para a publicação oficial, use as mesmas variáveis da lista abaixo em **Settings > Secrets and variables > Actions > Variables**.

`npm run build:pages` gera o site em `out/`. O Pages não envia cabeçalhos de segurança nem `X-Robots-Tag`; o `noindex` fica na meta tag. `public/img/` é gerada no build e não vai para o repositório.

## Publicar na Vercel
1. Importe o repositório e defina **Root Directory** como a pasta deste projeto.
2. Demonstração: publique sem variáveis de ambiente. O site fica com `noindex`.
3. Publicação oficial, depois de resolver `PENDENCIAS.md`, em **Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL=https://dominio-final.com.br`
   - `NEXT_PUBLIC_INDEXABLE=true`
   - `NEXT_PUBLIC_GA_ID=G-...` (opcional; ativa o aviso de cookies)
4. Faça um novo deploy. As variáveis são lidas no build.
