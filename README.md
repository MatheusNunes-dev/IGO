# IGO — Instituto Guskuma de Odontologia

## Rodar localmente
```bash
npm install
npm run dev        # http://localhost:3000
```

## Publicar na Vercel
1. Importe o repositório e defina **Root Directory** como a pasta deste projeto.
2. Demonstração: publique sem variáveis de ambiente. O site fica com `noindex`.
3. Publicação oficial, depois de resolver `PENDENCIAS.md`, em **Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL=https://dominio-final.com.br`
   - `NEXT_PUBLIC_INDEXABLE=true`
   - `NEXT_PUBLIC_GA_ID=G-...` (opcional; ativa o aviso de cookies)
4. Faça um novo deploy. As variáveis são lidas no build.
