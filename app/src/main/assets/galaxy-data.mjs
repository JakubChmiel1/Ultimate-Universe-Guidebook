import {galaxyScenes} from './galaxy-scenes.mjs';
import {galaxyQuestions} from './galaxy-questions.mjs';
// Original lesson and illustrations. Research notes: docs/chapter-5-sources.md.
export const sources=[
 ['ESA · przewodnik po naszej galaktyce','https://www.esa.int/Science_Exploration/Space_Science/Gaia/Guide_to_our_Galaxy'],
 ['ESA · bardzo wczesny gruby dysk','https://www.esa.int/sl/articles/about-us/directorates/science/gaia/gaia-finds-parts-of-the-milky-way-much-older-than-expected'],
 ['ESA · dawne spotkanie z Gaia–Enceladus','https://www.esa.int/articles/about-us/directorates/science/gaia/galactic-ghosts-gaia-uncovers-major-event-in-the-formation-of-the-milky-way'],
 ['OpenStax · jak formowała się galaktyka','https://openstax.org/books/astronomy-2e/pages/25-6-the-formation-of-the-galaxy'],
 ['OpenStax · skąd spiralne ramiona','https://openstax.org/books/astronomy-2e/pages/25-2-spiral-structure'],
 ['OpenStax · części Drogi Mlecznej','https://openstax.org/books/astronomy-2e/pages/25-1-the-architecture-of-the-galaxy'],
 ['ESA · ruch, wygięcie dysku i dawne spotkania','https://www.esa.int/ga/articles/about-us/directorates/science/gaia/gaia-s-decade-of-discoveries-unravelling-the-intricacies-of-our-galaxy'],
 ['ESA · miejsce Słońca i rok galaktyczny','https://www.esa.int/es/articles/about-us/directorates/science/gaia/five-fascinating-gaia-revelations-about-the-milky-way'],
 ['OpenStax · masa i ruch galaktyki','https://openstax.org/books/astronomy-2e/pages/25-3-the-mass-of-the-galaxy'],
 ['ESA · mapa gwiazd, gazu i pyłu','https://www.esa.int/media/gaia-exploring-the-multi-dimensional-milky-way'],
 ['NASA · mgławice i przemiany materii','https://science.nasa.gov/mission/hubble/science/universe-uncovered/hubble-nebulae/'],
 ['NASA · gwiezdny żłobek w Orionie','https://science.nasa.gov/svs/the-orion-nebula/'],
 ['NASA · gromady otwarte i kuliste','https://science.nasa.gov/universe/star-clusters-inside-the-universes-stellar-collections/'],
 ['NASA · odległość Plejad','https://science.nasa.gov/asset/hubble/hubble-refines-distance-to-the-pleiades-star-cluster/'],
 ['NASA · wyjątkowa Omega Centauri','https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-caldwell-catalog/caldwell-80/'],
 ['NASA · Mgławica Krab w wielu rodzajach światła','https://science.nasa.gov/asset/hubble/multiwavelength-crab-nebula/'],
 ['ESO · orbity gwiazd przy Sagittarius A*','https://www.hq.eso.org/public/news/eso2119/'],
 ['ESO · cień centralnej czarnej dziury','https://www.eso.org/public/news/eso2208-eht-mw/'],
 ['NASA · bąble Fermiego','https://fermi.gsfc.nasa.gov/science/constellations/pages/bubbles.html'],
 ['ESA · rozrywana galaktyka karłowata w Strzelcu','https://www.esa.int/media/the-sagittarius-dwarf-galaxy-in-gaia-s-all-sky-view'],
 ['ESA · Obłoki Magellana na mapie nieba','https://www.esa.int/media/gaia-s-first-sky-map-annotated'],
 ['NASA · odległa Galaktyka Andromedy','https://science.nasa.gov/svs/the-andromeda-galaxy/'],
 ['NASA · zderzenie z Andromedą nie jest pewne, badanie z 2025 r.','https://science.nasa.gov/missions/hubble/apocalypse-when-hubble-casts-doubt-on-certainty-of-galactic-collision/'],
 ['Natural History Museum · Ziemia w triasie','https://www.nhm.ac.uk/discover/the-triassic-period-the-rise-of-the-dinosaurs.html'],
 ['ESA · starożytne składniki galaktyki','https://www.esa.int/Science_Exploration/Space_Science/Gaia/Gaia_unravels_the_ancient_threads_of_the_Milky_Way'],
];
const topic=(id,date,title,mode,text,takeaway,details,wiki,source,lab=null,story=null)=>({id,date,title,art:'galaxy-'+mode,caption:galaxyScenes[mode].caption,text,takeaway,details,wiki,source,lab,story});
export const topics=[
 topic('pas','Galaktyka widziana od środka','Jasna smuga na niebie to nasz dom.','sky',[
  'W ciemną noc przez niebo ciągnie się mleczny pas. Patrzysz wtedy wzdłuż dysku Drogi Mlecznej: ogromnego zbioru gwiazd, gazu i pyłu, do którego należy Słońce. W tym kierunku w jednej linii widzenia mieści się szczególnie wiele dalekich gwiazd. Oko zlewa ich blask w delikatną poświatę.',
  'Nie oglądamy naszej galaktyki z zewnątrz. Jesteśmy w niej, podobnie jak ktoś stojący w lesie pośród drzew. Ciemne szczeliny w jasnym pasie to często pył zasłaniający dalsze światło, a nie puste tunele. Pojedyncze gwiazdy widoczne na całym niebie również najczęściej należą do Drogi Mlecznej.'
 ],'Pas Drogi Mlecznej to widok wzdłuż jej dysku, nie osobny obiekt obok naszej galaktyki.',[
  ['Dlaczego pas nie świeci jak na kolorowych zdjęciach?','Oko słabo rozpoznaje barwy bardzo słabego światła. Aparat może zbierać je długo i uwydatnić kontrast. Łuna miast dodatkowo ukrywa delikatną poświatę. Ilustracja w aplikacji ułatwia zobaczenie budowy, ale nie obiecuje takiego widoku gołym okiem.'],
  ['Czy wszystkie punkty na niebie są w naszej galaktyce?','Nie. Niektóre punkty to planety Układu Słonecznego, a niektóre słabe plamki są odległymi galaktykami. Zwykłe rozpoznawalne pojedyncze gwiazdy nocnego nieba są jednak naszymi galaktycznymi sąsiadami.']
 ],'Droga_Mleczna',0),
 topic('poczatek','Ponad 13 miliardów lat historii','Galaktyka nie powstała w jednej chwili.','assembly',[
  'W młodym wszechświecie materia była rozłożona nierówno. Grawitacja wzmacniała zagęszczenia. W rozległych skupiskach ciemnej materii gromadził się gaz, z którego powstawały pierwsze gwiazdy i małe galaktyki. Z wielu takich składników stopniowo wyrastała Droga Mleczna.',
  'Nie ma jednego dnia jej narodzin. Niektóre gwiazdy i części jej budowy są starsze niż 13 miliardów lat. Badania wskazują, że formowanie grubego dysku zaczęło się bardzo wcześnie. Późniejsze dopływy gazu, narodziny gwiazd i spotkania z sąsiadami zmieniały układ przez miliardy lat. Dzisiejsza spirala nie była gotowa na samym początku.'
 ],'Wiek najstarszych gwiazd nie oznacza, że cała dzisiejsza galaktyka miała już wtedy obecny kształt.',[
  ['Skąd odtwarzamy tak dawną historię?','Porównujemy wiek, skład chemiczny i ruchy gwiazd. Skład chemiczny oznacza udział różnych pierwiastków: rodzajów atomów, takich jak wodór czy żelazo. Gwiazdy z podobnego środowiska mogą zachować wspólne ślady pochodzenia. Wiek i odtworzone zdarzenia mają niepewności.'],
  ['Dlaczego potrzebna jest ciemna materia?','Z ruchów gwiazd i innych pomiarów wnioskujemy o dodatkowym przyciąganiu. W używanym modelu kosmologicznym duże skupiska ciemnej materii pomagały zbierać zwykły gaz. Nie jest to ciemny pył ani potwierdzony rodzaj jednej konkretnej cząstki.']
 ],'Galaktyka',1),
 topic('laczenie','Dawne spotkania pozostawiły ślady','Droga Mleczna rosła także przez łączenie.','merger',[
  'Małe galaktyki mogły zbliżać się, przenikać i z czasem tworzyć większy układ. Ich grawitacja zmieniała orbity gwiazd, czyli tory ich obiegu. Gaz mógł się ściskać i zasilać nowe narodziny gwiazd. To bardziej przebudowa ogromnych, rozrzedzonych rojów niż zderzenie dwóch twardych kul.',
  'W ruchach i składzie części gwiazd rozpoznajemy pozostałość dawnego dużego spotkania, nazywaną Gaia–Enceladus. Zdarzenie sprzed około 8–11 miliardów lat pomogło ukształtować wewnętrzne halo i zmieniło dysk. Inne starożytne grupy również opowiadają o składaniu naszej galaktyki. Nie znamy całej tej historii klatka po klatce.'
 ],'Gwiazdy mogą długo zachowywać wspólny ślad dawnej galaktyki, nawet kiedy jej kształt już zniknął.',[
    ['Czy gwiazdy przy takim spotkaniu wpadają jedna na drugą?','Bezpośrednie zderzenia są rzadkie, bo odległości między gwiazdami są ogromne w porównaniu z ich rozmiarami. Możliwe jest spotkanie galaktyk bez ani jednego bezpośredniego trafienia gwiazdy w gwiazdę — nawet przy setkach miliardów gwiazd. Nie jest to gwarancja dla każdego układu, zwłaszcza w bardzo gęstych rejonach. Mimo to całe roje silnie oddziałują grawitacyjnie. Obłoki gazu łatwiej oddziałują ze sobą i mogą zostać sprężone lub ogrzane.'],
  ['Dlaczego gwiazdy nie rozsypują się natychmiast po połączeniu?','Wiele pozostaje związanych wspólną grawitacją większego układu, choć ich orbity się zmieniają. Niektóre mogą trafić daleko od dysku albo uciec. Ślady wspólnego ruchu i składu pomagają odróżniać grupy pochodzenia.']
 ],'Droga_Mleczna',2,null,'galaxy-build'),
 topic('plaski','Dlaczego galaktyczny dysk jest cienki?','Gaz może stracić chaos, zachowując obieg.','flatten',[
  'Materiał budujący galaktykę miał pewien wspólny obrót. Podczas przyciągania do środka nie da się go po prostu wymazać. Gazowe obłoki oddziałują i zderzają się, a część energii chaotycznego ruchu przechodzi w ciepło. Gaz może następnie oddać ciepło jako promieniowanie. Ruchy w górę i w dół słabną, a wspólne krążenie pozostaje.',
  'Materiał osiada więc w obracającym się dysku zamiast spaść w całości do jednego punktu. Nowe gwiazdy dziedziczą ruch gazu, z którego powstały. Sam obrót nie spłaszcza automatycznie każdego roju gwiazd: gwiazdy rzadko się zderzają i nie pozbywają się chaotycznego ruchu tak łatwo jak gaz. Dlatego halo może pozostać rozległe i niemal kuliste.'
 ],'Cienki dysk zawdzięcza kształt wspólnemu obrotowi i możliwości chłodzenia gazu. Nie cała galaktyka jest płaska.',[
  ['Co znaczy zachowanie momentu pędu?','Moment pędu opisuje ilość ruchu obrotowego, z uwzględnieniem masy i odległości od osi. Bez odpowiedniego oddziaływania z otoczeniem cały układ nie może go dowolnie zgubić. Gdy obracający się materiał się kurczy, jego obrót zwykle staje się ważniejszy. Części układu mogą przekazywać ten ruch sobie nawzajem.'],
  ['Dlaczego dysk nie jest idealnie cienką kartką?','Gaz nadal ma ciśnienie i nieuporządkowane ruchy, a gwiazdy mogą poruszać się nad i pod średnią płaszczyzną. Grawitacja ściąga je z powrotem. Spotkania z obłokami i innymi galaktykami mogą zwiększać te ruchy. Zostaje warstwa o skończonej grubości.'],
  ['Czy gwiazdy tracą energię, bo świecą?','Tak, ale świecenie gwiazdy nie usuwa skutecznie jej ruchu orbitalnego wokół galaktyki. W opisie osiadania dysku kluczowe jest oddziaływanie i chłodzenie gazu. Nie należy zamieniać tego w obraz gwiazd ocierających się o siebie jak ziarna w misce.']
 ],'Dysk_galaktyczny',3),
 topic('warstwy','Cienki dysk, gruby dysk i halo','Spirala jest tylko częścią większej całości.','layers',[
  'Cienki dysk zawiera dużo gazu i pyłu oraz młode i starsze gwiazdy. W nim najlepiej widać spiralną strukturę. Jego typowa gwiezdna grubość to rząd tysiąca lat świetlnych, zależnie od tego, co i jak mierzymy. Otacza go grubsza, bardziej rozmyta warstwa gwiazd: gruby dysk, z dużym udziałem starych gwiazd.',
  'W środku znajduje się zgrubienie centralne, a wokół rozciąga się halo gwiazdowe: rozrzedzona otoczka ze starymi gwiazdami, strumieniami i gromadami kulistymi. Jeszcze szerzej modelujemy halo ciemnej materii. Żadna z tych części nie kończy się ostrą ścianą. Halo nie jest jasną materialną bańką narysowaną na schemacie.'
 ],'Gdy mówimy „płaska galaktyka”, najczęściej opisujemy jej dysk, pomijając znacznie większe otoczenie.',[
  ['Czy grubość tysiąca lat świetlnych jest dokładną granicą?','Nie. Liczba zależy od wybranej grupy gwiazd, miejsca w dysku i sposobu opisania spadku ich liczby z wysokością. Chłodny gaz, młode gwiazdy i stare populacje mają różne rozkłady. To skala do porównania, a nie sufit i podłoga.'],
  ['Czy halo gwiazdowe jest tym samym co ciemna materia?','Nie. Pierwsze zawiera między innymi zwykłe, choć bardzo rozproszone gwiazdy. Drugie oznacza rozkład składnika poznawanego przez jego grawitację. Te obszary przestrzeni mogą się nakładać, ale opisują inne składniki.']
 ],'Halo_galaktyczne',5),
 topic('spirala','Dlaczego ramiona są zakręcone?','Spirala jest wzorem, a nie sztywnym wiatrakiem.','spiral',[
  'Droga Mleczna jest galaktyką spiralną z poprzeczką. Gwiazdy i gaz na różnych odległościach nie wykonują obiegu w takim samym czasie. Tak zwana rotacja różnicowa rozciąga większe zagęszczenia w zakrzywione pasma. Jednak gdyby jedno ramię było zawsze tą samą grupą gwiazd, po wielu obiegach nawinęłoby się zbyt ciasno.',
  'Ważny jest wspólny wpływ grawitacji dysku: może tworzyć przemieszczające się zagęszczenia, czyli fale gęstości, oraz ramiona, które rosną, zmieniają się i zanikają. Pomagają też poprzeczka i oddziaływania z sąsiadami. Ściskany gaz łatwiej tworzy gwiazdy. Młode, jasne gwiazdy podkreślają spiralę. Nie ma jednej prostej reguły wyjaśniającej wszystkie ramiona każdej galaktyki.'
 ],'Gwiazda może wejść w obszar ramienia i później z niego wyjść. Ramię nie jest przyczepioną do niej rurą.',[
  ['Jak zrozumieć falę gęstości?','Wyobraź sobie zagęszczenie samochodów, przez które przejeżdżają kolejne auta. Zagęszczenie ma własny ruch i nie jest zawsze tą samą grupą pojazdów. W galaktyce nie ma kierowców ani hamulców drogowych: wzór wynika z grawitacji i ruchów materii. To tylko pomoc w rozdzieleniu wzoru od jego składników.'],
  ['Czy gwiazdy istnieją także pomiędzy ramionami?','Tak, jest ich bardzo dużo. Ramiona wyróżniają między innymi gaz i młode, jasne gwiazdy. Starsze gwiazdy są rozłożone łagodniej. Zdjęcie o dużym kontraście może mylnie sugerować puste szczeliny między jasnymi pasmami.'],
  ['Czy czarna dziura zwija całą galaktykę w spiralę?','Nie. W skali dysku decyduje rozłożona masa gwiazd, gazu i ciemnej materii oraz ich wspólna dynamika. Centralna czarna dziura dominuje nad ruchem w swoim bliskim otoczeniu. Nie jest wirnikiem, który nakręca wszystkie ramiona.']
 ],'Ramię_spiralne',4),
 topic('poprzeczka','Środek i wygięte obrzeża','Nawet dysk nie jest idealnie płaski.','bar',[
  'Poprzeczka galaktyczna to wydłużony układ gwiazd przechodzący przez środkowy obszar. Nie jest twardą belką. Wiele gwiazd porusza się po wydłużonych orbitach, które razem podtrzymują taki wzór. Poprzeczka może zmieniać ruch gazu i pomagać przesuwać go ku centralnym rejonom.',
  'Zgrubienie centralne jest bardziej przestrzenne niż cienki dysk; część jego budowy przypomina z boku orzeszek. Zewnętrzny dysk jest z kolei nieco wygięty i faluje. Oddziaływania z mniejszymi galaktykami mogą go zaburzać. Uproszczony rysunek spirali jest mapą najważniejszych cech, nie idealnym planem całej Drogi Mlecznej.'
 ],'Nasza galaktyka ma spiralne ramiona, poprzeczkę, przestrzenny środek i niespokojne obrzeża.',[
  ['Dlaczego poprzeczka się nie rozpada?','Orbity wielu gwiazd tworzą wspólny rozkład grawitacji. Gwiazdy zmieniają położenia, ale ich zbiorowy ruch może podtrzymywać wydłużony wzór. To podobne rozróżnienie jak między falą a wodą, która przez nią przechodzi. Nie jest to trwale sklejony zestaw gwiazd.'],
  ['Czy znamy dokładną liczbę ramion?','Zależy, czy śledzimy stare gwiazdy, młode gwiazdy czy gaz i jak rozróżniamy główne ramiona od odgałęzień. Pył i obserwacja od środka utrudniają mapowanie. W aplikacji pokazujemy czytelną stylizowaną spiralę, nie dowód na jedną bezsporną liczbę ramion.']
 ],'Galaktyka_spiralna_z_poprzeczką',6),
 topic('adres','Około 26–27 tys. lat świetlnych od środka','Słońce mieszka w lokalnym ramieniu.','address',[
  'Układ Słoneczny znajduje się w Ramieniu Oriona, nazywanym też Ramieniem Lokalnym. To część spiralnej struktury pomiędzy większymi ramionami Strzelca i Perseusza. Nie leżymy w samym centrum ani tuż na końcu galaktyki. Od środka dzieli nas około 26–27 tysięcy lat świetlnych.',
  'Rok świetlny to odległość, którą światło przebywa w rok. Nawet wiadomość wysłana z prędkością światła do centrum podróżowałaby dziesiątki tysięcy lat. Ziemia obiega Słońce, a razem z całym Układem Słonecznym porusza się wokół galaktyki. Te ruchy zachodzą jednocześnie.'
 ],'Ziemia → Układ Słoneczny → lokalne ramię → Droga Mleczna. To kolejne poziomy naszego adresu.',[
  ['Czy ramię Oriona to gwiazdozbiór Orion?','Nie. Gwiazdozbiór jest wybranym obszarem nieba widzianego z Ziemi, a ramię jest rzeczywistą strukturą galaktyki. Podobne nazwy wskazują kierunek na niebie, nie tożsamość obu rzeczy. Gwiazdy jednego gwiazdozbioru mogą leżeć w bardzo różnych odległościach.'],
  ['Czy gwiazdy obok Słońca są do niego przyczepione?','Nie. Każda ma własny ruch w grawitacji galaktyki. Dzisiejsze bliskie sąsiedztwo z czasem się zmienia. Związany Układ Słoneczny obejmuje Słońce i krążące wokół niego ciała, a nie wszystkie widoczne gwiazdy.']
 ],'Ramię_Oriona',7),
 topic('rozmiar','Około 100 tys. lat świetlnych w poprzek','Światło też potrzebuje galaktycznego czasu.','size',[
  'Dla jasnego, gwiezdnego dysku Drogi Mlecznej często podajemy średnicę rzędu 100 tysięcy lat świetlnych. Gdyby światło przebywało taką drogę, potrzebowałoby około 100 tysięcy lat. Liczbę gwiazd szacujemy na setki miliardów, a nie na kilka tysięcy, które można zobaczyć nocą.',
  'Rozrzedzone gwiazdy, gaz i halo sięgają znacznie dalej niż wyraźny dysk. Dlatego różne rozmiary w książkach mogą opisywać różne części tej samej galaktyki. Nie ma ostrej krawędzi jak na talerzu. Dla porównania cienka warstwa gwiazd ma grubość rzędu tysiąca lat świetlnych: około setnej części przyjętej średnicy.'
 ],'100 tys. lat świetlnych to użyteczna skala dysku, a nie średnica wszystkiego związanego z galaktyką.',[
  ['Jak wyobrazić sobie tak cienki dysk?','Gdy średnicę 100 tysięcy lat świetlnych zmniejszymy do jednego metra, tysiąc lat świetlnych odpowiada jednemu centymetrowi. Zgrubienie centralne i halo wystawałyby poza tę cienką warstwę. To porównanie wymiarów, a nie twierdzenie, że wszystkie składniki są równą płytą.'],
  ['Dlaczego nie liczymy wszystkich gwiazd po kolei?','Wiele jest bardzo słabych, dalekich lub zasłoniętych pyłem. Liczymy obserwowane populacje i szacujemy brakujące na podstawie modeli. Stąd zakresy, a nie pewny wynik z dokładnością do jednej gwiazdy.']
 ],'Droga_Mleczna',0,'scale'),
 topic('obieg','Jeden obieg: około 220–250 mln lat','Słońce pędzi, ale jego tor jest ogromny.','orbit',[
  'Słońce krąży wokół środka galaktyki z szybkością rzędu 220–240 kilometrów na sekundę. Mimo tego jeden obieg zajmuje około 220–250 milionów ziemskich lat. Taki obieg nazywamy rokiem galaktycznym. Do prostych porównań przyjmiemy 230 milionów lat.',
  'Na tym obszarze nie krążymy głównie dzięki masie centralnej czarnej dziury. Znaczenie ma grawitacja rozłożonej w galaktyce materii. Tor Słońca nie jest idealnym, niezmiennym kołem: występują ruchy w górę i w dół oraz zmiany odległości od środka. Kalkulator pokazuje uproszczony obieg kołowy, żeby skala stała się zrozumiała.'
 ],'Rok galaktyczny jest okresem obiegu, nie nową nazwą roku świetlnego.',[
  ['Dlaczego szybszy obiekt może mieć dłuższy obieg?','Liczy się także długość drogi. Przy tej samej szybkości większy okrąg wymaga dłuższej podróży. Dlatego nie wolno wnioskować o czasie obiegu z samej prędkości. W kalkulatorze porównujemy cały obwód z drogą pokonywaną w sekundę.'],
  ['Czy mogę policzyć orbitę tak jak wokół Słońca?','Samo dzielenie długości koła przez prędkość jest poprawnym modelem czasu. Natomiast wyznaczanie prędkości z jednej punktowej masy centralnej byłoby tu niewłaściwe: masa galaktyki jest rozłożona na wielkim obszarze. Wpisana dowolna prędkość nie musi odpowiadać rzeczywistej stabilnej orbicie.']
 ],'Rok_galaktyczny',7,'orbit'),
 topic('galaktyczny-czas','Poprzedni obieg i wiek Słońca','Jeden galaktyczny rok temu był trias.','year',[
  'Cofnijmy ziemski kalendarz o przyjęte 230 milionów lat. Trafiamy do późnego triasu, jednego z okresów dziejów Ziemi. Lądy tworzyły ogromny superkontynent Pangea, a istniały już wczesne dinozaury. Nie były to jeszcze czasy słynnego tyranozaura, który pojawił się dużo później. Ludzi nie było.',
  'Słońce ma około 4,6 miliarda lat. Podzielenie tego wieku przez 230 milionów daje około 20 lat galaktycznych. To orientacyjna liczba obiegów. Nie oznacza dwudziestu powrotów do dokładnie tego samego punktu wszechświata: galaktyka także się porusza i zmienia, a Słońce mogło zmieniać orbitę.'
 ],'Słońce ma około 20 lat galaktycznych. Jeden taki „rok temu” na Ziemi żyły wczesne dinozaury.',[
  ['Co znaczy „byliśmy tutaj poprzednim razem”?','Chodzi o podobny etap obiegu względem środka galaktyki w bardzo uproszczonym obrazie. W kosmosie nie ma nieruchomej kratki wyznaczającej absolutnie to samo miejsce. Nawet względem Drogi Mlecznej tor nie zamyka się idealnie, a spiralne ramiona zmieniają położenia.'],
  ['Czy 20 to policzone wszystkie rzeczywiste okrążenia?','Nie. To dzisiejszy wiek Słońca podzielony przez przyjęty dzisiejszy okres. Jeżeli dawniej odległość lub prędkość były inne, zmieniał się również czas obiegu. Taki wynik pomaga porównać skale, nie zastępuje odtworzenia całej orbity z miliardów lat.']
 ],'Rok_galaktyczny',23),
 topic('masa','Co utrzymuje galaktykę razem?','Światło nie pokazuje całej masy.','mass',[
  'Gwiazdy, gaz, pył i ciemna materia wspólnie tworzą pole grawitacyjne galaktyki. Mierząc ruchy gwiazd i gazu na różnych odległościach, badamy rozkład masy. W wielu częściach dysku szybkość obiegu nie spada tak, jak oczekiwalibyśmy, gdyby prawie cała masa znajdowała się w jasnym środku.',
  'Jednym z najważniejszych wyjaśnień jest rozległe halo ciemnej materii. Nie świeci ono jak gwiazdy ani nie jest zwykłą chmurą czarnego pyłu. Jego naturę nadal badamy. Masa całej Drogi Mlecznej zależy od przyjętego zasięgu i modelu, więc nie podajemy jednego pozornie dokładnego wyniku jako bezspornej wagi galaktyki.'
 ],'Centralna czarna dziura jest potężna lokalnie, ale stanowi małą część masy całej galaktyki.',[
  ['Czym jest krzywa rotacji?','To wykres prędkości obiegu w zależności od odległości od centrum. Krzywa nie jest torem jednej gwiazdy ani zdjęciem ramienia. Łącząc różne pomiary, sprawdzamy, jaki rozkład przyciągającej masy wyjaśnia ruch.'],
  ['Czy ciemna materia to ciemna energia?','Nie. Ciemna materia w tym opisie gromadzi się i przyciąga grawitacyjnie. Ciemna energia to nazwa związana z przyspieszonym rozszerzaniem wszechświata w dużej skali. Podobne słowo „ciemna” oznacza naszą niepełną wiedzę, nie tożsamość tych zjawisk.']
 ],'Krzywa_rotacji_galaktyki',8),
 topic('gaz','Między gwiazdami też jest materia','Pozornie puste miejsce ma własną historię.','medium',[
  'Ośrodek międzygwiazdowy to gaz i pył pomiędzy gwiazdami. Większość zwykłego gazu stanowią wodór i hel. Znajdziemy zimne, gęstsze obłoki, cieplejszy gaz i bardzo gorące, rozrzedzone obszary. Zimne obłoki molekularne zawierają cząsteczki, na przykład dwa połączone atomy wodoru.',
  'Pył to małe stałe ziarenka, a nie ciemna materia. Może pochłaniać i rozpraszać światło oraz ogrzewać się i emitować podczerwień. Dlatego ta sama okolica wygląda inaczej w różnych rodzajach promieniowania. Ciemne pasma, jasne mgławice i chłodny budulec nowych gwiazd są częściami jednej galaktycznej historii.'
 ],'Ciemna chmura na zdjęciu może być pełna materiału, z którego dopiero powstaną gwiazdy.',[
  ['Jak coś bardzo gorącego może być tak rzadkie?','Temperatura mówi o energii chaotycznego ruchu składników, a gęstość o ilości materii w objętości. Niewiele szybko poruszających się cząstek może tworzyć bardzo gorący, lecz rozrzedzony gaz. Nie należy mylić temperatury z ilością ciepła w całej chmurze.'],
  ['Co to znaczy gaz zjonizowany?','Część elektronów jest oderwana od atomów. Gaz zawiera wtedy swobodne elektrony i naładowane reszty atomów, czyli jony. Energia od gorących gwiazd może podtrzymywać taki stan. Powroty elektronów i inne przemiany mogą wytwarzać charakterystyczne światło.']
 ],'Ośrodek_międzygwiazdowy',9),
 topic('obieg-materii','Narodziny, oddawanie materii i kolejny początek','Galaktyka stale przetwarza budulec.','cycle',[
  'W dostatecznie chłodnych i gęstych fragmentach obłoków grawitacja może rozpocząć formowanie gwiazd. We wnętrzach gwiazd zachodzą przemiany jąder atomowych. Część produktów wraca do otoczenia w wiatrach gwiazdowych, czyli wypływach materii, oraz w wybuchach niektórych gwiazd.',
  'Gaz wzbogacony między innymi w węgiel, tlen i składniki skalnego pyłu może uczestniczyć w kolejnych narodzinach gwiazd i planet. Fala po supernowej może ścisnąć sąsiedni gaz, ale też go ogrzać lub rozproszyć. Nie każdy wybuch automatycznie tworzy nową gwiazdę, a nie każdy ciężki pierwiastek powstaje w tym samym procesie.'
 ],'Słońce i Ziemia powstały z materiału, który miał już historię wcześniejszych gwiazd.',[
  ['Czy cała materia wraca do obiegu?','Nie. Część zostaje na długo w żyjących gwiazdach, białych karłach, gwiazdach neutronowych lub czarnych dziurach. Część gazu może opuścić okolice dysku, a nowy gaz może do niego napływać. To otwarty, zmienny obieg, nie zamknięta rurka o stałej ilości paliwa.'],
  ['Czy żelazo w skale zrobiło Słońce?','W dużej mierze było już w obłoku, z którego powstało Słońce. Nasza gwiazda w obecnym etapie nie produkuje żelaza z wodoru w swoim centrum. Skład planet łączy historię wielu przemian, a nie tylko pracę gwiazdy, wokół której obecnie krążą.']
 ],'Nukleosynteza_gwiazdowa',10),
 topic('orion','M42: około 1,3–1,5 tys. lat świetlnych stąd','W Orionie gwiazdy rodzą się dzisiaj.','nursery',[
  'Wielka Mgławica w Orionie, oznaczana M42, jest częścią większego obszaru gazu i powstawania gwiazd w naszej galaktyce. Leży około 1,3–1,5 tysiąca lat świetlnych od nas. Gorące młode gwiazdy oświetlają i zmieniają otaczającą materię. W niektórych miejscach nadal kryją się młode obiekty i dyski.',
  'Mgławica to rozległy obszar gazu lub pyłu; nie wszystkie mgławice mają ten sam początek. M42 pokazuje narodziny, a Mgławica Krab będzie przykładem pozostałości po śmierci gwiazdy. Własne ilustracje w aplikacji pokazują mechanizm i budowę, nie odtwarzają dokładnej mapy gazu ani rzeczywistych kolorów okiem człowieka.'
 ],'M42 jest gwiezdnym żłobkiem wewnątrz Drogi Mlecznej, nie osobną galaktyką.',[
  ['Co oznacza litera M?','To numer w historycznym katalogu Charles’a Messiera, spisie mglistych obiektów na niebie. Katalog miesza różne rodzaje obiektów: mgławice, gromady i galaktyki. Sama litera M nie mówi, czym jest obiekt ani jak daleko leży.'],
  ['Czy świecący gaz jest w płomieniach?','Nie pali się jak drewno w ziemskim tlenie. Energia młodych gwiazd zmienia stan atomów gazu. Materia oddaje część tej energii w postaci promieniowania. Zimniejsze, ciemne fragmenty mogą zawierać materiał na następne gwiazdy.']
 ],'Wielka_Mgławica_w_Orionie',11),
 topic('gromady','Plejady i Omega Centauri','Dwa różne sposoby grupowania gwiazd.','clusters',[
  'Gromada otwarta jest luźniejszą grupą gwiazd o wspólnym pochodzeniu. Przykładem są Plejady, około 440 lat świetlnych od nas. Z czasem część takich grup rozprasza się w dysku. Gromada kulista to znacznie ciaśniejszy, mniej więcej kulisty rój, zwykle bardzo stary i związany grawitacyjnie.',
  'Omega Centauri, około 16 tysięcy lat świetlnych stąd, jest ogromną gromadą kulistą z różnymi grupami gwiazd. Jej złożony skład sugeruje historię bardziej skomplikowaną niż jedne narodziny — być może jest pozostałością jądra dawnej małej galaktyki. Gromady kuliste spotykamy także w halo, daleko od cienkiego dysku.'
 ],'Gromada gwiazd zawiera gwiazdy. Gromada galaktyk zawiera całe galaktyki — to inna skala.',[
  ['Czy siedem widocznych Plejad to wszystkie ich gwiazdy?','Nie. Jasne gwiazdy dostrzegalne bez teleskopu są tylko częścią znacznie liczniejszej grupy. To, ile punktów zobaczysz, zależy od wzroku, ciemności i sprzętu. Nazwa „Siedem Sióstr” nie jest pełnym spisem członków gromady.'],
  ['Dlaczego gromada jest kulista, a dysk płaski?','W gromadzie ważne są ruchy gwiazd w wielu kierunkach. Nie działa w niej skuteczne osiadanie chłodnego gazu tworzącego nową cienką warstwę. Przypadkowe ruchy gwiazd i wspólne przyciąganie mogą utrzymywać przestrzenny rój.']
 ],'Gromada_gwiazd',12),
 topic('krab','Światło supernowej dotarło w 1054 roku','Mgławica Krab pokazuje życie po wybuchu.','remnant',[
  'Mgławica Krab, oznaczana M1, leży około 6500 lat świetlnych od nas. Jest rozszerzającą się pozostałością po supernowej, której jasne światło obserwowano na Ziemi w 1054 roku. Ten rok określa dotarcie sygnału do ludzi, a nie lokalny moment wybuchu przy odległej gwieździe.',
  'W środku pozostała szybko obracająca się gwiazda neutronowa — pulsar. Jej obrót i pole magnetyczne zasilają otoczenie w energię. Włókna gazu oraz świecące cząstki pokazują, że pozostałość nadal się zmienia. To nie jest trwający tysiąc lat jeden błysk początkowej supernowej.'
 ],'Krab łączy opowieść o ewolucji pojedynczej gwiazdy z obiegiem materii w całej galaktyce.',[
  ['Czemu pulsar miga?','Kierunkowe promieniowanie związane z obracającą się gwiazdą może co obrót omiatać Ziemię, podobnie jak wiązka latarni morskiej. Nie oznacza to, że cała gwiazda gaśnie i zapala się od nowa. Dokładne procesy emisji są bardziej złożone niż zwykła lampka.'],
  ['Dlaczego zdjęcia Kraba mają różne kolory?','Różne teleskopy śledzą fale radiowe, podczerwień, światło widzialne lub promieniowanie rentgenowskie. Kolory mogą być przypisane tym danym, żeby wyróżnić składniki. Taki obraz jest naukową mapą, niekoniecznie widokiem, który zobaczyłoby ludzkie oko z bliska.']
 ],'Mgławica_Krab',15),
 topic('centrum','Sagittarius A*: około 4,3 mln mas Słońca','W sercu galaktyki jest czarna dziura.','core',[
  'W centrum Drogi Mlecznej znajduje się Sagittarius A*, supermasywna czarna dziura o masie około 4,3 miliona Słońc. Masa Słońca to jednostka porównania, a nie liczba gwiazd ułożonych w środku. Ruchy pobliskich gwiazd zdradzają ogromną masę skupioną w bardzo małej przestrzeni.',
  'Sieć radioteleskopów pozwoliła odtworzyć obraz świecącej materii wokół ciemnego obszaru nazywanego cieniem czarnej dziury. Nie jest to zdjęcie stałej powierzchni. Sagittarius A* obecnie pobiera stosunkowo mało materii i nie jest jasnym kwazarem. Nie zasysa całej galaktyki: gwiazdy z odpowiednim ruchem mogą bezpiecznie obiegać jej centrum.'
 ],'Czarną dziurę badamy przez wpływ na otoczenie i promieniowanie materii poza horyzontem.',[
  ['Dlaczego nie widzimy centrum zwykłym wzrokiem?','W stronę środka patrzymy przez dużo gazu i pyłu w dysku. Pył osłabia szczególnie światło widzialne. Podczerwień i fale radiowe pozwalają badać obszary trudne do obejrzenia w świetle widzialnym. Nie każdy rodzaj promieniowania przenika każdy obłok jednakowo.'],
  ['Czy wszystkie gwiazdy obiegają tylko czarną dziurę?','Nie. Bardzo blisko niej jej grawitacja dominuje i można śledzić krótkie orbity pojedynczych gwiazd. Daleko, na przykład koło Słońca, ważna jest masa rozłożona w galaktyce. Wyrwanie czarnej dziury nie wyłączyłoby całej grawitacji Drogi Mlecznej.']
 ],'Sagittarius_A*',16),
 topic('bable','Niewidoczne dla oka olbrzymie struktury','Bąble Fermiego wychodzą ponad dysk.','bubbles',[
  'Nad i pod środkową częścią galaktyki rozciągają się dwa rozległe obszary emisji promieniowania gamma: bąble Fermiego. Razem mają rozmiar rzędu 50 tysięcy lat świetlnych. Promieniowanie gamma to światło o bardzo dużej energii pojedynczych fotonów, niewidoczne dla naszego oka.',
  'Struktury mogą przechowywać ślad dawnego gwałtownego dopływu energii w centrum. Rozważane są procesy związane z aktywnością centralnej czarnej dziury oraz narodzinami i śmiercią gwiazd. Szczegóły pochodzenia i historii nadal są badane. Nie są to dwa widzialne balony z twardą skórą ani pewny zapis jednego znanego wybuchu.'
 ],'W innych rodzajach światła odkrywamy galaktykę, której nocą nie widzą nasze oczy.',[
  ['Czy kształt pokazuje granicę całej galaktyki?','Nie. Obrys oznacza tu obszar wyróżnionej emisji, a nie granicę gwiazd lub ciemnej materii. W promieniowaniu rentgenowskim odkryto także większe struktury. Nie wszystkie „bąble” na mapach różnych fal są dokładnie tym samym obszarem.'],
  ['Dlaczego pokazujemy je kolorem fioletowym?','W aplikacji to umowny kolor ułatwiający oddzielenie struktur od dysku. Ludzkie oko nie widzi fal gamma. Mapa naukowa przypisuje niewidocznemu promieniowaniu widzialne barwy, aby pokazać położenie i natężenie.']
 ],'Bąble_Fermiego',18),
 topic('satelity','Mniejsze galaktyki w naszym otoczeniu','Droga Mleczna nadal oddziałuje z sąsiadami.','satellites',[
  'Galaktyka satelitarna to mniejsza galaktyka związana z większym układem, a nie księżyc pojedynczej planety. Wielki i Mały Obłok Magellana są bliskimi galaktycznymi sąsiadami, widocznymi przede wszystkim z południowej części Ziemi. Ich wzajemna grawitacja oraz oddziaływanie z Drogą Mleczną zmieniają ruch i rozkład gazu.',
  'Galaktyka karłowata w Strzelcu jest rozciągana i traci gwiazdy. Powstają strumienie gwiazdowe: długie, rozrzedzone ślady wzdłuż orbit. Taki strumień nie jest jednym spiralnym ramieniem. Nazwa Strzelec pojawia się też przy gwiazdozbiorze, ramieniu i centralnej czarnej dziurze; nie czyni z nich jednego obiektu.'
 ],'Galaktyka wciąż rośnie i zmienia się. Nie jest od miliardów lat samotnym, zamkniętym układem.',[
  ['Jak grawitacja może rozrywać, skoro przyciąga?','Bliższa część małej galaktyki odczuwa inne przyciąganie niż dalsza. Ta różnica, nazywana oddziaływaniem pływowym, może rozciągnąć układ i odłączyć część gwiazd. Nie potrzeba do tego zderzania gwiazd powierzchniami.'],
  ['Czy znamy dokładne orbity wszystkich towarzyszy?','Nie. Potrzebne są odległości, ruch wzdłuż kierunku patrzenia, bardzo małe ruchy na niebie oraz model masy obu układów. Część sąsiadów może dopiero niedawno przybyć. Rysunek z małymi galaktykami nie wyznacza ich rzeczywistych torów ani wspólnej płaszczyzny.']
 ],'Galaktyka_satelitarna',19),
 topic('mapa','Jak rysujemy galaktykę, będąc wewnątrz?','Składamy wiele niepełnych pomiarów.','mapping',[
  'Nie wysłaliśmy sondy daleko ponad Drogę Mleczną, żeby sfotografować ją z góry. Mierzymy odległości do gwiazd, ich położenia, ruchy i widma. Paralaksa to małe przesunięcie kierunku do bliskiej gwiazdy podczas ruchu obserwatora. Z widma odczytujemy między innymi skład i składową ruchu ku nam lub od nas.',
  'Dane misji Gaia pomagają budować przestrzenną mapę i odtwarzać dawne grupy gwiazd. Obserwacje radiowe gazu i obserwacje w podczerwieni uzupełniają rejony zasłaniane pyłem. Każda metoda widzi inny wycinek. Obrazy Drogi Mlecznej z zewnątrz to rekonstrukcje, których szczegóły zmieniają się wraz z danymi.'
 ],'Znamy wiele cech naszej galaktyki, ale jej ładna ilustracja nie jest fotografią wykonaną z zewnątrz.',[
  ['Dlaczego radio pomaga przy obłokach?','Pył osłabia różne długości fal w różnym stopniu. Wiele sygnałów radiowych przechodzi przez rejony trudne dla światła widzialnego. Niektóre linie radiowe pozwalają też śledzić sam gaz i jego ruch. Nie oznacza to, że radio zawsze widzi wszystko bez przeszkód.'],
  ['Czy mapa Gai zawiera każdą gwiazdę?','Nie. Nawet ogromny zbiór obserwacji jest wyborem gwiazd dostatecznie widocznych dla instrumentu. Pył, jasność i odległość ograniczają dane. Badacze uwzględniają te braki, a nie traktują każdej ciemnej dziury na mapie jako obszaru bez gwiazd.']
 ],'Gaia_(sonda_kosmiczna)',9),
 topic('andromeda','Możliwa przyszłość: miliardy lat','Spotkanie z Andromedą nie jest przesądzone.','andromeda',[
  'Galaktyka Andromedy, czyli M31, leży około 2,5 miliona lat świetlnych od nas. Zbliżamy się do siebie. To nie sprzeczność z rozszerzaniem wszechświata: w związanym lokalnym układzie grawitacja i ruchy galaktyk mają duże znaczenie. Samo zbliżanie nie gwarantuje jednak czołowego trafienia — liczy się również ruch w bok.',
  'Starsze prognozy często przedstawiały zderzenie jako pewne za około 4–5 miliardów lat. Badanie z 2025 roku uwzględniające niepewności i wpływ innych galaktyk znalazło około 50% szans na połączenie w ciągu następnych 10 miliardów lat. To wynik konkretnego badania, nie niezmienne prawo. Możliwe jest również minięcie. Pokazujemy oba scenariusze.'
 ],'Andromeda się zbliża. Kiedy i czy połączymy się w jedną galaktykę, pozostaje niepewne.',[
    ['Co by się stało, gdyby doszło do połączenia?','Galaktyki zdeformowałyby się, tworząc długie ogony materii i zmieniając orbity. Gaz mógłby tworzyć nowe gwiazdy, ale również się ogrzewać. Po wielu przejściach mógłby powstać większy układ o innym kształcie. Bezpośrednie zderzenie Słońca z inną gwiazdą nadal byłoby mało prawdopodobne. Odstępy są tak wielkie, że galaktyczne spotkanie może obyć się bez żadnego bezpośredniego zderzenia gwiazd. Brak takich trafień nie oznacza braku skutków: grawitacja działa również na ogromną odległość.'],
  ['Dlaczego zmieniono wcześniejszą prognozę?','Drobna różnica ruchu poprzecznego narasta przez miliardy lat. Znaczenie mają też masy i wpływ Galaktyki Trójkąta oraz Wielkiego Obłoku Magellana. Liczy się cały układ, nie tylko dwa odległe środki. Dokładniejsze dane i uwzględnienie ich niepewności poszerzyły możliwe wyniki.'],
  ['Czy procent oznacza losowanie rzutu monetą w kosmosie?','Nie. Oznacza udział wyników w zbiorze modeli z różnymi danymi dopuszczonymi przez pomiary i przyjęte założenia. Prawdziwy układ ma jeden przebieg, którego nie znamy dostatecznie dokładnie. Nowe pomiary i modele mogą zmienić ocenę.']
 ],'Zderzenie_Galaktyki_Andromedy_z_Drogą_Mleczną',22,null,'galaxy-future')
];
export const questions=galaxyQuestions;
const frame=(title,date,text,mode)=>[title,date,text,'galaxy-'+mode];
export const stories={
 'galaxy-build':{title:'Jak powstaje nasza galaktyka?',subtitle:'9 animowanych kadrów · od małych składników do żywego dysku',frames:[
  frame('Nierówny początek','Młody wszechświat','Grawitacja wzmacnia zagęszczenia. Gaz zbiera się w rozległych skupiskach materii. Nie ma jeszcze gotowej Drogi Mlecznej.','assembly'),
  frame('Pierwsze małe układy','Ponad 13 miliardów lat temu','W zagęszczeniach rodzą się gwiazdy. Galaktyka będzie rosła z wielu składników, a nie jednego nagłego wybuchu.','assembly'),
  frame('Spotkania zmieniają układ','Długie miliardy lat','Mniejsze galaktyki łączą się. Gwiazdy zmieniają orbity, gaz oddziałuje, a po dawnych grupach pozostają ślady.','merger'),
  frame('Gaz zachowuje obrót','Ruch wokół środka','Materiał krąży. Zderzenia gazu osłabiają część nieuporządkowanych ruchów, a promieniowanie odprowadza ciepło.','flatten'),
  frame('Powstaje cienka warstwa','Osiadanie gazu','Gaz łatwiej osiada w dysku. Powstające gwiazdy dziedziczą jego ruch, a starsze grupy mogą pozostać poza cienką warstwą.','layers'),
  frame('Spirala nie jest wiatrakiem','Zbiorowy ruch','Grawitacja dysku i różne czasy obiegu sprzyjają spiralnym strukturom. Gwiazdy nie są na stałe przytwierdzone do ramion.','spiral'),
  frame('Materiał wraca do otoczenia','Kolejne pokolenia','Gwiazdy oddają część materii. Gaz wzbogaca się w składniki potrzebne później do budowania skalistych planet.','cycle'),
  frame('Powstaje nasz układ','Około 4,6 miliarda lat temu','Słońce i planety rodzą się z obłoku o wcześniejszej historii. Dzisiaj krążą w okolicy lokalnego ramienia.','address'),
  frame('Historia trwa nadal','Dzisiejsza Droga Mleczna','Gwiazdy obiegają centrum, nowe rodzą się w obłokach, a mniejsze galaktyki wciąż oddziałują z naszą. To nie jest ukończona nieruchoma konstrukcja.','satellites')]},
 'galaxy-future':{title:'Czy spotkamy Andromedę?',subtitle:'9 animowanych kadrów · dwie możliwości, nie przepowiednia',frames:[
  frame('Dwie wielkie sąsiadki','Grupa Lokalna','Droga Mleczna i Andromeda są odrębnymi galaktykami. Dzieli je około 2,5 miliona lat świetlnych.','andromeda'),
  frame('Zbliżanie to nie cały ruch','Ruch w bok też się liczy','Znamy ruch ku sobie, ale przyszłość zależy również od małego ruchu na niebie i od mas.','andromeda'),
  frame('Sąsiedzi zmieniają wynik','Więcej niż dwa ciała','Wielki Obłok Magellana i Galaktyka Trójkąta wpływają na układ. Nie wystarczy narysować dwóch prostych strzałek.','satellites'),
  frame('Rozważamy wiele modeli','Niepewne dane','Różne wartości zgodne z pomiarami prowadzą do różnych orbit. Linia na schemacie jest możliwością, nie obliczoną pewną trasą.','andromeda'),
  frame('Jedna możliwość: zbliżenie','Scenariusz połączenia','Galaktyki mogą mocno oddziaływać i przenikać. Zmieniają kształty i orbity gwiazd.','encounter'),
  frame('Gwiazdy zwykle się mijają','Ogromne odstępy','Mimo setek miliardów gwiazd możliwe jest spotkanie bez żadnego bezpośredniego trafienia gwiazdy w gwiazdę. Nie jest to gwarancja dla każdego układu. Grawitacja nadal silnie zmienia orbity.','encounter'),
  frame('Gaz może zareagować inaczej','Ściskanie i ogrzewanie','Oddziałujące obłoki mogą pobudzić narodziny gwiazd lub utracić warunki do nich. Długie ogony tworzy przebudowa orbit.','encounter'),
  frame('Druga możliwość: minięcie','Bez połączenia w tym okresie','W innych dopuszczonych modelach nie dochodzi do połączenia w kolejnych 10 miliardach lat. Układy nadal mogą na siebie wpływać.','andromeda'),
  frame('Odpowiedź pozostaje otwarta','Badanie z 2025 roku','Około połowy rozważanych wyników prowadziło do połączenia w ciągu 10 miliardów lat. Lepsze pomiary pomogą zawężać scenariusze.','andromeda')]}
};
