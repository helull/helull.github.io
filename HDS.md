# HDS 1.1 – Helges Design Standard
Godkjent 6. desember 2026. Gjelder helgelull.no.

## Prinsipper
Intuitiv bruk, få klikk, visuell ro, relevant informasjon, rask oppstart og respons, maksimal nyttig skjermplass. Veiled uten å hindre. Bevar faglig funksjonalitet.

## Ikoner og menyer
Hovedmeny: to horisontale streker som blir X på 450 ms, samme knapp og posisjon. Animer bare når åpne/lukkeikon er på samme sted. Modal: statisk X øverst til høyre, to sentrerte 22 px streker rotert ±45°, 2 px tykkelse, avrundede ender. På lys flate: blått kryss #1d4ed8, lyseblå bakgrunn #eaf1ff, 1,5 px ramme #315b96, hjørneradius 10 px, ingen skygge. På mørk flate: hvitt kryss med tilpasset kontrast. Animerte menyknapper har transparent bakgrunn og ingen ramme i begge tilstander. P/S beholder sine rammer; øvrige funksjonsknapper får ikke ny ramme. Normal klikkflate minst 44 × 44 px. Refresh: SVG viewBox 0 0 24 24, path M20 4v6h-6M20 10a8 8 0 1 0 .1 5, currentColor. Innstillinger: spaker, grønne ved aktiv lærerinnlogging. Blyant for redigering, studentlue med initialer for personlig lærervisning, pluss for nytt innhold, infoikon for forklaring. Kompakte quickmenyer, korte tekster, sjeldne funksjoner under spakene, ingen dupliserte knapper. Refresh inne i timeplanens quickmeny.

Hovedmenyen følger prinsippet felles struktur, lokal fargeidentitet: Overskriftsfeltet i Programoversikt arver den lokale sidens hovedoverskriftsbakgrunn, helt ut til kantene. Overskrift og animert menykryss er hvite på mørk bakgrunn. Menyknappen er transparent og uten ramme, i samme posisjon gjennom animasjonen. Menyinnholdet beholder lys nøytral bakgrunn og menypunktenes egne farger.

Menyknappen forankres direkte i overskriftsfeltet, uten måling av bredde ved oppstart. Klikkflaten er 44 × 44 px, 6 px fra høyre kant og 8 px fra toppen. Regelkortets klikkflate ligger umiddelbart til venstre, med 44 px mellom sentrene og samme høyde. Introduksjonsanimasjonen skal ikke flytte ikonene. Ved åpning beholdes menyknappens skjermposisjon.

## Farger
- Lys funksjonsknapp: #eaf1ff
- Funksjonsblå: #1d4ed8
- Mørk blå: #172b44
- Aktiv lærer, bekreftet og skolemodus: #27845d
- Privatmodus: #315b96
- Skolebakgrunn: #f2f2fa
- Privatbakgrunn: #e4ebf0
- Hvit: #ffffff
Faglige visualiseringer og spill kan ha egne farger.

## Modaler
30 % bakgrunnsdemping, ingen sløring, ingen ekstra demping ved nestede modaler. Standard X. Erstatt JS-dialoger med HDS-modaler. Handlingsorienterte knapper som Registrer prøve, Fjern prøve og Lagre endring. X avbryter uten å utføre handlingen. Ikke vis også Avbryt eller Lukk når X har samme funksjon, med mindre et begrunnet unntak er nødvendig.

## Rotasjon
Ved nødvendig landskap på telefon: «Snu telefonen!» med standard X. Åpne ønsket funksjon automatisk ved rotasjon uten nytt klikk. X avbryter ventende åpning. Gjelder blant annet prøveplan, vurderingstrykk og etablering/redigering av blokkfag.

### Snuprinsippet – unntak for visningsmodaler på telefon
Når en modal på telefon krever landskap og kun viser informasjon (inkludert filtre og navigasjon), uten mulighet for lagring eller redigering av data, kan lukkekrysset utelates for å frigjøre skjermplass. Rotasjon tilbake til portrett lukker da modalen automatisk og returnerer brukeren til forrige visning, uten ekstra melding. Dette gjelder ikke PC eller nettbrett. I timeplanprogrammet brukes unntaket for Vurderingstrykk og lærernes prøveplan; elevenes prøveplan beholder krysset.
Hvis modalen har lagringsmulighet eller redigering, skal rotasjon tilbake til portrett IKKE lukke modalen. Behold innhold, ulagrede endringer og tilgang til handlingsknappene. Tilpass eller forminsk visningen ved behov. Rediger blokkfag i timeplanprogrammet er et eksempel på ønsket oppførsel og skal ikke endres som følge av denne regelen.

## Skjermtilpasning
Portrett: én hovedoppgave, vertikal plass, gode klikkflater, lite scrolling, ingen avhengighet av hover. PC/landskap: full bredde, kompakte kontroller, tekst/kontroller til venstre og visualisering til høyre der det passer. Hover gir tilleggsinformasjon. Ikke bare nedskalert PC-visning.

