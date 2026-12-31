# Galerie obserwacji

Wersja 0.1.42 udostępnia w ośmiu gotowych rozdziałach galerie przy tematach, rozwinięciach, komiksach i etapach ewolucji gwiazd, dla których istnieją adekwatne zdjęcia. Wybrane hasła słownika także prowadzą do galerii. Galerie zawierają 78 oryginalnych plików obserwacyjnych (około 13,93 MB), dołączonych do APK i działających bez internetu. Obrazy wczytują się dopiero po otwarciu galerii; nie ma zewnętrznych usług ani śledzenia.

Zachowano autorskie animacje objaśniające procesy. Galerie to dodatkowy, osobno oznaczony dostęp do obserwacji. Opis związku obrazu z tematem jest widoczny przed zdjęciem. Gdy brak adekwatnego obrazu, przycisk galerii nie jest wyświetlany. Dotyczy to tematów, słownika, komiksów i etapów ewolucji gwiazd. Są miniatury, poprzedni/następny, strzałki klawiatury, gest poziomy i powiększenie 2× z przewijaniem. Systemowy powrót i Escape zamykają galerię oraz przywracają miejsce wywołania. Otwarcie wstrzymuje animacje, nie kasuje testu ani pozycji rozdziału.

## Rzetelne podpisy

