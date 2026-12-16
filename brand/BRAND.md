Pssst. maakt **Vitamin Mist**: een fijne nevel in een slank aluminium flesje van 50 ml met een chromen dop, in vijf smaken. Elke smaak hoort bij een moment van de dag. Het merk fluistert in plaats van te schreeuwen: zelfverzekerd, ondeugend, verzorgd. De belofte is één vraag: *What's your moment?*

## Het systeem

Eén product, vijf smaken, vijf momenten. De **smaak** staat op de can en bepaalt de kleur. Het **moment** is het verhaal eromheen in campagnes en op de website.

| Smaak | Moment | Kleur | Inkt | Wereld | Campagneregel |
|---|---|---|---|---|---|
| ARCTIC MINT | Wake Up | `mint` | `mint-ink` | badkamer, eerste licht, koel water | *Not a morning person?* |
| YUZU LIME | Lock In | `yuzu` | `yuzu-ink` | studio, bureau, focus | *Less scrolling. More doing.* |
| BLOOD ORANGE | Daily | `orange` | `orange-ink` | de stad, zon, onderweg | *Good habits. Bad intentions.* |
| WHITE PEACH | After Hours | `peach` | `peach-ink` | avond, club, discolicht | *The night is young.* |
| BLACK CHERRY | Good Night | `cherry` | `cherry-ink` | slaapkamer, lamplicht, satijn | *Do not disturb.* |

- Houd deze volgorde altijd aan (ochtend → nacht): in navigatie, filters, rijen producten en de cadeaudoos.
- De collectiefoto (`assets/Collection/collection.webp`) is leidend voor verpakking, smaaknamen en kleur. De roze smaak heet **White Peach**. Het campagnebeeld After Hours en de cadeaudoos tonen nog "Pink Grapefruit" en een momentnaam op de can: neem dat niet over in nieuw werk.
- Op de can staat: woordmerk, **VITAMIN MIST**, de smaak, **50 ml**. Zie `CanLabel`.

## Stem en copy

- **Taal:** campagnes, productnaam, smaken en momenten in het Engels. Lopende websitetekst mag per markt vertaald worden; namen en koppen blijven Engels.
- **Koppen zijn kort, in twee tellen, met een punt.** Twee zinnetjes die elkaar spiegelen of tegenspreken: *Less scrolling. More doing.* Een vraag mag ook: *Not a morning person?* Zie `Headline`.
- **Knipoog, geen grap.** Een dubbele bodem en een glimlach (*Good habits. Bad intentions.*), nooit plat, nooit een woordgrap die uitleg nodig heeft.
- **Fluisteren.** Geen uitroeptekens, geen geschreeuw in hoofdletters, geen "BUY NOW". De naam is het geluid van een geheim en van de nevel zelf; zo klinkt alles.
- **Je, niet u.** Praat tegen één persoon. Het merk schept niet over zichzelf op.
- **Hoofdletters:** koppen in zinsvorm. Productnaam, smaken, momenten in labels, knoppen en eyebrows in HOOFDLETTERS (`VITAMIN MIST`, `YUZU LIME`, `WHAT'S YOUR MOMENT?`). Inhoud altijd als "50 ml" met kleine letters.
- **Geen emoji**, geen hashtags in sitecopy.
- **Geen verzonnen claims.** "Vitamin Mist" is de productnaam. Schrijf niets over werking, ingrediënten, vitamines of gezondheid dat niet door het merk is aangeleverd en juridisch is getoetst.

## Naam en woordmerk

- Schrijf altijd **Pssst.**: hoofdletter P, drie s'en, met punt. Ook midden in een zin. Nooit PSSST, Psst of Pssst zonder punt.
- Het woordmerk is een zeer zware, cursieve serif met dicht op elkaar staande letters en een ronde punt. Op `mint`, `yuzu` en `peach` is de punt licht (`cream`); op `orange` en `cherry` heeft de punt de kleur van het woordmerk.
- Op de can loopt het woordmerk verticaal, van onder naar boven. Op de doos en de website horizontaal.
- **Er is nog geen logobestand.** Zet tot die tijd de naam in de stijl `wordmark` (zie `Wordmark`) en vervang die door het officiële SVG zodra het er is. Teken het logo nooit na.
- Vrije ruimte rondom: minimaal de hoogte van de P.

## Kleur

Twee lagen: de **merkbasis** en de **smaakkleuren**. Zie `FlavorPalette`.

**Merkbasis.** `cream` (het linnen van de doos), `sand` (de zonbeschenen muur achter de collectie), `bordeaux` (fluweel, lint, logo), `ink` (warm bijna-zwart) en `chrome` (de dop).

- Pagina's staan op `surface` met `text`. De nachtversie (thema `night`) is een warm bijna-zwart, nooit #000.
- `accent` (bordeaux) is de enige actiekleur in de basis: primaire knop, prijs, links. Zet er `on-accent` op.
- `sand` ligt achter packshots en productkaarten, zodat ze aansluiten op de collectiefoto.
- `chrome` is materiaal, geen tekstkleur.

**Smaakkleuren.** Elke smaak heeft één kleur en één vaste inkt (`mint` + `mint-ink`). Gebruik ze altijd als paar.

