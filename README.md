# Kristályvadászok.io – frissített változat

## Újdonságok

- A közös szerver legfeljebb **16 kapcsolatot** fogad.
- A lobby és a HUD a 16 fős limitet mutatja.
- A hullámok most végtelenül folytatódnak, egyre nagyobb nehézséggel.
- Új ellenféltípusok: gyógyító, osztódó, lidérc és őrző.
- A karakterek külön mozgásritmust és animációs karaktert kaptak.
- Több karakter saját, eltérő képességviselkedést kapott.
- A bolt új, színes, Roblox-játékok hangulatát idéző kártyás felületet kapott.

## Indítás

Node.js 18 vagy újabb verzió szükséges.

```bash
npm install
npm start
```

Ezután nyisd meg a `http://localhost:3000` címet.

## Megjegyzés a többjátékos módhoz

A projekt továbbra is host-alapú közös világot használ: az első csatlakozó játékos lesz a host, és ő szimulálja a közös ellenfeleket és hullámokat. A szerver 16 WebSocket-kapcsolatot engedélyez, de ez nem dedikált játékszerver. Nyilvános, nagyobb terhelésű kiadáshoz érdemes külön szerveroldali játékszimulációra váltani.
