# Rapport de Mission — Rémi Van Heghe | HIMYT

Site web interactif du rapport de mission Bachelor Growth Marketing, Rocket School 2025–2026.

## Stack
- React 19 + Vite 8
- Tailwind CSS v4
- Barlow Condensed (Google Fonts)

## Dev local
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Structure
```
src/
  components/     # Sidebar, Header, SectionWrapper
  sections/       # Une section = un fichier
  data/           # navigation.js (structure du rapport)
  index.css       # Palette HIMYT, typographie, utilitaires
```

## Palette HIMYT
- Rouge corail : `#E8504A`
- Blanc pur : `#FFFFFF`
- Bleu ciel accent : `#5BC8D4`

## Déploiement Vercel
1. Push sur GitHub
2. Import repo sur vercel.com
3. Framework preset : Vite
4. Deploy → URL publique instantanée
