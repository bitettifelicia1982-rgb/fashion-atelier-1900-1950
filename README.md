# The Fashion Atelier 1900–1950 — prototipo web interattivo

Un atelier virtuale didattico in inglese **B1**: sei stazioni sulla moda dal 1900 al 1950
(anni 1900, 1910, 1920, 1930, 1940 e New Look 1947), con immagini illustrate intere,
voice over, trascrizioni, mini-quiz e sei “fashion words” da raccogliere:
*corset, practical, freedom, bias cut, utility, full skirt*.

Nessuna installazione e nessun account: è una pagina web. Three.js è incluso localmente
(`assets/lib/three.module.js`, licenza MIT in `assets/lib/THREE-LICENSE.txt`),
quindi il prototipo funziona anche **offline** dopo aver scaricato la cartella/ZIP.

## Come provarlo subito

1. Scarica e decomprimi `fashion-atelier-web.zip`.
2. Apri `index.html` con un browser moderno (Chrome, Edge, Firefox, Safari).

> Nota: alcuni browser bloccano i moduli JavaScript e gli audio aperti da `file://`.
> Se la scena 3D non parte, avvia un piccolo server locale nella cartella:
>
> ```bash
> python3 -m http.server 8000
> ```
>
> poi apri <http://localhost:8000>. In alternativa pubblica la cartella (sotto).

## Le tre modalità

- **Explore freely** — guidi una **protagonista visibile in terza persona** nell'atelier 3D: cammina, si gira nella direzione di movimento e si ferma in idle; la camera la segue da dietro/sopra. Avvicinati alle stazioni e apri quelle che vuoi.
- **Guided tour** — la protagonista cammina in sequenza fino alle sei stazioni e si ferma accanto a ciascun pannello, inquadrata dalla camera.
  Controlli: Prev / Next / Pause / Exit tour. L'audio non parte da solo:
  premi **Listen** in ogni stazione (i browser richiedono un tuo click).
  Se l'audio è in riproduzione, al termine il tour avanza da solo alla stazione successiva.
- **2D accessible path** — le stesse sei stazioni come schede leggibili, senza 3D:
  ideale per dispositivi poco potenti, LIM, stampa o chi preferisce leggere.

## Controlli

| Azione | Computer | Telefono/tablet |
|---|---|---|
| Muovere la protagonista | `W A S D` o frecce (si gira verso la direzione di cammino) | pulsanti ↑ ↓ sullo schermo |
| Orbitare la camera | trascina con il mouse | trascina con il dito / pulsanti ↺ ↻ |
| Zoom camera | rotella del mouse | pizzica con due dita (pinch) |
| Aprire una stazione | click sul pannello, oppure avvicinati e premi `E` | tocca il pannello o “Open station” |
| Chiudere il pannello | `Esc` o × | × |

Link diretti utili per la lezione (aggiungi alla fine dell'indirizzo):
`?mode=guided`, `?mode=2d`, `?mode=free&station=2` (stazioni da 0 a 5).

## Accessibilità

- Ogni audio ha **trascrizione completa** (“Transcript / subtitles”).
- Testi grandi, contrasto elevato, focus visibile per la navigazione da tastiera,
  etichette ARIA su pulsanti e quiz, annunci per screen reader su progressi e feedback.
- Nessuna informazione affidata solo al colore: le parole raccolte hanno anche il segno ✓.
- Rispetta `prefers-reduced-motion`: i movimenti di camera del tour diventano immediati.
- Il percorso 2D offre gli stessi contenuti, audio e quiz senza bisogno del 3D.

## Come pubblicarlo (quando vorrai)

È un sito statico: basta caricare **tutta la cartella** (index.html, app.css, app.js, assets/).

- **GitHub Pages**: crea un repository, carica **tutti** i file della cartella (incluso `assets/`), poi Settings → Pages → “Deploy from a branch” → branch `main`, cartella `/ (root)`. Dopo qualche minuto il sito sarà su `https://<utente>.github.io/<repository>/`. I percorsi sono relativi, quindi funziona anche in sottocartella.
- **Netlify / Vercel**: trascina la cartella nella dashboard (“deploy manually”) oppure collega il repository.
- **Hosting scolastico / Aruba / simili**: carica la cartella via FTP in una sottocartella, es. `digiteacher/atelier/`.

Nessun dato personale viene raccolto: niente account, niente cookie di tracciamento,
progressi e badge vivono solo nella pagina aperta.

## Struttura dei file

```
fashion-atelier-web/
├── index.html          pagina principale
├── app.css             stile e layout (desktop + mobile)
├── app.js              contenuti, quiz, tour guidato, scena 3D Three.js
├── preview.png         anteprima della scena con una stazione aperta
├── README.md           questa guida
└── assets/
    ├── images/         7 immagini illustrate (hero + 6 epoche, figure intere)
    ├── audio/          9 voice over MP3 (intro, 6 stazioni, timeline, conclusione)
    └── lib/            Three.js locale + licenza MIT
```

## Limiti onesti del prototipo

- È un **prototipo**, non ancora pubblicato online.
- L'atelier 3D è stilizzato e costruito con forme semplici (pareti, tavolo, rotoli di tessuto,
  manichini astratti accanto ai pannelli): le illustrazioni delle epoche sono
  mostrate intere senza crop su pannelli incorniciati.
- La protagonista è una figura 3D stilizzata (testa, capelli, giacca, braccia, gambe, scarpe)
  con animazione di camminata e idle, ma non è un avatar parlante né fotorealistico:
  la narrazione è affidata al voice over con trascrizione.
- Progressi e badge non vengono salvati tra una visita e l'altra.
- Su telefoni molto vecchi il 3D potrebbe andare lento: in quel caso usa il percorso 2D.

## Idee per la versione successiva

- Manichini 3D con abiti modellati per epoca e tessuti con texture.
- Balloon sincronizzati per la protagonista, come nel video-fumetto, e outfit che cambia per epoca.
- Salvataggio dei progressi e scheda finale scaricabile con vocabolario e risposte.
- Seconda stanza: timeline interattiva e discussione finale guidata.
