import {futureScenes} from './future-scenes.mjs';
import {futureQuestions} from './future-questions.mjs';
// Original beginner lesson; chronology and limits: docs/chapter-8-sources.md.
export const sources=[
 ['NASA · dzisiejszy Wszechświat','https://science.nasa.gov/exoplanets/what-is-the-universe/'],
 ['NASA · ciemna energia','https://science.nasa.gov/dark-energy/'],
 ['Berkeley Lab · wskazówki DESI, 2025','https://newscenter.lbl.gov/2025/03/19/new-desi-results-strengthen-hints-that-dark-energy-may-evolve/'],
 ['NASA · przyszłość Słońca','https://www.nasa.gov/directorates/smd/will-the-sun-ever-burn-out-we-asked-a-nasa-expert-episode-60/'],
 ['ESA · niepewna przyszłość Andromedy','https://www.esa.int/Space_in_Member_States/United_Kingdom/UK-backed_Gaia_mission_helps_rethink_the_Milky_Way_s_fate'],
 ['NASA · rodzaje i czas życia gwiazd','https://science.nasa.gov/universe/stars/types/'],
 ['Adams i Laughlin · daleka przyszłość obiektów','https://arxiv.org/abs/astro-ph/9701131'],
 ['OpenStax · entropia i dostępność energii','https://openstax.org/books/college-physics-2e/pages/15-6-entropy-and-the-second-law-of-thermodynamics-disorder-and-the-unavailability-of-energy'],
 ['OpenStax · modele przyszłości kosmosu','https://openstax.org/books/astronomy-2e/pages/29-2-a-model-of-the-universe'],
 ['Super-Kamiokande · poszukiwanie rozpadu protonu','https://www-sk.icrr.u-tokyo.ac.jp/en/sk/about/research'],
 ['NASA · promieniowanie i parowanie czarnych dziur','https://science.nasa.gov/universe/10-questions-you-might-have-about-black-holes/'],
 ['NASA · obliczenia temperatury i czasu parowania','https://www.nasa.gov/sites/default/files/atoms/files/black_hole_math.pdf'],
 ['CERN · pole Higgsa i trwałość próżni','https://home.cern/the-higgs-boson-ten-years-after-its-discovery/'],
 ['CERN Courier · granice wiedzy o próżni','https://cerncourier.com/what-can-you-do-with-380-million-higgs-bosons/'],
 ['NASA · długofalowa jasność Słońca','https://science.nasa.gov/big-idea-3-3-intermediate-level-guiding-question/'],
 ['NASA · przyszła utrata kontaktu z galaktykami','https://imagine.gsfc.nasa.gov/ask_astro/cosmology.html']
];
const topic=(id,date,title,text,takeaway,details,wiki,source,lab=null,story=null)=>({id,date,title,art:'future-'+id,caption:futureScenes[id].caption,text,takeaway,details,wiki,source,lab,story});
export const topics=[
 topic('teraz','Punkt wyjścia · dzisiaj','Jesteśmy dopiero w erze świecących gwiazd.',[
  'Wszechświat ma około 13,8 miliarda lat. Gwiazdy nadal powstają, inne kończą życie, galaktyki się zmieniają, a między dalekimi, niezwiązanymi układami przybywa przestrzeni. Dla człowieka to niewyobrażalny wiek. W porównaniu z czasami rozważanymi w tym rozdziale kosmos jest jednak bardzo młody.',
  'Najpierw podążymy za scenariuszem, w którym rozszerzanie trwa, a ciemna energia zachowuje się jak stała kosmologiczna. Gwiazdy stopniowo wykorzystują dostępne paliwo, a kosmos staje się coraz mniej aktywny. Na końcu otworzymy inne możliwe zakończenia. To rozgałęzienia, a nie kolejne wydarzenia po śmierci cieplnej. Nie istnieje potwierdzony kalendarz końca całego Wszechświata.'
 ],'Możemy obliczać przyszłość przy określonych założeniach. Nie możemy udawać, że znamy wszystkie przyszłe prawa i zdarzenia.',[
  ['Czy oglądamy już teraz jakieś ślady własnej przyszłości?','Tak. Obserwujemy czerwone olbrzymy, białe karły i galaktyki z małą liczbą nowych gwiazd. Porównujemy wiele obiektów na różnych etapach, a modele sprawdzamy z ich pomiarami. Nie oglądamy jednak przyszłej Ziemi ani fotografii końca kosmosu.'],
  ['Czy ten rozdział przewiduje los ludzi?','Nie. Znacznie łatwiej obliczać przemiany gwiazdy niż rozwój cywilizacji przez miliony lat. Daty dotyczą procesów fizycznych i modeli, bez założenia, że ktoś będzie tam osobiście patrzył.']
 ],'Ostateczny_los_Wszechświata',0,null,'future-lights'),
 topic('czas','Jak czytać następne daty','Milion, miliard i liczby z dziesiątkami zer.',[
  'W głównej osi wszystkie czasy liczymy od dzisiaj. Milion to tysiąc tysięcy, miliard to tysiąc milionów, a bilion to tysiąc miliardów. Zapis 10¹² oznacza jedynkę i dwanaście zer, czyli bilion. 10¹⁰⁰ oznacza jedynkę i sto zer — nie sto lat i nie sto razy dzisiejszy wiek kosmosu.',
  'Gdy przeskakujemy z 10¹² do 10¹³ lat, czas rośnie dziesięciokrotnie. Dlatego zwykła linijka nie zmieści całej podróży: początek wyglądałby jak jeden punkt. Poniżej każdy równy krok skali oznacza kolejne mnożenie przez dziesięć. Daty ogromnych epok są rzędami wielkości. Procesy zachodzą w szerokich przedziałach i częściowo równocześnie, a nie na sygnał wspólnego zegara.'
 ],'Równe odstępy na skali logarytmicznej oznaczają równe mnożniki czasu, nie równe liczby lat.',[
  ['Czemu nie pokazujemy zawsze całej liczby?','Długi ciąg zer utrudnia porównanie. Nazwa „bilion lat” albo zapis 10¹² lat przekazuje wielkość czytelniej. W kalkulatorach podajemy także porównanie z obecnym wiekiem Wszechświata.'],
  ['Czy data jest obietnicą konkretnego wydarzenia?','Nie. „Około 10¹⁴ lat” opisuje przybliżony kres zwykłej ery gwiazd w pewnych modelach. Nie oznacza, że ostatnia gwiazda zgaśnie dokładnie w sylwestra tego roku.']
 ],'Notacja_naukowa',6,'timeline'),
 topic('ekspansja','Dzisiaj i w dalszej przyszłości','Rośnie przestrzeń między kosmicznymi wyspami.',[
  'Wróćmy do rodzynek w rosnącym cieście. Jeżeli każdy odstęp ciasta zwiększy się o taki sam procent, dalekie rodzynki zwiększą dystans bardziej niż bliskie. Tak opisujemy średnią ekspansję: przy tym samym tempie wzrostu większa odległość daje większą szybkość oddalania. Galaktyki nie muszą w tym celu lecieć przez otoczenie jak odłamki bomby.',
  'Nie wszystko się jednak rozciąga. Atomy są związane oddziaływaniami, planety i gwiazdy grawitacją, a wiele galaktyk wspólnym przyciąganiem. W zwykłym scenariuszu dalszej ekspansji Ziemia nie puchnie razem z przestrzenią. Przyspieszanie dotyczy zmian dużej skali. Szybkość oddalania bardzo dalekich obiektów może przekraczać prędkość światła jako zmiana kosmologicznej odległości; żaden pobliski sygnał nie wyprzedza wtedy światła.'
 ],'Dalekie, niezwiązane obszary mogą oddalać się coraz szybciej, podczas gdy lokalne układy pozostają razem.',[
  ['Czy rozszerzanie musi mieć środek?','Nie ma wyróżnionego środka w jednorodnym modelu. Z każdej rodzynki widać podobny wzrost odległości. Piekarnik i brzeg ciasta nie są częścią porównania przenoszoną do prawdziwego Wszechświata.'],
  ['Czy Andromeda może się zbliżać mimo ekspansji?','Tak. Jej ruch względem nas zależy silnie od lokalnej grawitacji. Opis średniego rozszerzania odległego kosmosu nie nakazuje każdej pojedynczej galaktyce oddalania od Ziemi.']
 ],'Rozszerzanie_się_Wszechświata',1,'expansion'),
 topic('ciemna-energia','Założenie, które zmienia zakończenie','Czym jest ciemna energia — i czego nie wiemy?',[
  'Odległości galaktyk, ich światło i inne pomiary wskazują, że rozszerzanie w późnym kosmosie przyspiesza. Ciemna energia jest nazwą składnika używanego do opisania tego zachowania. Nie jest paliwem wewnątrz gwiazd ani ciemną materią, której obecność wnioskujemy głównie z przyciągania.',
  'Najprostszy model przyjmuje stałą kosmologiczną: jej gęstość energii nie maleje, gdy przybywa przestrzeni. To nie znaczy, że w nowej objętości nie ma już nic do opisania, ani że możemy zbudować z niej bezpłatny silnik. Pomiary DESI połączone z innymi danymi dały wskazówki możliwej zmienności. Nie ustanowiły pewnego rozstrzygnięcia. Przedłużanie dzisiejszego modelu przez niewyobrażalny czas jest założeniem, które trzeba podawać otwarcie.'
 ],'Przyszłość zależy od natury ciemnej energii. Wciąż ją badamy.',[
  ['Czy słowo „stała” oznacza, że tempo oddalania każdej galaktyki jest stałe?','Nie. Gęstość tego składnika może być stała, a dystans i jego przyrost nadal rosnąć. Również parametr opisujący procentowy wzrost przestrzeni zmienia się, zanim kosmos zdominuje stała kosmologiczna.'],
  ['Co może zmienić nasz obraz przyszłości?','Dokładniejsze pomiary odległości i wzrostu struktur mogą rozróżnić modele ciemnej energii lub wskazać potrzebę zmiany opisu grawitacji. Pojedyncza wskazówka statystyczna nie wybiera automatycznie Wielkiego Rozdarcia ani Wielkiego Kolapsu.']
 ],'Ciemna_energia',2),
 topic('entropia','Zasada działająca przez całą podróż','Energia nie znika. Dlaczego więc coś wygasa?',[
  'Ciepła herbata w chłodnym pokoju stygnie. Energia przepływa do otoczenia; nie musi zniknąć, żeby coraz trudniej było ją wykorzystać. Silnik cieplny potrzebuje różnicy temperatur, tak jak koło wodne różnicy poziomów. Po wyrównaniu poziomów sama obecność wody nie wystarcza do dalszego napędzania koła.',
  'Entropia opisuje, ile mikroskopowych sposobów rozłożenia składników odpowiada danemu stanowi. W zwykłych samorzutnych przemianach łączna entropia układu i otoczenia nie maleje. Energia może być coraz bardziej rozproszona, z mniejszą możliwością wykonywania pracy, czyli wywoływania uporządkowanych zmian. Grawitacja dodaje ważny niuans: zbieranie materii w gwiazdy może zwiększać łączną entropię przez ogrzewanie i wypromieniowanie energii. Samo hasło „wszystko robi się równe” nie opisuje całej historii.'
 ],'Do podtrzymywania procesów liczy się dostępna różnica i źródło energii, a nie tylko obecność energii w ogóle.',[
  ['Czy lodówka albo rosnący organizm łamie tę zasadę?','Nie. Lokalnie można tworzyć bardziej uporządkowany stan, oddając ciepło i zwiększając entropię otoczenia. Lodówka potrzebuje zasilania; życie także korzysta ze źródeł dostępnej energii.'],
  ['Czy energia całego rozszerzającego się kosmosu ma prosty licznik?','Nie. W zmiennej czasoprzestrzeni nie zawsze da się zdefiniować jedną globalną zachowaną sumę jak w zamkniętym pudełku w laboratorium. Lokalne bilanse energii nadal działają. Osłabienie rozciąganego światła nie wymaga wskazania konkretnego odbiorcy każdej utraconej porcji energii.']
 ],'Entropia',7,'heat'),
 topic('bliska-przyszlosc','Najbliższe tysiące i miliony lat','Niebo zmieni się długo przed końcem gwiazd.',[
  'Gwiazdy mają własne ruchy. Z czasem kształty gwiazdozbiorów przestaną przypominać dzisiejsze rysunki, bo to układy widziane z naszej perspektywy, a nie sztywne figury w przestrzeni. Masywne gwiazdy kończą życie znacznie wcześniej niż małe. Nowe gwiazdy mogą nadal zapalać się w obłokach gazu.',
  'Nie znamy dnia najbliższej supernowej widocznej na naszym niebie. Nawet przy znanej późnej fazie gwiazdy dokładna chwila zapadnięcia pozostaje trudna do wyznaczenia. Światło każdego wydarzenia dotrze z opóźnieniem: przy obiekcie odległym o kilkaset lat świetlnych oglądamy historię sprzed kilkuset lat. Dzisiejsza data wybuchu w miejscu gwiazdy i dzień zobaczenia go na Ziemi to dwa różne pojęcia.'
 ],'Kosmos zmienia się stale, a nasze niebo pokazuje zdarzenia z różnych chwil przeszłości.',[
  ['Czy wszystkie punkty gwiazdozbioru są blisko siebie?','Zwykle nie. Podobny kierunek na niebie może łączyć obiekty o bardzo różnych odległościach. Zmiana perspektywy i własny ruch zmieniają pozorny rysunek.'],
  ['Czy bliska przyszłość oznacza, że Słońce zaraz wybuchnie?','Nie. Słońce ma przed sobą jeszcze miliardy lat i nie zakończy życia supernową. Krótszy czas życia bardzo masywnych gwiazd nie jest zegarem dla wszystkich pozostałych.']
 ],'Ruch_własny',5),
 topic('ziemia','Rząd miliarda lat · zależy od modelu','Warunki na Ziemi pogorszą się przed śmiercią Słońca.',[
  'Słońce powoli zwiększa jasność. W jądrze zmienia się skład, warunki równowagi i tempo wytwarzania energii. To nie tylko problem odległego czerwonego olbrzyma. Więcej dopływającej energii zmieni obieg wody, skał i dwutlenku węgla na Ziemi, a w dostatecznie gorącym świecie oceany nie utrzymają się jak dzisiaj.',
  'W skali około miliarda do kilku miliardów lat modele przewidują bardzo duże ograniczenia dla znanego życia powierzchniowego. Dokładna kolejność zależy od atmosfery, chmur, geologii i odpowiedzi życia i jego otoczenia. Nie podajemy jednej daty ostatniego organizmu. Ta naturalna, daleka przyszłość nie jest wyjaśnieniem współczesnego szybkiego ocieplenia ani powodem, by traktować dzisiejsze warunki jako obojętne.'
 ],'Ziemia może utracić dzisiejsze warunki znacznie wcześniej, niż Słońce stanie się olbrzymem.',[
  ['Dlaczego jaśniejsze Słońce zmienia wodę i atmosferę razem?','Temperatura wpływa na parowanie, para wodna na zatrzymywanie ciepła, a skały i życie na skład gazów. Te sprzężone procesy mogą wzmacniać lub opóźniać zmiany. Nie wystarczy zwiększyć temperaturę globu o stałą liczbę stopni co rok.'],
  ['Czy wystarczy przesunąć Ziemię dalej?','To nie jest prognoza ani opracowany plan. Zmiana orbity całej planety wymagałaby ogromnych zmian energii i nie rozwiązywałaby automatycznie wszystkich problemów środowiska. Rozdział opisuje naturalną ewolucję.']
 ],'Oś_czasu_dalekiej_przyszłości',14),
 topic('slonce','Około 5–8 miliardów lat · szeroki przedział','Słońce rozrośnie się, lecz nie wybuchnie supernową.',[
  'Gdy w centrum zabraknie wodoru dostępnego dla dotychczasowych reakcji, jądro zacznie się kurczyć, a warstwy zewnętrzne rozdymać. Wodór może reagować w powłoce wokół środka. Później uruchomi się synteza helu. Słońce przejdzie przez etapy olbrzyma, z coraz większą i chłodniejszą powierzchnią, choć jego całkowita jasność będzie dużo większa.',
  'Najbliższe planety czeka zniszczenie; dokładny los samej Ziemi zależy od konkurencji rozszerzania się orbity przy utracie masy Słońca i hamowania przez oddziaływania z olbrzymem. Jej dzisiejsze środowisko i tak nie przetrwa. W późnej fazie Słońce odda dużą część otoczki. Nie ma masy potrzebnej do zwykłego zapadnięcia w gwiazdę neutronową lub czarną dziurę.'
 ],'Przyszłość Słońca to olbrzym, utrata otoczki i biały karzeł, a nie supernowa.',[
  ['Czemu powierzchnia chłodnieje, skoro gwiazda świeci mocniej?','Promieniuje ze znacznie większej powierzchni. Duży, chłodniejszy glob może wysyłać łącznie więcej energii niż mały gorętszy. Czerwień olbrzyma nie oznacza zimnego i bezpiecznego sąsiedztwa.'],
  ['Czy olbrzym jest jednolitą kulą jak nadmuchany balon?','Nie. Ma gęsty środek, powłoki reakcji i rozległą bardzo rzadką otoczkę. Przekrój pokazuje te części umownie; jasny środek nie jest osobnym gotowym białym karłem czekającym w pustym wnętrzu.']
 ],'Czerwony_olbrzym',3),
 topic('andromeda','Równolegle · najbliższe około 10 miliardów lat','Dwie galaktyki, kilka możliwych dróg.',[
  'Andromeda zbliża się do Drogi Mlecznej, lecz to nie wystarcza do dokładnego przepowiedzenia spotkania. Znaczenie mają ruch na boki, masy oraz przyciąganie innych galaktyk, w tym Wielkiego Obłoku Magellana i Galaktyki Trójkąta. Badanie przedstawione w 2025 roku dawało około 50% szans połączenia w ciągu następnych 10 miliardów lat. To wynik określonej analizy z niepewnościami, a nie niezmienne prawo ani pewny termin.',
  'Jeśli dojdzie do bliskich przejść, grawitacja przebuduje tory gwiazd i kształty galaktyk. Gwiazdy zajmują bardzo małą część ich objętości, więc zderzenie galaktyk nie przypomina zderzenia dwóch pełnych kamieni. Gaz może się ściskać i pobudzać narodziny gwiazd. Część scenariuszy prowadzi do wspólnej galaktyki, inne do długiego tańca bez szybkiego połączenia. Ten przedział nakłada się na przemiany Słońca.'
 ],'Spotkanie galaktyk jest możliwe, ale jego szczegółów i terminu nie znamy na pewno.',[
  ['Czy wszystkie gwiazdy uderzą wtedy w inne?','Nie. Odstępy są ogromne względem rozmiarów gwiazd. Bezpośrednie kolizje są rzadkie, choć oddziaływanie grawitacyjne może zmieniać orbity bez żadnego fizycznego zderzenia.'],
  ['Czy ekspansja rozerwie już teraz naszą Grupę Lokalną?','Nie wynika to ze standardowego scenariusza stałej ciemnej energii. Lokalna grawitacja może utrzymywać związane układy mimo rosnących odległości do znacznie dalszych galaktyk.']
 ],'Zderzenie_Galaktyki_Andromedy_z_Drogą_Mleczną',4),
 topic('bialy-karzel','Po etapach olbrzyma · miliardy lat od dzisiaj','Po Słońcu zostanie gorący, mały środek.',[
  'Po odrzuceniu otoczki pozostanie biały karzeł, mniej więcej rozmiaru Ziemi, lecz o znacznej części dzisiejszej masy Słońca. Jego wnętrze będzie głównie węglowo-tlenowe. Nie będzie zwykłej syntezy wodoru podtrzymującej świecenie. Początkowo bardzo gorąca pozostałość będzie oddawała przechowane ciepło.',
  'Przed dalszym ściskaniem podtrzymuje ją głównie ciśnienie zdegenerowanych elektronów: elektrony nie mogą wszystkie zajmować tych samych stanów kwantowych, a ściskanie wymusza ich coraz większe pędy. Dlatego utrata ciepła nie powoduje natychmiastowego zapadnięcia. Samotny biały karzeł w tych warunkach stygnie. Dostawa materii lub połączenie z innym obiektem mogłyby zmienić jego los; nie każdy karzeł ma identyczną przyszłość.'
 ],'Gwiazda może przestać wytwarzać nowe paliwowe ciepło, a mimo to długo pozostać stabilną pozostałością.',[
  ['Czy mgławica planetarna zamieni się w planety?','Ta historyczna nazwa dotyczy świecącego gazu odrzuconego przez gwiazdę. Gaz rozproszy się i wymiesza z otoczeniem; nie jest gotowym nowym układem planet.'],
  ['Czy biały karzeł staje się czarny od razu?','Nie. Stygnięcie trwa ogromnie długo. Czarny karzeł jest nazwą hipotetycznej bardzo chłodnej pozostałości; Wszechświat jest obecnie za młody, aby takie zwykłe obiekty zdążyły powstać.']
 ],'Biały_karzeł',5),
 topic('wyspy','Rząd setek miliardów lat · jeśli przyspieszanie trwa','Odległe galaktyki znikają nam z kontaktu.',[
  'Przy trwałej ekspansji ze stałą kosmologiczną niezwiązane galaktyki będą coraz dalsze. Nowe sygnały z części z nich już nie zdążą do nas dotrzeć, choć dziś oglądamy ich dawne światło. Tak działa kosmologiczny horyzont zdarzeń: jest granicą przyszłego kontaktu w określonym modelu, a nie materialną ścianą.',
  'Obraz nie gaśnie jak wyłączona lampka przy przekroczeniu narysowanego okręgu. Docierające światło jest coraz bardziej rozciągnięte i słabsze; obserwacja staje się praktycznie niemożliwa. Lokalne, grawitacyjnie związane otoczenie pozostanie kosmiczną wyspą. Zniknięcie odległego obiektu z możliwości obserwacji nie oznacza jego fizycznego unicestwienia ani kurczenia całego Wszechświata.'
 ],'Obiekt może nadal istnieć, a my możemy stracić możliwość wymiany z nim nowych sygnałów.',[
  ['Czy to ten sam horyzont co granica obserwowalnego Wszechświata?','Nie. Granica tego, skąd światło zdążyło do nas przyjść od początku kosmicznej historii, i granica tego, skąd jeszcze kiedyś otrzymamy nowy sygnał, to różne pytania. Nie należy zamieniać ich nazw ani rozmiarów.'],
  ['Czy zobaczymy uciekającą galaktykę łamiącą lokalny limit światła?','Nie. Zmiana kosmologicznego dystansu może być większa od c, ale każde światło przechodzi obok pobliskiego obserwatora z c. To geometria całej drogi, a nie lokalny wyścig rakiety z fotonem.']
 ],'Horyzont_zdarzeń',15),
 topic('cmb','Coraz dalsza przyszłość ekspansji','Stare światło rozciąga się i chłodnieje.',[
  'Mikrofalowe promieniowanie tła, czyli CMB, jest pozostałością wczesnego gorącego kosmosu. Dziś ma temperaturę około 2,725 kelwina, zaledwie kilka stopni ponad zerem absolutnym. Kelvin to jednostka temperatury, której zero wyznacza dolną granicę temperatury termodynamicznej. Nie jest to temperatura powierzchni każdej gwiazdy i planety.',
  'Wraz ze wzrostem skali przestrzeni fale tego promieniowania wydłużają się, energia pojedynczego fotonu maleje, a temperatura tła spada. Dwa razy większa skala oznacza w tym opisie dwa razy niższą temperaturę CMB. W bardzo dalekiej przyszłości wykrywanie śladów dawnego gorącego etapu stanie się znacznie trudniejsze. Nie da się po prostu wziąć dzisiejszej mapy i zakładać, że każdy przyszły astronom zobaczy ją tak samo.'
 ],'Chłodzenie tła oznacza rozciąganie dawnego promieniowania, a nie nagłe ochłodzenie wszystkich obiektów do jednej temperatury.',[
  ['Czy foton musi po drodze zderzać się z gazem, aby tracić energię?','Nie przy kosmologicznym przesunięciu ku czerwieni. W rozszerzającej się czasoprzestrzeni porównanie częstotliwości przy emisji i odbiorze daje zmianę także bez takiego zderzenia.'],
  ['Czy zero absolutne zostanie osiągnięte w oznaczonym roku?','Nie ma takiej prognozy. Rozszerzające się tło może zbliżać się do bardzo niskich temperatur. Przy stałej kosmologicznej pojawia się też teoretyczne tło związane z kosmologicznym horyzontem, więc hasło „wszędzie dokładnie zero” byłoby mylące.']
 ],'Mikrofalowe_promieniowanie_tła',8),
 topic('czerwone-karly','Biliony lat · około 10¹²–10¹³','Najmniejsze prawdziwe gwiazdy świecą najdłużej.',[
  'Czerwony karzeł ma mniej masy niż Słońce i znacznie mniejszą jasność. Nie wygrywa zapasem paliwa, lecz oszczędnym wykorzystaniem i, w najmniejszych gwiazdach, sprawnym mieszaniem wnętrza. Może korzystać z dużej części wodoru zamiast szybko zużyć tylko wybrany środek. Jego życie może trwać biliony lat, dłużej niż dotychczasowy wiek kosmosu.',
  'Modele najlżejszych gwiazd przewidują późniejsze ogrzanie powierzchni i fazę nazywaną błękitnym karłem, a potem pozostałość białego karła. Nie wszystkie małomasywne gwiazdy mają identyczną ścieżkę. Tych najdalszych etapów nie obserwujemy jeszcze bezpośrednio, bo nie miały czasu zajść. Brązowy karzeł to inna kategoria: za mało masy na trwałą zwykłą syntezę wodoru.'
 ],'Mała masa i niska jasność mogą dawać nieporównanie dłuższe życie niż Słońcu.',[
  ['Czy czerwone karły są zimne?','Nie. Ich powierzchnie mają tysiące kelwinów. „Chłodniejszy” oznacza porównanie z innymi gwiazdami, a nie bezpieczny do dotknięcia glob.'],
  ['Czy wszystkie kończą jako czerwone olbrzymy?','Nie. Najmniejsze modele nie przechodzą słonecznej ścieżki olbrzyma. Zmiana struktury i sposobu zużywania paliwa ma znaczenie; sam wspólny czerwony kolor nie wyznacza całego życia.']
 ],'Czerwony_karzeł',5),
 topic('ostatnie-gwiazdy','Około 10¹⁴ lat · kres zwykłej ery gwiazd','Dlaczego nie można bez końca robić nowych gwiazd?',[
  'Gwiazda potrzebuje gazu, który potrafi się zagęścić i ochłodzić do warunków umożliwiających zapadanie obłoku. Materiał wraca z umierających gwiazd, lecz nie w całości. Część zostaje uwięziona w pozostałościach, część jest wyrzucana z galaktyk lub pozostaje zbyt gorąca i rzadka. Zasoby łatwo dostępnego zimnego gazu maleją.',
  'W klasycznym obrazie dalekiej przyszłości około 10¹⁴ lat kończy się zwykła era masowego tworzenia i świecenia gwiazd. To przybliżony rząd czasu, nie ostatni błysk w każdym zakątku. Rzadkie połączenia obiektów mogą jeszcze wzniecić nowe źródło reakcji. Umierające gwiazdy wzbogacają gaz, lecz nie oddają całego materiału jako niezmienionego wodoru gotowego na identyczny następny cykl.'
 ],'Kosmiczny recykling działa, lecz nie jest idealnym obiegiem bez strat dostępnego paliwa.',[
  ['Czy wszystkie atomy wodoru zostaną zużyte?','Niekoniecznie. Część pozostanie zbyt rozproszona lub w miejscach, w których nie zbierze się w nową gwiazdę. Brak dostępnego paliwa w odpowiednich warunkach to coś innego niż brak każdego atomu danego pierwiastka.'],
  ['Czemu supernowe nie przedłużą tej ery w nieskończoność?','Mogą ściskać gaz i dostarczać pierwiastki, ale masywne gwiazdy też muszą najpierw powstać. Po zaniku zwykłego tworzenia gwiazd nie ma niewyczerpanego źródła kolejnych supernowych.']
 ],'Powstawanie_gwiazd',6),
 topic('pozostalosci','Po erze zwykłych gwiazd','Kosmos nie robi się pusty, gdy kończy się paliwo.',[
  'Pozostają białe karły, gwiazdy neutronowe, brązowe karły, planety i czarne dziury. Większość nie świeci jak zwykła gwiazda z działającą syntezą wodoru, lecz nadal ma masę i oddziałuje grawitacyjnie. Wygasający biały karzeł może przechodzić ku stanowi nazywanemu czarnym karłem. To model odległej przyszłości, a nie osobny rodzaj czarnej dziury.',
  'Stabilność nie zawsze pochodzi od wysokiej temperatury. Białe karły podtrzymuje głównie kwantowe ciśnienie elektronów; w gwiazdach neutronowych znaczenie mają własności bardzo gęstej materii i oddziaływania jądrowe. Gdy masa przekroczy granicę podparcia, sam brak paliwa nie uratuje obiektu. Ale samotna, dostatecznie lekka pozostałość nie musi zapadać się tylko dlatego, że powoli stygnie.'
 ],'Brak świecenia nie oznacza braku materii, grawitacji ani wszystkich procesów.',[
  ['Czy „czarny karzeł” i „czarna dziura” oznaczają to samo?','Nie. Czarny karzeł byłby chłodną materialną pozostałością białego karła. Czarna dziura ma horyzont zdarzeń, z którego wnętrza sygnał nie może wrócić na zewnątrz.'],
  ['Czy planety natychmiast tracą orbitę po zgaśnięciu gwiazdy?','Nie. Samo zmniejszenie jasności nie wyłącza grawitacji. Wcześniejsza utrata masy, bliskie spotkania i długotrwałe oddziaływania mogą zmieniać orbity, ale zgaszona pozostałość nadal przyciąga.']
 ],'Ewolucja_gwiazd',6),
 topic('orbity','Bardzo długo po erze gwiazd · bez jednej daty','Wielki, powolny bilard grawitacyjny.',[
  'Bliskie przejścia obiektów mogą wymieniać energię ich ruchu. Jeden przyspiesza i odlatuje z układu, drugi pozostaje mocniej związany. Nie potrzeba fizycznego uderzenia: działa wzajemna grawitacja. Przez niewyobrażalnie długi czas może to rozpraszać część dawnych skupisk i kierować część materii do ich środków.',
  'Nie znaczy to, że centralna czarna dziura obowiązkowo połknie wszystko. Dużo materii może zostać wyrzucone, a wiele orbit nie prowadzi prosto do horyzontu. Szczegóły zależą od gęstości, mas, układów podwójnych i długiego rozwoju galaktyki. Zakresy typu 10¹⁵–10²⁰ lat są przykładami skal modelowych dla różnych procesów, nie uniwersalnym terminem rozpadu każdej galaktyki.'
 ],'Grawitacja może zmieniać los układu bez zderzeń i bez silników, wymieniając energię ruchu jego części.',[
  ['Czy obiekt dostaje energię z niczego?','Nie. Zyskuje kosztem zmiany ruchu i związania innych składników. Cały układ ma wspólny bilans; pojedynczy obiekt nie jest izolowany.'],
  ['Czy wyrzucona planeta przestaje istnieć?','Nie. Może samotnie przemierzać przestrzeń, stygnąć i nadal mieć masę. Utrata miejsca w galaktyce nie jest automatycznym rozpadem atomów.']
 ],'Grawitacja',6),
 topic('ostatnie-blyski','Rzadkie zdarzenia po końcu zwykłej ery','Wygasanie nie wyklucza pojedynczego nowego światła.',[
  'Dwa brązowe karły mogą się połączyć. Jeśli końcowy obiekt ma odpowiednią masę i warunki, może rozpocząć trwałą syntezę wodoru. Inne połączenia zwartych pozostałości mogą wywołać krótkie, gwałtowne zdarzenia. To wyjątki na tle coraz mniej aktywnego kosmosu, a nie powrót całej dawnej ery tworzenia gwiazd.',
  'Szanse i terminy zależą od tego, ile obiektów pozostało blisko siebie. W rozrzedzanym otoczeniu spotkania stają się trudniejsze. Nie przypisujemy ostatniemu błyskowi konkretnego roku ani miejsca. Pokazujemy mechanizm: materiał i energia mogą nadal lokalnie skupić się, chociaż ogólny trend prowadzi ku mniejszej aktywności.'
 ],'Koniec epoki to koniec powszechnego procesu, a nie dowód, że już nigdy nic lokalnie nie rozbłyśnie.',[
  ['Czy dwa dowolne chłodne globy zrobią nową gwiazdę?','Nie. Potrzebne są odpowiednia końcowa masa, skład i warunki wewnętrzne. Zderzenie małych skalistych planet samo nie zapewnia długotrwałej gwiezdnej syntezy wodoru.'],
  ['Czy takie zdarzenie łamie wzrost entropii?','Nie. Lokalna koncentracja materii może uwalniać energię i zwiększać entropię otoczenia. Świecący wyjątek nie odwraca całego kosmicznego bilansu.']
 ],'Brązowy_karzeł',6),
 topic('protony','Rozgałęzienie · nie znamy czasu ani pewności','Czy budulec atomów jest wieczny?',[
  'Proton jest dodatnio naładowanym składnikiem jądra atomowego. Niektóre rozszerzenia obecnej teorii cząstek przewidują, że mógłby po ogromnym czasie przekształcić się w lżejsze produkty. Taki rozpad nie jest potwierdzony. Nie wolno wpisywać na osi pewnego roku, w którym wszystkie protony znikną.',
  'Detektory takie jak Super-Kamiokande obserwują wielką liczbę cząstek, szukając charakterystycznych sygnałów. Brak wykrycia pozwala ustalać dolne granice średniego czasu życia dla badanych sposobów rozpadu, rzędu ponad 10³⁴ lat w wybranych kanałach. To nie zmierzony czas życia każdego protonu. Jeśli rozpad zachodzi, zmieni daleką przyszłość zwykłej materii; jeśli nie, chłodne pozostałości mogą utrzymywać się znacznie dłużej.'
 ],'Hipotetyczny rozpad protonu rozdziela scenariusze. Nie jest obserwowanym zegarem końca materii.',[
  ['Jak badać coś, co może trwać dłużej niż wiek kosmosu?','Obserwujemy bardzo wiele kandydatów naraz. Nawet rzadki proces miałby pewną szansę zajść w wielkiej próbce. Brak zdarzeń ogranicza prawdopodobieństwo, ale nie dowodzi absolutnej wieczności.'],
  ['Czy wszystkie protony rozpadłyby się jednocześnie?','Nie. Taki proces byłby losowy, z pewnym średnim czasem życia. Średnia nie oznacza, że cząstki czekają do wspólnego terminu i naraz znikają. Produkty rozpadu także niosłyby energię.']
 ],'Rozpad_protonu',9),
 topic('czarne-dziury','Gdy słabną inne źródła światła','Czarne dziury nie są kosmicznymi odkurzaczami.',[
  'Czarna dziura może rosnąć przez pochłanianie materii i łączenie z inną. Materiał na orbicie nie musi jednak w nią spaść. Żeby przenieść się dużo bliżej, zwykle musi przekazać część ruchu i energii otoczeniu. Jasny dysk akrecyjny jest gorącym materiałem poza horyzontem, a nie świecącą powierzchnią wnętrza czarnej dziury.',
  'Kiedy zabraknie dopływu, dysk może zgasnąć. Sama czarna dziura pozostaje. W dalekiej przyszłości ważna staje się prognoza Hawkinga: nawet bez dysku powinna bardzo słabo emitować. Dzisiejsze obrazy EHT pokazują promieniujące otoczenie i cień, nie fotografię takiego parowania. Te dwie rzeczy trzeba rozróżniać.'
 ],'Gasnący dysk i utrata masy przez promieniowanie Hawkinga są różnymi procesami.',[
  ['Czy cała materia musi kiedyś trafić do czarnych dziur?','Nie mamy takiego ogólnego wniosku. Materia może pozostać na orbitach lub zostać wyrzucona. Związanie grawitacyjne nie jest tym samym co tor kończący się wewnątrz horyzontu.'],
  ['Czy masa znika, kiedy dwie czarne dziury się łączą?','Część energii układu może odejść w falach grawitacyjnych. Końcowa masa jest wtedy mniejsza od sumy odpowiednich mas początkowych. Energia fali nie jest zniknięciem bez śladu.']
 ],'Czarna_dziura',10),
 topic('hawking','Bardzo daleka przyszłość · przewidywanie kwantowe','Większa czarna dziura jest chłodniejsza.',[
  'Teoria pól kwantowych w zakrzywionej czasoprzestrzeni przewiduje promieniowanie Hawkinga. W prostym modelu nierotującej, nienaładowanej czarnej dziury temperatura maleje, gdy rośnie masa. Dla masy Słońca jest to około 0,000000062 kelwina. To znacznie mniej niż dzisiejsze 2,725 kelwina tła mikrofalowego.',
  'Jeżeli czarna dziura pochłania z otoczenia więcej energii niż wysyła, nie traci masy netto przez ten bilans. Dopiero dostatecznie chłodne i puste otoczenie pozwala, by emisja przeważyła. Nie wykryliśmy bezpośrednio promieniowania Hawkinga od astrofizycznej czarnej dziury. Obraz par cząstek wyskakujących obok horyzontu jest pomocniczym skrótem, a nie dokładnym filmem mechanizmu.'
 ],'Przewidywana emisja jest czymś innym niż ucieczka zwykłej cząstki ze środka horyzontu.',[
  ['Jak energia może wyjść, skoro nic nie wraca zza horyzontu?','Obliczenie dotyczy pól i geometrii otoczenia, nie promienia wysłanego z wnętrza. Emisja zmniejsza energię i masę czarnej dziury. Nie pozwala wysłać zwykłego sygnału z jej środka.'],
  ['Czy mniejsza czarna dziura paruje wolniej, bo ma mniej powierzchni?','W tym modelu jest gorętsza i tempo utraty masy rośnie przy malejącej masie. Sama powierzchnia nie wystarcza do wnioskowania: temperatura zmienia się bardzo silnie.']
 ],'Promieniowanie_Hawkinga',11,'hawking'),
 topic('parowanie','Około 10⁶⁷–10¹⁰⁰ lat i dalej · zależy od masy','Czas parowania rośnie niezwykle szybko.',[
  'W idealnym obliczeniu bez dopływu materii czas parowania rośnie jak trzecia potęga masy. Dwa razy większa masa daje około osiem razy dłuższy czas. Czarna dziura o masie Słońca ma skalę około 2 × 10⁶⁷ lat, a obiekt o miliardzie takich mas — około 2 × 10⁹⁴ lat. Rzeczywiste czarne dziury po gwiazdach mają zwykle więcej niż jedną masę Słońca.',
  'Dla bardzo wielkich mas w rozważaniach pojawiają się skale bliskie 10¹⁰⁰ lat lub większe. Nie jest to ustalona data końca Wszechświata ani jeden termin dla wszystkich czarnych dziur. Obrót, dostępne rodzaje emitowanych cząstek, wzrost i otoczenie zmieniają szczegóły. Kalkulator pokazuje standardowe uproszczenie i zależności, a nie dokładną przyszłość wybranego obiektu.'
 ],'Dziesięć razy większa masa oznacza w prostym modelu około tysiąc razy dłuższe parowanie.',[
  ['Czy 10¹⁰⁰ lat oznacza sto razy dłużej niż 10⁶⁷?','Nie. Stosunek wynosi 10³³, czyli jedynkę z trzydziestoma trzema zerami. Mała różnica w zapisie wykładnika może oznaczać gigantyczną różnicę czasu.'],
  ['Czy trzeba doliczyć czas oczekiwania na chłodne otoczenie?','Dla konkretnej historii tak, tak samo jak wcześniejsze zasilanie i połączenia. W izolowanym modelu kalkulatora zaczynamy z podaną masą i pomijamy dopływ. To jawne założenie, nie pełen kosmiczny zegar.']
 ],'Promieniowanie_Hawkinga',11),
 topic('koniec-parowania','Najmniejsze masy · granica dzisiejszego opisu','Ostatniej chwili czarnej dziury jeszcze nie znamy.',[
  'W miarę utraty masy przewidywana temperatura rośnie, a proces przyspiesza. Nie wolno jednak bez końca przedłużać prostego wzoru aż do dokładnego zera. Przy skrajnie małych skalach potrzebujemy teorii łączącej kwanty i grawitację. Nie mamy jeszcze sprawdzonego kompletnego opisu takiego końca.',
  'Rozważa się pełne wyparowanie, pozostałości i różne rozwiązania problemu informacji, czyli pytania o to, jak opis początkowego stanu jest zachowany w końcowych produktach. Nie ma fotografii ostatniego rozbłysku wielkiej astrofizycznej czarnej dziury ani pewnego potwierdzenia jednej wersji. Na animacji ostatni obszar pozostawiamy jako obszar niepewności, zamiast przedstawiać wymyślony wybuch jako fakt.'
 ],'Dobrze określony model przy dużej masie nie daje automatycznie pewności ostatniej mikroskopowej chwili.',[
  ['Czy nieznany finał oznacza, że całe przewidywanie nie ma sensu?','Nie. Teoria może trafnie opisywać szeroki zakres, a przestać wystarczać na jego granicy. Oddzielamy przewidywaną powolną emisję od nieustalonego końca.'],
  ['Czy potrafimy odzyskać człowieka lub książkę z promieniowania?','Nie. Problem informacji jest pytaniem o podstawowy opis stanów fizycznych, a nie gotową metodą odtwarzania zniszczonych przedmiotów.']
 ],'Czarna_dziura',10),
 topic('wielki-chlod','Scenariusz dalszej ekspansji · bez jednej końcowej daty','Śmierć cieplna nie jest ostatnim wybuchem.',[
  'Gdy zgasną zwykłe gwiazdy, a dostępne źródła energii będą coraz rzadsze, Wszechświat może zmierzać ku stanowi z bardzo małą możliwością wykonywania pracy. Nazywamy to śmiercią cieplną lub Wielkim Chłodem. Chodzi o zanik użytecznych różnic i źródeł podtrzymujących złożone procesy, a nie nagły spadek każdej temperatury do dokładnego zera.',
  'W takim scenariuszu przestrzeń może nadal istnieć i rozszerzać się bez końca. Pozostające składniki zależą między innymi od trwałości protonu, ciemnej materii i końca czarnych dziur. Nie ma koniecznie jednej ostatniej sekundy, po której znika czas. To bardzo dalekie przedłużenie założeń, a nie zaobserwowany stan przyszłości.'
 ],'„Koniec” może oznaczać brak warunków dla znanych aktywnych procesów, a nie zniknięcie przestrzeni.',[
  ['Czy wtedy nie ma żadnej energii?','Nie taki jest sens nazwy. Energia może być rozproszona, bardzo słaba i niedostępna dla podtrzymania silników lub życia. Kluczowa jest możliwość jej wykorzystania, nie samo słowo „energia”.'],
  ['Czy da się wskazać ostatnią myśl albo ostatni foton?','Nie. To zależałoby od nieznanej przyszłości materii, obserwatorów i praw. Nie ma sprawdzonego rachunku wyznaczającego takie pojedyncze zdarzenie w całym kosmosie.']
 ],'Śmierć_cieplna_Wszechświata',8,null,'future-endings'),
 topic('wielkie-rozdarcie','Alternatywa · nie następny etap osi','Wielkie Rozdarcie wymaga innej ciemnej energii.',[
  'W pewnych modelach energia odpowiadająca za przyspieszanie zwiększa swój wpływ tak mocno, że nie tylko odległe galaktyki, ale w końcu także związane układy nie mogą pozostać razem. Hipotetyczna kolejność może obejmować rozpad galaktyk, układów planetarnych i wreszcie struktur materii. Ten wariant nazywamy Wielkim Rozdarciem.',
  'Nie wynika on z samego faktu, że ekspansja przyspiesza. Przy zwykłej stałej kosmologicznej lokalne układy nie muszą się rozrywać. Nie znamy daty Rozdarcia ani nie wiemy, czy nastąpi. Wykres jest porównaniem pomysłów, a nie przewidywaniem zaprogramowanego finału naszej galaktyki.'
 ],'Przyspieszająca ekspansja i Wielkie Rozdarcie nie są synonimami.',[
  ['Czy obecne rozszerzanie wyciąga atomy z ciała?','Nie. Zaobserwowana kosmologiczna ekspansja nie oznacza takiego lokalnego działania. Rozdarcie wymaga szczególnego przyszłego rozwoju, odmiennego od głównego scenariusza.'],
  ['Czy wszystkie odmienne modele ciemnej energii kończą się Rozdarciem?','Nie. Zmienne własności mogą prowadzić do różnych przebiegów, także bez takiego finału. Samo wykrycie zmiany nie wyznacza jeszcze całego przyszłego zachowania.']
 ],'Wielkie_Rozdarcie',8),
 topic('zapasc','Alternatywa · jeśli rozwój kosmosu się odwróci','Wielki Kolaps i pytanie o odbicie.',[
  'Gdyby kosmiczne rozszerzanie ustało i przeszło w kurczenie, średnie odległości mogłyby maleć, a materia i promieniowanie stawać się coraz gęstsze oraz gorętsze. Tę klasę zakończeń nazywa się Wielkim Kolapsem. Nie jest to po prostu lot wszystkich galaktyk do jednego punktu zaznaczonego na dzisiejszej mapie.',
  'Niektóre hipotezy dopuszczają późniejsze odbicie i nowy etap rozszerzania. Nie potwierdzono, że nasz kosmos przechodzi takie cykle. Standardowy model ze stałą dodatnią ciemną energią nie przewiduje zwykłego przyszłego Kolapsu. Sama gęstość materii i geometryczne „zamknięcie” przestrzeni nie wystarczają do wyboru finału, gdy znaczenie ma ciemna energia.'
 ],'Kurczenie i odbicie to rozważane możliwości przy innych założeniach, a nie poznana druga połowa historii.',[
  ['Czy Wielki Wybuch dowodzi, że wcześniej było odbicie?','Nie. Wczesny gorący stan opisuje dobrze sprawdzaną część historii. Pytanie o sam początek lub wcześniejszą fazę wymaga dodatkowego opisu i danych.'],
  ['Czy taki scenariusz oznacza cofanie czasu i wspomnień?','Nie. Malejące odległości nie są automatycznym odtwarzaniem przeszłości do tyłu. Kurczenie geometrii i kierunek procesów termodynamicznych to różne zagadnienia.']
 ],'Wielki_Kolaps',8),
 topic('proznia','Możliwe rozgałęzienie · bez wiarygodnej daty','Próżnia może mieć własności, nie tylko brak powietrza.',[
  'W fizyce kwantowej próżnia oznacza najniższy dostępny stan pól, czyli składników opisu obecnych w przestrzeni także bez zwykłego gazu. Pole Higgsa jest jednym z nich i wiąże się z masami cząstek elementarnych. Wyobraź sobie kulkę w zagłębieniu: może leżeć spokojnie, choć poza barierą istnieje głębszy dołek. To analogia stanu metastabilnego.',
  'Przy pewnych wartościach parametrów i założeniu ważności teorii na ogromnych skalach energii nasz stan mógłby nie być najtrwalszym możliwym. Hipotetyczna przemiana próżni zmieniałaby własności materii w rozszerzającym się obszarze. Nie jest to chmura zasysająca powietrze. Pomiary i nieznana nowa fizyka pozostawiają niepewność; nie znamy wiarygodnej daty takiego wydarzenia ani pewności, że nastąpi.'
 ],'Metastabilność jest pytaniem o stan pól i jego trwałość, a nie zapowiedzią konkretnej katastrofy.',[
  ['Czym jest tunelowanie przez barierę?','W opisie kwantowym przejście między stanami bywa możliwe mimo bariery, której klasyczny obraz kulki nie pozwoliłby przejść bez dodatkowej energii. To ograniczenie analogii, a nie mały tunel wykopany w przestrzeni.'],
  ['Czy opowieść o takim końcu wyznacza miejsce na osi po czarnych dziurach?','Nie. Nie ma uzasadnienia, by doklejać go jako obowiązkowe ostatnie wydarzenie po parowaniu. To osobna możliwość zależna od własności podstawowej fizyki.']
 ],'Fałszywa_próżnia',13),
 topic('granice','Na końcu podróży','Co naprawdę znaczy „do końca Wszechświata”?',[
  'Potrafimy z dużą pewnością powiedzieć, że Słońce zmieni się w olbrzyma i pozostałość, choć szczegóły losu planet są mniej pewne. Dalsza historia gwiazd ma solidne podstawy fizyczne, ale obejmuje czasy, których nie mogliśmy obserwować. Jeszcze dalej rośnie znaczenie założeń o protonach, ciemnej energii i kwantowej grawitacji.',
  'Nie zamieniamy rosnącej niepewności w jedną efektowną, pewną historię. Być może przyszłość to powolny zanik aktywności bez ostatniego dnia. Być może nowe pomiary zmienią wybór scenariusza. Warto zapamiętać nie tylko nazwy finałów, ale łańcuch przyczyn: paliwo, grawitacja, dostępne różnice energii i rozwój przestrzeni razem kształtują los kosmosu.'
 ],'Najuczciwszy przewodnik pokazuje zarówno mechanizmy, jak i granice naszej wiedzy.',[
  ['Czy „nie wiemy wszystkiego” oznacza, że każdy pomysł jest równie dobry?','Nie. Modele muszą zgadzać się z pomiarami i sprawdzonymi prawami w ich zakresie. Wyraźne oznaczenie hipotezy pozwala odróżnić ją od dobrze potwierdzonego procesu.'],
  ['Co warto sprawdzić w każdej opowieści o końcu?','Czy podaje założenia, odróżnia obserwacje od przewidywań, wyjaśnia skalę czasu i nie udaje dokładności tam, gdzie jej brak. Teraz możesz sprawdzić te połączenia w teście.']
 ],'Kosmologia_fizyczna',1)
];
export const questions=futureQuestions;
const f=(title,date,text,id)=>[title,date,text,'future-'+id];
export const stories={
 'future-lights':{title:'Jak gasną kolejne światła?',subtitle:'9 animowanych kadrów · główna droga przy dalszej ekspansji',frames:[
  f('Kosmos nadal tworzy gwiazdy','Dzisiaj','Gaz zbiera się w obłokach. Powstają nowe źródła światła, a inne oddają materiał i kończą życie.','teraz'),
  f('Zmienia się nasz dom','Rząd miliarda lat i dalej','Rosnąca jasność Słońca zmienia warunki Ziemi, zanim pojawi się olbrzym. Nie znamy jednej daty końca życia.','ziemia'),
  f('Słońce rozdyma otoczkę','Około 5–8 miliardów lat','Kurczący się środek i reakcje w powłokach zmieniają strukturę. To nie słoneczna supernowa.','slonce'),
  f('Mała gorąca pozostałość','Po etapach olbrzyma','Biały karzeł oddaje ciepło. Kwantowe ciśnienie elektronów pomaga podtrzymać go bez zwykłego gwiezdnego paliwa.','bialy-karzel'),
  f('Dalekie wyspy tracą kontakt','Przy trwałym przyspieszaniu','Światło odległych galaktyk słabnie i rozciąga się. Horyzont nie jest ścianą ani nagłym zniszczeniem galaktyki.','wyspy'),
  f('Czerwone karły korzystają z zapasów','Biliony lat','Mała jasność i mieszanie wnętrza pozwalają najlżejszym gwiazdom świecić bardzo długo.','czerwone-karly'),
  f('Trudno o nową gwiazdę','Około 10¹⁴ lat · przybliżenie','Maleją zasoby dostępnego zimnego gazu. Rzadkie nowe błyski nie odtwarzają całej dawnej ery.','ostatnie-gwiazdy'),
  f('Pozostałości i bardzo powolna emisja','Znacznie później','Dalszy los materii zależy od trwałości jej budulca. Czarne dziury powinny stopniowo tracić masę, gdy emisja przeważy nad dopływem.','parowanie'),
  f('Coraz mniej możliwości działania','Główna droga, nie pewna data','Śmierć cieplna oznacza zanik dostępnych różnic i źródeł. Przestrzeń może nadal istnieć bez ostatniego dnia.','wielki-chlod')]},
 'future-endings':{title:'Jedna przyszłość czy kilka zakończeń?',subtitle:'9 animowanych kadrów · założenia i rozgałęzienia',frames:[
  f('Zaczynamy od pomiarów','Dzisiejsze przyspieszanie','Dane opisują przeszłość i obecny stan. Przyszłość wymaga przedłużenia modelu.','teraz'),
  f('Najprostsze założenie','Stała kosmologiczna','Stała gęstość ciemnej energii prowadzi do dalszego przyspieszania bez obowiązkowego rozrywania atomów.','ciemna-energia'),
  f('Główna droga stopniowo wygasa','Śmierć cieplna','Gwiazdy zużywają dostępne paliwo, a użytecznych źródeł i różnic energii ubywa.','wielki-chlod'),
  f('Warunek innej drogi','Nieznane własności ciemnej energii','Wskazówka zmienności nie jest automatycznie wyborem jednej katastrofy.','ciemna-energia'),
  f('Rozdarcie','Hipotetyczny silny przyszły wzrost wpływu','W pewnych modelach związane struktury przestają się utrzymywać. Nie jest to wynik samej dzisiejszej ekspansji.','wielkie-rozdarcie'),
  f('Kolaps','Hipotetyczne odwrócenie rozszerzania','Średnie odległości maleją, materia i promieniowanie gęstnieją. To nie potwierdzona przyszłość.','zapasc'),
  f('Odbicie nie jest pewnikiem','Dodatkowa hipoteza','Nowa faza rozszerzania wymagałaby fizyki opisującej przejście. Wczesny gorący kosmos nie dowodzi cykli.','zapasc'),
  f('Stan próżni','Osobna niepewność podstawowej fizyki','Własności pól mogą dopuszczać inne stany. Nie znamy pewności ani daty przemiany.','proznia'),
  f('To gałęzie, nie seria katastrof','Powrót do granic wiedzy','Nie doklejamy wszystkich finałów do jednej osi. Nowe pomiary mogą rozróżnić założenia.','granice')]}
};
