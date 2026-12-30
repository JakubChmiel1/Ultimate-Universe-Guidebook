# Rozdział 5 — Droga Mleczna

## Zakres

22 tematy: widok od środka, początki ponad 13 mld lat temu, dawne łączenie, osiadanie gazowego dysku, jego części, spirala, poprzeczka i wygięcie, adres Słońca, skala, obieg i czas galaktyczny, masa, ośrodek międzygwiazdowy, obieg materii, M42, gromady, Krab, Sagittarius A*, bąble Fermiego, galaktyczni sąsiedzi, mapowanie i możliwe spotkanie z Andromedą.

Każdy temat ma autorską animację z trzema opisanymi fazami, rozwijane objaśnienia, Wikipedię i źródło. Dwa komiksy zawierają po dziewięć animowanych kadrów. 48 pytań ABC obejmuje wszystkie tematy, miesza pytania i odpowiedzi, umożliwia restart i zapisuje osobny najlepszy wynik w `universe-galaxy-best-v1`. Nowe pojęcia mają słownik offline. Od wersji 0.1.37 obok animacji dostępne są osobne galerie prawdziwych obserwacji; ich podpisy, pochodzenie i ograniczenia opisuje `docs/observation-gallery.md`. README pozostawiono bez zmian.

## Podstawy historii i budowy