- Een smaakkleur vult een heel vlak: een sectie, een banner, de achtergrond van een productpagina. Geen kleine accentjes.
- Eén smaak per scherm of sectie. Alle vijf samen alleen in de collectie, de smaakkiezer en de doos.
- Elk paar haalt minimaal 4.5:1 contrast; `text` en `text-muted` halen dat op `surface` en `surface-raised` in beide thema's.

## Typografie

- **Display: Fraunces, Bold Italic, optische grootte 144**, strak gezet (−0.035em), regelafstand rond 0.92. Stijlen `display-xl` t/m `display-s`. Dit is de stem van de campagnes: één kop per sectie, gebroken bij de punt.
- **Sans: Montserrat.** Alles wat informeert: `product-label` en `flavor-label` (600, hoofdletters, zoals op de can), `moment-label` (800), `eyebrow` (wijd gespatieerd, zoals op de doos), `body-l`, `body`, `small`, `button`.
- Beide komen van Google Fonts: laad Fraunces als variabel font met cursief en de as `opsz`, en Montserrat 400–800.
- Nooit: display voor lopende tekst, sans voor koppen, rechte (niet-cursieve) display, een derde lettertype.

## Fotografie

Twee soorten beeld.

**Collectie en packshots** (`assets/Collection`, `assets/Packshots`, zie `Collection` en `ProductCard`).
- De can staat rechtop, scherp, recht van voren, op geborsteld staal dat de kleur weerspiegelt.
- Achtergrond: een warme zandkleurige muur (`sand`) met schuine strepen zonlicht en schaduw.
- Bij elke smaak ligt zijn eigen fruit of blad vooraan: munt met een ijsblokje, een partje yuzu, bloedsinaasappel, witte perzik, twee kersen. Vers, met druppels.
- De dop weerspiegelt de omgeving. Houd die reflectie; haal hem niet weg in retouche.

**Campagne** (`assets/Campaign`, zie `Diptych`).
- Een tweeluik in 3:2: links een mens midden in het moment, rechts de can in dezelfde wereld.
- Mensen poseren niet en kijken niet in de camera. Huid met textuur, echte emotie.
- De kop staat linksonder op de foto in `cream`.
- De hele scène kleurt mee met de smaak: blauwe tegels, groene studio, rode stadszon, roze club, paarse slaapkamer. Hard, gericht licht met schaduwstrepen.

Niet: de can los op wit als hoofdbeeld, stockfoto's, een model dat het product naar de camera houdt, één filter over alle momenten.

## Verpakking

- **De can:** geborsteld aluminium in de smaakkleur, met een brede, eivormige chromen dop die breder is dan de can.
- **De cadeaudoos** (`assets/Packaging/giftbox.jpg`): crème linnen, het woordmerk in reliëf in `bordeaux`, de eyebrow *WHAT'S YOUR MOMENT?*, bordeaux fluweel met vijf vakken in collectievolgorde en een satijnen lint. De doos is de bron van de merkbasis: crème grond, bordeaux accent, veel lucht.

## Ruimte, vorm en layout

- **Lucht is luxe.** Sectie-padding `space-32` (desktop) en `space-24` (mobiel); paginamarge `space-12`; gutter `space-6`.
- **Recht of pil.** Foto's, secties en vlakken zijn recht (`radius-none`). Knoppen en chips zijn pillen (`radius-pill`). Velden en tags `radius-sm`. Niets daartussen.
- **Lijnen, geen schaduwen.** Scheid met een `hairline` van 1px. Diepte komt uit de fotografie.
- **Hoog en smal.** Het product is slank; geef het staande kaders en laat de hele can zien, met dop.
- Een sectie is één beeld, één kop, één actie.

## Beweging

Beweging voelt als een nevel: zacht, traag, zeker.

- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` voor binnenkomen; `cubic-bezier(0.65, 0, 0.35, 1)` voor wisselen tussen toestanden.
- Duur: hover en druk 150–250 ms; reveals 700–900 ms; gestaffeld met 80 ms per element.
- Reveals: 24px omhoog met een fade. Koppen komen regel voor regel, alsof ze worden uitgesproken.
- Smaakwissel: de achtergrond loopt in 600 ms over naar de volgende smaakkleur; de can blijft staan, de wereld verandert.
- Productfoto's schalen bij hover in 900 ms naar 103%.
- Alleen `transform` en `opacity` animeren. Bij `prefers-reduced-motion` alleen fades van 150 ms.
- Niet: stuiteren, ronddraaiende producten, parallax op tekst, autoplay met geluid.

## Iconografie

Er is geen eigen iconenset. Gebruik waar het echt nodig is een dunne lijnset (1.5px, ronde uiteinden, 24px) in `text` of in de inkt van de smaak. Woorden gaan voor iconen (BAG, MENU). Geen emoji.

## Toestanden

- Focus: 2px solid `focus` met 2px afstand, op alles wat je kunt bedienen.
- Hover: 1px omhoog of iets donkerder (`bordeaux-deep`). Nooit een wissel naar de kleur van een andere smaak.
- Uitverkocht: foto op 40% dekking, label SOLD OUT in `flavor-label`, de knop wordt NOTIFY ME (secondary).
