# PSSST — e-commerce website

Premium e-commerce brand. Elke pagina moet voelen als een high-end merk: rustig, zelfverzekerd, met animaties die kwaliteit uitstralen, niet aandacht trekken.

## Skills (alleen officieel van Anthropic)
- **frontend-design** (plugin `frontend-design@claude-plugins-official`, project-scope) — gebruik ALTIJD bij het bouwen of herontwerpen van UI. Eerst een duidelijke esthetische richting kiezen, geen template-look.
- **webapp-testing** (`.claude/skills/webapp-testing`, uit `anthropics/skills`) — gebruik om pagina's in een echte browser te testen: screenshots, animaties en interacties controleren voordat iets "klaar" heet.
- Geen third-party skills of plugins toevoegen zonder expliciete toestemming.

## Design-standaard
- Typografie: Fraunces Bold Italic (koppen) en Montserrat (tekst en labels), zoals in de brand guide.
- Royale witruimte, strak grid, weinig kleuren (1 basis, 1 accent). Productfotografie is de held.
- Details tellen: hover-states, focus-states, lege states, laad-states, mobiel eerst.

## Animatie-standaard
- Alleen `transform` en `opacity` animeren (GPU), nooit layout-eigenschappen.
- Easing: zachte custom curves (bijv. `cubic-bezier(0.22, 1, 0.36, 1)`), geen `linear` of standaard `ease`.
- Duur: micro-interacties 150–250 ms, sectie-reveals 600–900 ms, gestaffeld 60–100 ms per element.
- Scroll-reveals subtiel (kleine translate + fade), pagina-overgangen vloeiend, geen gimmicks.
- Respecteer altijd `prefers-reduced-motion`.
- Doel: 60 fps op mobiel, Lighthouse performance ≥ 90.

## E-commerce basis
- Snelle productpagina's, duidelijke prijs en CTA, zichtbare winkelwagen, korte checkout.
- Toegankelijk (WCAG AA contrast, toetsenbord-navigatie, alt-teksten).

## Brand guide (bron van waarheid)
- Lees `brand/BRAND.md` vóór elk design- of copywerk. Tokens: `brand/tokens.json` en `brand/tokens.css`. Beelden: `brand/assets/` (collectie, packshots, campagne, doos). Voorbeelden per onderdeel: `brand/components/<naam>/` (README + preview.html; beeldpaden daarin verwijzen naar de online versie).
- Online versie (design system): https://claude.ai/artifact/QbHViUTrVUEwHFTWZ2fJPF
- De brand guide gaat vóór de algemene design- en animatieregels hierboven als ze botsen.

## De website
- Vite + Three.js + GSAP + Lenis. Starten: `npm run dev` (poort 5183). Bouwen: `npm run build` → `dist/` (statisch, werkt op elke host).
- `src/products.js`: smaken, momenten, kleuren en prijzen (`price: null` verbergt prijzen). `src/scene.js`: de 3D-cans. `src/main.js`: scroll-story en animaties. `src/bag.js`: winkelwagen (nog zonder checkout).