- [ESA — Guide to our Galaxy](https://www.esa.int/Science_Exploration/Space_Science/Gaia/Guide_to_our_Galaxy): dysk, halo i struktura. Średnica dysku około 100 tys. lat świetlnych jest skalą porównawczą; gwiazdy, gaz i halo nie mają wspólnego ostrego brzegu. Grubość około 1 tys. lat świetlnych dotyczy umownej cienkiej populacji gwiazd, nie całej galaktyki.
- [ESA — early thick disc](https://www.esa.int/sl/articles/about-us/directorates/science/gaia/gaia-finds-parts-of-the-milky-way-much-older-than-expected) oraz [ancient threads](https://www.esa.int/Science_Exploration/Space_Science/Gaia/Gaia_unravels_the_ancient_threads_of_the_Milky_Way): bardzo wczesne składniki. Nie wyznaczamy jednej daty narodzin ani nie utożsamiamy wieku gwiazd z wiekiem gotowej spirali.
- [ESA — Gaia–Enceladus](https://www.esa.int/articles/about-us/directorates/science/gaia/galactic-ghosts-gaia-uncovers-major-event-in-the-formation-of-the-milky-way): dawne spotkanie, ślady ruchu i składu, szeroki okres około 8–11 mld lat temu.
- [OpenStax 25.6 — formation](https://openstax.org/books/astronomy-2e/pages/25-6-the-formation-of-the-galaxy): wspólny obrót, rozpraszanie energii i chłodzenie gazu. Nie przedstawiamy samej rotacji jako wystarczającego powodu spłaszczenia; gwiazdy nie chłodzą ruchu orbitalnego jak oddziałujący gaz.
- [OpenStax 25.1 — architecture](https://openstax.org/books/astronomy-2e/pages/25-1-the-architecture-of-the-galaxy) oraz [25.2 — spiral structure](https://openstax.org/books/astronomy-2e/pages/25-2-spiral-structure): różnicowa rotacja, problem nawijania, fale i zmienne ramiona. Nie narzucamy jednej wiecznej fali gęstości ani jednej pewnej liczby ramion Drogi Mlecznej.
- [ESA — decade of discoveries](https://www.esa.int/ga/articles/about-us/directorates/science/gaia/gaia-s-decade-of-discoveries-unravelling-the-intricacies-of-our-galaxy): wygięcia, ruchy i wpływ sąsiadów.
- [OpenStax 25.3 — mass](https://openstax.org/books/astronomy-2e/pages/25-3-the-mass-of-the-galaxy): krzywa rotacji i rozkład masy. Wykresy są jakościowe, bez udawanych danych obserwacyjnych. Centralna czarna dziura nie dominuje nad obiegiem Słońca.

## Słońce, rozmiary i kalkulatory

- [ESA — five Gaia revelations](https://www.esa.int/es/articles/about-us/directorates/science/gaia/five-fascinating-gaia-revelations-about-the-milky-way): lokalne ramię, odległość około 26 tys. lat świetlnych, obieg około 230 mln lat. W lekcji przyjęto zakres 26–27 tys. lat świetlnych i okres 220–250 mln lat, zależny od przyjętych wartości.
- [NHM — Triassic](https://www.nhm.ac.uk/discover/the-triassic-period-the-rise-of-the-dinosaurs.html) i [najstarsze potwierdzone dinozaury](https://www.nhm.ac.uk/discover/news/2025/january/first-dinosaurs-evolved-northern-africa-south-america.html): 230 mln lat temu to późny trias, Pangea i wczesne dinozaury; nie tyranozaur ani ludzie. Nie przypisujemy pojawienia się wszystkich dinozaurów jednej bezspornej dacie.
- `galacticOrbit`: okres = obwód modelowej kołowej orbity / stała szybkość. Jednostki wejścia: lata świetlne, km/s, mld lat; stałe LY i YEAR wspólne z rozdziałem 3. Domyślne 27 tys. lat świetlnych i 220 km/s dają około 231 mln lat i około 19,9 obiegu dla 4,6 mld lat. Jest to rachunek kinematyczny, nie rozwiązanie potencjału galaktyki.
- Słowny wynik 20 lat galaktycznych = 4,6 mld / 230 mln. Dawny okres, migracja Słońca i ewolucja galaktyki wykluczają traktowanie tego jako dokładnego licznika. „Tutaj obieg temu” opisuje przybliżony etap względem galaktyki, nie nieruchome miejsce wszechświata.
- `galaxyScale`: dysk 100 tys. lat świetlnych średnicy, 1 tys. lat świetlnych grubości, promień Słońca 27 tys. lat świetlnych, bliska gwiazda 4,24 lat świetlnych. Wszystkie odległości są mnożone przez ten sam współczynnik. Dla średnicy 1 m: grubość 1 cm, odległość Słońca od centrum 27 cm, odległość do bliskiej gwiazdy 0,0424 mm. Nie skaluje się średnic gwiazd ani całego halo. Światło pokonuje przyjętą rzeczywistą średnicę w około 100 tys. lat.

## Obiekty i obserwacje

- [ESA — multi-dimensional Milky Way](https://www.esa.int/media/gaia-exploring-the-multi-dimensional-milky-way): gaz, pył, skład i niepełne mapowanie od środka. Nie podajemy szybko dezaktualizującej się liczby wszystkich rekordów misji.
- [NASA — nebulae](https://science.nasa.gov/mission/hubble/science/universe-uncovered/hubble-nebulae/) oraz [Orion](https://science.nasa.gov/svs/the-orion-nebula/): różne pochodzenia mgławic, żłobek M42, podana przybliżona odległość 1,3–1,5 tys. lat świetlnych.
- [NASA — clusters](https://science.nasa.gov/universe/star-clusters-inside-the-universes-stellar-collections/), [Pleiades distance](https://science.nasa.gov/asset/hubble/hubble-refines-distance-to-the-pleiades-star-cluster/), [Omega Centauri](https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-caldwell-catalog/caldwell-80/): osobne ilustracje gromady otwartej i kulistej, bez wspólnej skali. Pochodzenie Omegi jako jądra dawnej galaktyki oznaczone jako możliwość.
- [NASA — multiwavelength Crab](https://science.nasa.gov/asset/hubble/multiwavelength-crab-nebula/): 6500 lat świetlnych, obserwacja supernowej w 1054 roku, pulsar i różne fale. Rok 1054 to dotarcie sygnału na Ziemię, nie lokalny czas wybuchu.
- [ESO — stellar orbits](https://www.hq.eso.org/public/news/eso2119/) oraz [EHT image](https://www.eso.org/public/news/eso2208-eht-mw/): Sagittarius A*, około 4,3 mln mas Słońca, orbity i promieniowanie poza horyzontem. Cień i jasny pierścień nie są powierzchnią. Brak kopiowania obrazu EHT.
- [NASA Fermi](https://fermi.gsfc.nasa.gov/science/constellations/pages/bubbles.html): około 50 tys. lat świetlnych łącznego zasięgu, emisja gamma i niepewne pochodzenie. Nie mylimy z granicą halo ani nie utożsamiamy wszystkich struktur wielofalowych.
- [ESA — Sagittarius dwarf](https://www.esa.int/media/the-sagittarius-dwarf-galaxy-in-gaia-s-all-sky-view) i [Magellanic Clouds](https://www.esa.int/media/gaia-s-first-sky-map-annotated): satelity, oddziaływania pływowe i strumienie. Nie rysujemy rzekomych dokładnych orbit.

## Przyszłość

- [NASA — Andromeda](https://science.nasa.gov/svs/the-andromeda-galaxy/): odległość około 2,5 mln lat świetlnych. Starsze materiały o pewnej kolizji nie są podstawą aktualnej prognozy w tej lekcji.
- [NASA — Apocalypse When?, 2025](https://science.nasa.gov/missions/hubble/apocalypse-when-hubble-casts-doubt-on-certainty-of-galactic-collision/): około 50% szans połączenia w ciągu 10 mld lat po uwzględnieniu niepewności i wpływu Trójkąta oraz Wielkiego Obłoku Magellana. Procent jest wynikiem tego badania, nie niezmiennym prawem lub dokładną datą. Dwa równoległe panele pokazują alternatywy, nie kolejne etapy. Osobny scenariusz połączenia ma wyraźny podpis warunkowy.

Animacje nie są symulacjami N-ciał. Punkty, czasy, pozycje, liczba ramion i prędkości wzorów są umowne. Żadna klatka nie jest fotografią. Wszystkie animacje dają pauzę, powtórkę i wybór opisanej fazy; ograniczenie animacji umożliwia ręczne przechodzenie etapów.
