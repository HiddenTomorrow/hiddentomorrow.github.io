[![Hidden Tomorrow Studio](ht-share.jpg)](https://hiddentomorrow.github.io/)

# Hidden Tomorrow Studio · Portfolio

[Open the studio](https://hiddentomorrow.github.io/) · [Projects](https://hiddentomorrow.github.io/#projects) · [Rainpunk 2091](https://hiddentomorrow.github.io/rainpunk.html) · [Studio journal](https://hiddentomorrow.github.io/#journal) · [Original CTS press kit · PL / EN (ZIP)](https://hiddentomorrow.github.io/CTS-Press-Kit.zip)

Agent K’s portfolio in Polish, English, German and Dutch. Explore four animated worlds with their own soundtracks and browse the studio’s projects. The playable game and private development files live separately.

## Hidden Tomorrow Studio 3.1.0 · Identity

My HT and the apartment terminal share a local visitor profile. The fictional Agent K keypad deliberately accepts no code and grants no privileges. Only failed attempt counts and a local timeout are retained. The seven signals are separate from the original ten discoveries. On release regenerate the sw.js content hashes and byte counts for all new and changed files.

The navigation uses the [HT monogram](ht-a.svg). The introduction and Showcase use the [full studio signature](ht-d.svg). The eclipse, four worlds, nine projects and existing links carry over from Hidden Tomorrow Studio. Keep the original browser storage keys so returning visitors retain their choices. The original press archive and the release notes below document previous editions.

## Preview locally

Run `python -m http.server 8000 --bind 127.0.0.1` from the repository root and visit [localhost](http://127.0.0.1:8000/). The site uses HTML, CSS and JavaScript with no build step. GitHub Pages serves the published version.

## Jak dodać projekt

1. W [config.js](config.js) dopisz wpis w tablicy `projects`. Nadaj mu unikalne `id`, ustaw `visible` i kolor. Teksty zapisuj przez `window.ctsPair26(pl, en, de, nl)`.
2. Dodaj pionową okładkę WebP bez napisów i wskaż plik w `image`. Nazwę oraz status wyświetla strona.
3. Ustaw `phase` dla Studio Pulse i `stage` dla listy etapów. Etapy liczymy od zera. Wartość `progress: null` ukrywa szacunek. Nie wpisuj procentów bez uzasadnienia.
4. Opcjonalnie dodaj scenę w [dossiers.js](dossiers.js) i efekt okładki w [posters.js](posters.js). [Karuzela](carousel.js) korzysta z listy projektów.
5. Sprawdź odnośnik `/#id`, cztery wersje językowe, powrót z karty, gesty na telefonie, klawiaturę i ograniczenie ruchu. Przy zmianach skryptów lub stylów odśwież ich oznaczenia wersji w [index.html](index.html).

## Before publishing

Check the current production commit before branching. Preview the change locally and keep unrelated files out of the commit. After publishing, check [the live collection](https://hiddentomorrow.github.io/#projects) and one direct project link, for example [JOY](https://hiddentomorrow.github.io/#joi).

[GitHub organisation](https://github.com/HiddenTomorrow) · [itch.io](https://hiddentomorrow.itch.io/) · [YouTube](https://www.youtube.com/@HiddenTomorrowStudio) · [Contact](mailto:ctshq.studio@gmail.com)

## CTS 2.5 · Media & Timeline

[Timeline](https://hiddentomorrow.github.io/#timeline) · [Media](https://hiddentomorrow.github.io/#media) · [Press kit](https://hiddentomorrow.github.io/CTS-Press-Kit.zip)

- `hq.js` and `hq.css` provide the bilingual timeline, gallery and footer links. Add a milestone in `chapters(en)` using an existing image. Label plans separately from completed work.
- `sound-hq.js` and `sound-hq.css` extend the existing player. Open the listening room in Media or via the audio panel. Dimming uses a black overlay. A tap or key restores the controls.
- Share pages keep the existing fragment routes. With a new project, add its static HTML preview, include its id in the preview list in `signature.js` and append its canonical URL to `sitemap.xml`.
- Never commit analytics exports, credentials, private game builds or internal workspaces to this public site.

## CTS 2.6.0 · Beyond Borders

The language menu follows browser preferences until a visitor chooses a language. Use [Deutsch](https://hiddentomorrow.github.io/?lang=de) or [Nederlands](https://hiddentomorrow.github.io/?lang=nl) for a direct visit. Links retain their project fragment.

- [Media](https://hiddentomorrow.github.io/#media) opens the gallery and Showcase Mode. Arrow keys move between scenes, Space pauses or resumes, and Escape closes the show.
- My CTS is available in settings and the footer. The Apartment 42 terminal also understands `SETTINGS`, `AGENT K`, `MESSAGE`, `INBOX`, `FAVORITES`, `DISCOVERIES` and `SHOWCASE`.
- Keep message IDs stable in `transmissions.js`. Collections, progress through the site, and personal preferences are local to the visitor’s browser.
- After changing the website, run `python build_offline.py` from the repository root and include the updated `sw.js` in the same commit. Test through localhost or HTTPS. The offline cache includes the site and artwork. Audio is optional. External videos and websites require internet access.