## Faglig oppslagsikon
Åpen bok (book i hds-icons.js) er felles ikon for regler, formler, tabeller og faglige oppslag. Plasseres umiddelbart til venstre for hovedmenyen når det er plass, med transparent bakgrunn, samme ikonfarge og 44 px klikkflate. Åpner en HDS-modal. Unngå dupliserte knapper.
Ved første besøk i programmet vises en introduksjon etter 1 sekund: kort faglig betegnelse, eksempelvis «Regelkort», «Formelark» eller «Tabeller», uten «Her finner du». Teksten ruller ut mot venstre fra bokikonet (600 ms), står i 3 sekunder og ruller tilbake (600 ms). Den kan dekke overskriften midlertidig uten å flytte elementer eller blokkere betjening. Respekter redusert bevegelse.

### Visuelle regelkort
Regelkort skal kombinere kort, presis tekst med en faglig relevant grafisk forklaring, for eksempel en figur, graf, tallinje, skisse eller visuelt regneeksempel. Illustrasjonen skal forklare faginnholdet, ikke bare dekorere. Bruk samsvarende farger og matematisk notasjon i tekst og figur. Tilpass forklaring og illustrasjon til aktuelt tema og nivå der det er relevant. Prioriter lesbarhet og nyttig skjermplass på telefon.

## Animasjoner
Funksjonelle og rolige. Meny 450 ms, ukeendring diskret puls 450 ms, skole/privat 1200 ms. Introduksjoner normalt bare første gang, kort fremheving av redigeringsmuligheter. Ingen vedvarende blinking eller unødig forsinkelse. Respekter prefers-reduced-motion.

## Språk og brukerpsykologi
Kort, konkret norsk bokmål. Forklar konsekvenser, vis at valg er lagret. Elever skal kunne bruke systemet uten aktiv lærerdeltakelse.
Prøvebekreftelse: «Vil du endre prøveplanen til [fagnavn]?». Bruk ordinært fag, valgt blokkfag eller blokkens fulle navn. Ved kjent lærer, be eleven si ifra med dag og dato, også ved fjerning. Uten valgt blokkfag og med tilgjengelige valg: oppfordre til å sjekke faget, tilby Velg fag (åpner eksisterende velger) eller Registrer likevel. Uten tilgjengelige valg: forklar at registrering likevel er mulig. Ikke krev fagvalg ved fjerning.

## Kontroll før publisering
- [ ] Standardikoner, farger, knapper, meny og X.
- [ ] Ingen unødvendige JS-dialoger.
- [ ] Automatisk åpning ved rotasjon der relevant.
- [ ] PC, telefon portrett og landskap testet (Chrome som referanse).
- [ ] Ingen unødvendig scrolling.
- [ ] Handlingsorientert språk.
- [ ] Eksisterende funksjonalitet bevart.
- [ ] Akseptabel oppstarts- og responstid.
Rapporter faktiske tester, avvik og gjenstående tester.

## Forvaltning
HDS er standard, ikke tilvalg. Nye programmer følger HDS. Gamle oppgraderes gradvis ved vedlikehold. Begrunn avvik. Endringer i standarden krever Helges godkjenning og versjonering.
HDS-kontroll: finn avvik. HDS-oppgradering: rett avvik uten faglige endringer. HDS-utvidelse: foreslå ny regel.
Felleskomponenter: hds.css, hds-icons.js, hds-ui.js; innføres gradvis.

### Reversibel hovedmenyanimasjon
Overgangen mellom to vannrette streker og kryss skal animeres begge veier over 450 ms, med samme sentrum. Menyknappen skal ikke flyttes eller erstattes før lukkeanimasjonen er ferdig. Ved redusert bevegelse kan overgangen være umiddelbar. Vanlige modalkryss omfattes ikke.

### Regelkort: eksempler fremfor teori
Regelkort skal prioritere korte, konkrete, gjennomregnede eksempler med relevante figurer og nødvendige formler. Unngå gjentatte «Husk»-overskrifter og omfattende teoritekst. Eksemplene skal vise fremgangsmåten eleven trenger i aktuelt tema og nivå. Bevar nødvendige faglige forbehold. Utform oppgavevisningen for hele oppgavens livsløp, inkludert svar og tilbakemelding, med minst mulig scrolling på PC og telefon.

### Luft over overskriftsfeltet
På PC og telefon skal det være 8 px luft mellom toppen av visningsområdet og det blå overskriftsfeltet. Utskriftsvisning er unntatt.

### Felles overskriftsmarg – Rentelaboratoriet som referanse
Hovedoverskriftsfeltet skal ligge 8 CSS-piksler fra visningsområdets topp og begge sidekanter, på PC og telefon. Overskriftsteksten starter 16 px innenfor feltets venstre kant. Ingen ekstra marg fra omkringliggende beholdere. Bevar plass til meny og regelkort. Utskrift og fullskjermspill er unntatt. Bruk felles HDS-regel for hovedoverskriften; lokale innholdsmarger kan variere.

### Matematisk notasjon – rette linjer
Bruk norsk standardnotasjon f(x) = ax + b (eventuelt y = ax + b eller g(x) = ax + b). a er stigningstallet og b er konstantleddet. Bruk samme bokstaver i forklaringer, glidere, figurer, regelkort og oppgaver. Unngå mx + k og mx + b som standardnotasjon.