- M87*: obraz EHT opublikowany w 2019 roku z pomiarów z 2017 r.; Sagittarius A*: publikacja 2022, pomiary 2017. Pierścień jest promieniowaniem otoczenia, cień nie jest powierzchnią horyzontu. Kolor przypisano falom radiowym.
- TON 618: oryginalny obraz SDSS DR9. To punktowe światło kwazara, bez rozdzielonego horyzontu. Nie przedstawiamy ilustracji wielkiego pierścienia jako fotografii TON 618.
- CMB: rzeczywista dziewięcioletnia mapa WMAP ILC, z ograniczeniem emisji naszej galaktyki. To mapa danych mikrofalowych, nie zdjęcie gwiazd lub samego Wielkiego Wybuchu.
- Włókno kosmicznej sieci: obserwacje VLT/MUSE na tle danych Hubble’a, nie symulacja. Nie jest mapą całej Laniakei ani pustki w Wolarzu.
- Bąble Fermiego: mapa pomiarów gamma z NASA SVS 12102, nie popularna ilustracja galaktyki oglądanej z zewnątrz. Pominięty pas płaszczyzny nie jest fizycznym murem.
- TRAPPIST-1: rzeczywiste pomiary tranzytu; bez wymyślonych powierzchni planet. Bezpośrednio obrazowany układ 2M1207 to inny, wyraźnie podpisany obiekt.
- Dyski, globy i mgławice mogą być mozaikami obserwacji, a kolory mogą być umowne. Każdy obraz ma opis pasma lub rodzaju danych. Wnętrza gwiazd, czarne i przyszłe błękitne karły, quasi-gwiazdy, osobliwości, promieniowanie Hawkinga i przyszłe zdarzenia nie otrzymują fałszywych „fotografii”. Przy takich tematach nie ma przycisku galerii ani zastępczych obrazów innych procesów.
- Zderzenia galaktyk: uzupełniono opis, komiks i objaśnienie odpowiedzi. Ogromne odstępy pozwalają na spotkanie bez żadnego bezpośredniego zderzenia gwiazd; nie jest to gwarancja w każdym, zwłaszcza gęstym układzie. Oddziaływanie grawitacyjne i gazowe nadal przebudowuje galaktyki. [NASA — galaxies](https://imagine.gsfc.nasa.gov/science/objects/galaxies1.html), [NASA — NGC 6240](https://apod.nasa.gov/apod/ap951228.html).

## Pochodzenie, autorzy i wykorzystanie

Pełny manifest każdego pliku to `app/src/main/assets/observations/catalog.mjs`: autorzy, adres strony źródłowej, adres pliku, tytuł archiwalny, warunki wykorzystania, rozmiar i SHA-256. Autorzy i link do warunków są zawsze widoczne w aplikacji pod obrazem. Kopie plików pozostają bez edycji; skalowanie i powiększanie zachodzi tylko podczas wyświetlania. W zestawie nie ma generowanych obrazów podszywających się pod fotografie.

- [Zasady NASA](https://www.nasa.gov/nasa-brand-center/images-and-media/) oraz podpisy poszczególnych zespołów NASA/JPL, partnerów i instrumentów.
- [Zasady ESO](https://www.eso.org/public/copyright/) i [ESA/Hubble](https://esahubble.org/copyright/): obrazy z właściwymi podpisami i warunkami CC BY 4.0, o ile strona nie podaje inaczej. Podpisy pobrano ze stron konkretnych obrazów.
- [TON 618 — SDSS DR9 / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:TON_618_SDSS9_version_2.jpg): CC BY 4.0; Sloan Digital Sky Survey, Apache Point Observatory, Astrophysical Research Consortium.
- [WMAP/LAMBDA](https://lambda.gsfc.nasa.gov/product/wmap/dr5/m_images.html), [Fermi/NASA SVS](https://svs.gsfc.nasa.gov/12102/).

`tools/gallery-sources.mjs` zawiera jawnie wybrane źródła i polskie podpisy. `node tools/sync-observation-gallery.mjs` odtwarza pliki i manifest. Skrypt nie jest wykonywany przy uruchamianiu aplikacji. Reprodukcja wymaga internetu; samo korzystanie z galerii nie wymaga.

Nie zmieniono README ani muzyki. Nie dodano ogólnej licencji do kodu projektu; warunki wykorzystania cudzych zdjęć pozostają przypisane do konkretnych materiałów.

## Dokładniejszy dobór i większa różnorodność w 0.1.38

Dodano 14 obrazów i pomiarów: widmo Słońca UVES, krzywą prędkości radialnej HD 47536, mikrosoczewkowanie OGLE-2005-BLG-390, linię śniegu w dysku V883 Orionis, obraz i widmo planety HR 8799, serię obserwacji SN 1987A, supernową Ia SN 2014J z echem światła, gromadę masywnych gwiazd NGC 3603, kwazar z dżetem 3C 273, Koński Łeb w podczerwieni, olbrzyma π¹ Gruis, pulsar Vela, fragment gromady w Węgielnicy w regionie Wielkiego Atraktora oraz GN-z11. Każdy zachowuje oryginalną atrybucję w manifeście.

Usunięto mylące zastępniki: białego karła przy czarnym lub przyszłym błękitnym karle, pozostałości supernowych przy zderzeniach relatywistycznych cząstek i niestabilności par, M87*/Sgr A* przy GW150914, soczewkę galaktyczną przy wykrywaniu planety przez mikrosoczewkowanie, wykres tranzytu przy prędkości radialnej, mapy innego fragmentu sieci przy pustce w Wolarzu oraz zdjęcia EHT jako przykłady promieniowania Hawkinga lub osobliwości.

## Rozdział 6

Dodano rzeczywiste fotografie Europy (PIA19048), Enceladusa (PIA17202), atmosfery Tytana (PIA06122), krateru Occator na Ceres (PIA20350) i komety NEOWISE z ISS (NHQ202007180001). Podpisy odróżniają powierzchnie od modelowych oceanów, a ślad ISS od ogona komety. Obrazy nie przedstawiają wnętrz planet ani narodzin naszego układu. Importer przyjmuje opcjonalne ID, aby dopisywać obserwacje bez pobierania niezmienionych plików.

## Rozdział 7

Dziewięć nowych fotografii NASA obejmuje zorzę, zachód nad brzegiem Ziemi, ISS, smugę startującego Atlantisa, próbkę skały Apollo 17, zaćmienie Księżyca, Earthrise z Apollo 8, erupcję Sarychev Peak i teleskop Hubble’a. Każdy materiał ma osobny podpis, źródło i autorstwo w katalogu. Zaćmienie nie jest podpisane jako zwykła faza, a fotografia zorzy nie jest obrazem geodynama. Przy wnętrzu, falach sejsmicznych, ucieczce i powrocie bez odpowiedniego zdjęcia zachowano wyjaśnienie zamiast fotografii zastępczej.
