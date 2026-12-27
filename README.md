[![Creative Technology Studio](share-studio.jpg)](https://ctshq.github.io/)

# Creative Technology Studio · Portfolio

[Open the studio](https://ctshq.github.io/) · [Projects](https://ctshq.github.io/#projects) · [Rainpunk 2091](https://ctshq.github.io/rainpunk.html) · [Studio journal](https://ctshq.github.io/#journal) · [Press kit · PL / EN (ZIP)](https://ctshq.github.io/CTS-Press-Kit.zip)

Agent K’s bilingual portfolio. Explore four animated worlds with their own soundtracks and browse the studio’s projects. The playable game and private development files live separately.

## Preview locally

Run `python -m http.server 8000 --bind 127.0.0.1` from the repository root and visit [localhost](http://127.0.0.1:8000/). The site uses HTML, CSS and JavaScript with no build step. GitHub Pages serves the published version.

## Jak dodać projekt

1. W [config.js](config.js) dopisz wpis w tablicy `projects`. Nadaj mu unikalne `id`, ustaw `visible` i kolor. Teksty podawaj parami w kolejności PL, EN.
2. Dodaj pionową okładkę WebP bez napisów i wskaż plik w `image`. Nazwę oraz status wyświetla strona.
3. Ustaw `phase` dla Studio Pulse i `stage` dla listy etapów. Etapy liczymy od zera. Wartość `progress: null` ukrywa szacunek. Nie wpisuj procentów bez uzasadnienia.
4. Opcjonalnie dodaj scenę w [dossiers.js](dossiers.js) i efekt okładki w [posters.js](posters.js). [Karuzela](carousel.js) korzysta z listy projektów.
5. Sprawdź odnośnik `/#id`, obie wersje językowe, powrót z karty, gesty na telefonie, klawiaturę i ograniczenie ruchu. Przy zmianach skryptów lub stylów odśwież ich oznaczenia wersji w [index.html](index.html).

## Before publishing

Check the current production commit before branching. Preview the change locally and keep unrelated files out of the commit. After publishing, check [the live collection](https://ctshq.github.io/#projects) and one direct project link, for example [JOY](https://ctshq.github.io/#joi).

[GitHub organisation](https://github.com/ctshq) · [itch.io](https://ctshq.itch.io/) · [YouTube](https://www.youtube.com/@ctshq.studio) · [Contact](mailto:ctshq.studio@gmail.com)
