import {planetScenes} from './planet-scenes.mjs';
import {planetQuestions} from './planet-questions.mjs';
// Original beginner lesson. Research and modelling assumptions: chapter-4-sources.md.
export const sources=[
  ['NASA · jak powstają planety','https://science.nasa.gov/exoplanets/how-do-planets-form/'],
  ['NASA · narodziny układów planetarnych','https://science.nasa.gov/universe/stars/planetary-system/'],
  ['NASA · zderzenia i wzrost planet','https://science.nasa.gov/exoplanets/resources/life-and-death/chapter-3/'],
  ['Max Planck Institute · od drobin do planetozymali','https://www.mpia.de/news/science/2023-01-pebbles'],
  ['ESO · linia śniegu w dysku','https://www.hq.eso.org/public/news/eso1626/'],
  ['NASA · planety skaliste','https://science.nasa.gov/exoplanets/terrestrial/'],
  ['NASA · gazowe olbrzymy','https://science.nasa.gov/exoplanets/gas-giant/'],
  ['NASA · planety typu Neptuna','https://science.nasa.gov/exoplanets/neptune-like/'],
  ['NASA · wnętrze Urana','https://science.nasa.gov/uranus/facts/'],
  ['NASA · migracja planet','https://science.nasa.gov/exoplanets/resources/life-and-death/chapter-4/'],
  ['NASA · superziemie','https://science.nasa.gov/exoplanets/super-earth/'],
  ['NASA · metody odkrywania innych światów','https://science.nasa.gov/resource/the-search-for-other-earths-fact-sheet/'],
  ['NASA · dlaczego trzeba dobrze poznać gwiazdę','https://science.nasa.gov/universe/stars/know-the-star-know-the-planet/'],
  ['NASA · mikrosoczewkowanie','https://science.nasa.gov/mission/roman-space-telescope/microlensing/'],
  ['ESA · masa, promień i czasy tranzytów','https://www.esa.int/pl/articles/about-us/directorates/science/exoplanets/what-do-exoplanets-look-like'],
  ['NASA · badanie atmosfer za pomocą Webba','https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-will-webb-study-exoplanets/'],
  ['NASA · światło przechodzące przez atmosferę','https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-would-earths-atmosphere-look-like-from-the-james-webb-space-telescope/'],
  ['NASA · siedem światów TRAPPIST-1','https://science.nasa.gov/exoplanets/other-stars-other-worlds/for-seven-earth-sized-planets-a-question-of-habitability/'],
  ['ESA · co może udawać tranzyt planety','https://hackanexoplanet.esa.int/wp-content/uploads/formidable/10/TransitMethod_DATA_TOI560c.pdf'],
  ['NASA · planety i planety karłowate','https://science.nasa.gov/solar-system/planets/what-is-a-planet/'],
  ['NASA · pierwsze potwierdzone egzoplanety','https://science.nasa.gov/universe/exoplanets/will-the-real-first-exoplanet-please-stand-up/'],
  ['NASA JPL · masy, promienie i gęstości planet','https://ssd.jpl.nasa.gov/planets/phys_par.html'],
];
const topic=(id,date,title,mode,text,takeaway,details,wiki,source,lab=null,story=null)=>({id,date,title,art:'planet-'+mode,caption:planetScenes[mode].caption,text,takeaway,details,wiki,source,lab,story});
export const topics=[
  topic('dysk','Początek: młoda gwiazda','Planety rodzą się z materiału wokół gwiazdy.','disk',[
    'Gdy obłok gazu i pyłu kurczy się pod wpływem grawitacji, w jego środku rośnie młoda gwiazda. Obłok już wcześniej choć trochę się obracał. Nie cała materia może więc spaść prosto do środka. Część krąży wokół niego i tworzy spłaszczony dysk protoplanetarny: miejsce narodzin planet.',
    'Gaz to głównie wodór i hel. Pył zawiera drobiny skał, metali i, w chłodniejszych miejscach, lodów. Budulec skalny powstał wcześniej w przemianach materii związanych z gwiazdami. Planety nie są zazwyczaj kawałkami wyrwanymi z gotowego Słońca: gwiazda i jej otoczenie powstają z tej samej większej chmury.'
  ],'Dysk jest ogromny i rozrzedzony. Drobiny są małe, ale razem stanowią materiał na nowe światy.',[
    ['Dlaczego dysk jest płaski?','Ruch wokół środka pozostaje ważny podczas kurczenia obłoku. Zderzenia i oddziaływanie gazu osłabiają chaotyczne ruchy w poprzek powstającej płaszczyzny. Materia łatwiej osiada w spłaszczonym układzie niż zatrzymuje cały obrót. Nie jest to sztywna płyta.'],
    ['Skąd wiemy, że takie dyski istnieją?','Teleskopy rejestrują ich promieniowanie i strukturę wokół młodych gwiazd. Ciepły pył emituje między innymi podczerwień, czyli promieniowanie niewidoczne dla oka. Dyski obserwujemy na różnych etapach, a nie czekamy przez miliony lat na przemianę jednego z nich.']
  ],'Dysk_protoplanetarny',1),
  topic('ziarna','Od pyłku do skupiska','Małe drobiny zaczynają się łączyć.','dust',[
    'Wyobraź sobie bardzo delikatne spotkanie dwóch pyłków. Siły działające między ich powierzchniami mogą sprawić, że zostaną razem. Takie sklejanie nie wymaga jeszcze silnej grawitacji samych pyłków. Powstają luźne skupiska, potem większe grudki i kamyczki.',
    'To nie jest prosta taśma produkcyjna. Zbyt szybkie zderzenie może rozbić grudkę, a inne spowodować odbicie. Gaz może też zmieniać ruch drobin i przesuwać je ku gwieździe. Badane modele pokazują, że lokalne nagromadzenie wielu kamyczków może pomóc przejść do następnego etapu.'
  ],'Zderzenie może budować albo niszczyć. Znaczenie mają szybkość, materiał i otoczenie.',[
    ['Co skleja drobiny, skoro ich grawitacja jest znikoma?','Przy bardzo małych odległościach działają siły między składnikami materii na powierzchniach. To oddziaływania elektromagnetyczne, związane z ładunkami elektrycznymi. Nie musimy wyobrażać sobie kropli zwykłego kleju.'],
    ['Czy znamy każdy szczegół wzrostu?','Nie. Badacze porównują doświadczenia ze zderzeniami pyłu, obserwacje dysków i obliczenia. Ważnym pomysłem jest wspólne działanie gazu i drobin, które tworzy zagęszczenia. Dostatecznie gęste skupisko może następnie związać się własną grawitacją.']
  ],'Planetezymal',3),
  topic('zarodki','Grawitacja przejmuje większą rolę','Z małych ciał rosną zalążki planet.','embryos',[
    'Planetezymal to niewielkie ciało będące budulcem planety — przykładowo obiekt o rozmiarze kilometrów lub większym. Gdy zbierze się dużo materii, jej własna grawitacja staje się ważna. Większe ciała mogą przyciągać kolejne kamyki i zmieniać tory sąsiadów.',
    'Rosną protoplanety, czyli młode zalążki planet. Zbieranie materii nazywamy akrecją planetarną. Część protoplanet łączy się w większe ciała; inne tracą materiał lub zostają wyrzucone. Nie każdy kamień musi ostatecznie trafić do planety. Część pozostałości przetrwa jako planetoidy lub komety.'
  ],'Planeta nie pojawia się od razu. Powstaje z wielu mniejszych składników, a część materiału pozostaje na zewnątrz.',[
    ['Czy przyciągnięcie zawsze oznacza przechwycenie?','Nie. Ciało może tylko przelecieć obok. Aby zostać częścią rosnącej planety, musi odpowiednio zmienić ruch i oddać energię, na przykład przez zderzenie lub opór gazu. Sama grawitacja nie działa jak lep.'],
    ['Czy planetoidy są kawałkami jednej rozbitej planety?','Nie trzeba takiego założenia. Wiele z nich jest pozostałością budowania układu, często później rozbijaną i ponownie składaną. Oddziaływanie dużych planet może utrudniać połączenie całego pasa małych ciał w jedną planetę.']
  ],'Protoplaneta',2,null,'planet-birth'),
  topic('snieg','Temperatura wybiera składniki','Linia śniegu zmienia dostępny budulec.','snow',[
    'W cieplejszych częściach dysku woda łatwiej pozostaje parą, a dalej może osiadać jako lód na drobinach. Umowną granicę tych warunków nazywamy linią śniegu wody. Za nią do skalnego i metalicznego budulca dochodzi więcej stałego materiału zawierającego wodę.',
    'To nie mur ani stałe koło o jednej odległości od każdej gwiazdy. Położenie zależy od temperatury, ciśnienia i etapu życia dysku. Inne substancje mają własne granice zamarzania. Materiał przemieszcza się, więc późniejsza planeta może zawierać składniki pochodzące z różnych obszarów.'
  ],'Temperatura wpływa na to, co może być stałym ziarnem. Nie wyznacza jednak sama końcowego rodzaju planety.',[
    ['Co znaczy, że substancja jest lotna?','W planetologii tak nazywamy składniki stosunkowo łatwo przechodzące między gazem a cieczą lub ciałem stałym w rozważanych warunkach. Przykładami są woda, amoniak i metan. Skały krzemianowe potrzebują znacznie wyższych temperatur, by odparować.'],
    ['Czy dalej od gwiazdy zawsze jest chłodniej?','To przydatny pierwszy obraz, ale dysk ogrzewa się także przez opadanie i ruch gazu. Rozbłysk młodej gwiazdy może przesunąć linię śniegu. Na rysunku pokazujemy prosty schemat, nie mapę temperatury konkretnego układu.']
  ],'Linia_śniegu',4),
  topic('skaliste','Światy z twardą powierzchnią','Planeta skalista to niekoniecznie druga Ziemia.','rocky',[
    'Merkury, Wenus, Ziemia i Mars są planetami skalistymi. Dużą część ich masy stanowią skały i metale. Mają stałą powierzchnię, choć lokalnie mogą występować stopione skały lub woda. „Skalista” opisuje główny budulec, nie temperaturę ani możliwość oddychania.',
    'Młoda planeta nagrzewa się przez zderzenia, ściskanie i przemiany promieniotwórcze, czyli uwalnianie energii przez niektóre jądra atomów. Jeśli materiał jest dostatecznie płynny, gęstsze składniki, na przykład bogate w żelazo, mogą opadać ku środkowi. Powstaje jądro planety, nad nim skalny płaszcz, a na zewnątrz skorupa.'
  ],'Warstwy planety są skutkiem jej składu, ogrzewania i późniejszego stygnięcia.',[
    ['Czy płaszcz to ocean lawy?','Nie. Współczesny ziemski płaszcz jest w większości stały, choć przez ogromnie długi czas może się powoli odkształcać i przemieszczać. Warstwa narysowana kolorem nie oznacza automatycznie cieczy. Stan zależy od temperatury, ciśnienia i składu.'],
    ['Skąd bierze się atmosfera?','Atmosfera to gazowa otoczka planety. Część gazu może zostać przechwycona z dysku, część uwolniona z wnętrza lub dostarczona w zderzeniach. Planeta może też tracić gaz pod wpływem ogrzewania i promieniowania gwiazdy. Dlatego skaliste światy nie mają identycznego powietrza.']
  ],'Planeta_skalista',5),
  topic('gazowe','Najwięcej wodoru i helu','Gazowy olbrzym nie ma gruntu pod chmurami.','gas',[
    'Jowisz i Saturn to gazowe olbrzymy: znaczną większość ich masy stanowią wodór i hel. W modelu wzrostu rdzenia najpierw powstaje duży zalążek z cięższych składników. Jeśli zbierze odpowiednią masę, zanim gaz dysku zniknie, może przyciągać i zatrzymywać coraz grubszą otoczkę.',
    'Nie jest to wielki balon wypełniony wszędzie zwykłym gazem. Głębiej ciśnienie rośnie i materia staje się gęstym płynem; w Jowiszu wodór może zachowywać się jak przewodzący metal. Granice warstw i rozłożenie cięższych składników są badane. Nie pokazujemy pewnej małej skalnej kulki jako obowiązkowego ostrego środka każdego olbrzyma.'
  ],'Olbrzym musi zdążyć zebrać gaz. Sam fakt leżenia daleko od gwiazdy nie wystarcza.',[
    ['Dlaczego nie można na nim wylądować?','Widoczne pasy są chmurami w atmosferze, nie lądem. Schodząc głębiej, napotykalibyśmy coraz większą gęstość, temperaturę i ciśnienie. Nie ma zwykłego przejścia z powietrza na powierzchnię podobną do ziemskiej.'],
    ['Czy duża planeta może powstać inaczej?','W niektórych dostatecznie masywnych i chłodzących się dyskach duży fragment gazu może zapaść się pod własną grawitacją. To model niestabilności dysku. Nie oznacza, że w ten sposób powstaje każda planeta; znaczenie i warunki różnych dróg są badane.']
  ],'Gazowy_olbrzym',6),
  topic('lodowe','Uran, Neptun i słowo „lód”','Lodowy olbrzym nie jest zamrożoną kulą.','ice',[
    'Uran i Neptun nazywane są lodowymi olbrzymami. W porównaniu z Jowiszem i Saturnem większą część ich budowy przypisuje się składnikom cięższym od wodoru i helu. Modele uwzględniają między innymi skały oraz substancje takie jak woda, amoniak i metan. Dokładne proporcje i ułożenie wnętrza pozostają niepewne.',
    'Nazwa „lody” odnosi się do składników, które w chłodnym dysku mogą zamarzać. We wnętrzu planety panują jednak wielkie temperatury i ciśnienia. Materiał nie musi wyglądać jak kostka lodu z zamrażarki. Zewnętrzną część stanowi atmosfera, pod nią coraz gęstsza materia; nie znamy ostrego, pewnego rysunku wszystkich granic.'
  ],'„Lodowy olbrzym” i „skalista planeta pokryta lodem” to różne opisy.',[
    ['Dlaczego nie zebrały tyle gazu co Jowisz?','Możliwe znaczenie mają tempo wzrostu, ilość dostępnego gazu, miejsce narodzin i przemieszczanie się. Nie jest to wyłącznie historia „zabrakło czasu” z jednym pewnym przebiegiem. Modele muszą zgadzać się z masami, budową i układem orbit.'],
    ['Czy niebieski kolor dowodzi oceanu?','Nie. Metan w atmosferze pochłania część światła, szczególnie w czerwonej części widma, i wpływa na barwę. Chmury i inne składniki też mają znaczenie. Kolor obrazu nie wystarcza do stwierdzenia obecności powierzchniowego oceanu.']
  ],'Lodowy_olbrzym',8),
  topic('wedrowki','Planety mogą zmieniać orbity','Miejsce dzisiejsze nie musi być miejscem narodzin.','migration',[
    'Planeta oddziałuje z gazem dysku i innymi ciałami. Może przekazywać im część swojego ruchu orbitalnego albo otrzymywać go od nich. W efekcie jej orbita zmienia rozmiar lub kształt. Powolną zmianę położenia orbity nazywamy migracją planetarną.',
    'Znamy gorące jowisze: olbrzymy na bardzo bliskich orbitach. Nazwa oznacza rodzaj i warunki planety, nie drugi egzemplarz naszego Jowisza. Część mogła powstać dalej i przemieścić się do środka. Rozważane są różne drogi, także późniejsze zmiany wywołane przez inne ciała.'
  ],'Nie każda planeta wędruje do środka i nie każda kończy w gwieździe.',[
    ['Czy do zmiany orbity potrzebny jest silnik?','Nie. Gaz i grawitacyjne oddziaływanie sąsiadów zmieniają energię oraz rozkład ruchu całego układu. Gdy zmienia się ruch jednej planety, reszta układu bierze udział w bilansie. Nie tworzymy energii z niczego.'],
    ['Czy przerwa w dysku dowodzi obecności planety?','Nie sama. Planeta może wytwarzać zaburzenia i przerwy, ale również inne procesy zmieniają rozkład pyłu. Obraz pierścieni jest wskazówką wymagającą sprawdzania, a nie automatycznym zdjęciem każdej ukrytej planety.']
  ],'Migracja_planetarna',9),
  topic('zderzenia','Późniejsze porządkowanie układu','Zderzenia budują, rozbijają i zmieniają światy.','impact',[
    'Gdy ubywa gazu, większe ciała nadal krążą i oddziałują. Niektóre ich drogi przecinają się. Zderzenie może połączyć zalążki, wyrzucić część otoczki lub rozrzucić materiał. Taki etap dla planet skalistych może trwać dziesiątki milionów lat; nie wszystkie rodzaje planet kończą powstawanie jednocześnie.',
    'Materiał wyrzucony po wielkim zderzeniu może utworzyć dysk wokół planety i później księżyc. To główny rodzaj modeli powstania naszego Księżyca, którego szczegóły wciąż się bada. Pozostałe drobne ciała są śladem historii układu, a nie oznaką, że planety przestały istnieć.'
  ],'Narodziny układu to współistniejące procesy, nie jednakowy zegar odliczający dla każdej planety.',[
    ['Dlaczego gaz znika?','Część trafia do gwiazdy lub planet, a część jest ogrzewana i usuwana w przepływach z dysku. Gazowe dyski zwykle utrzymują się kilka milionów lat, z dużym rozrzutem. Zanik gazu zmienia warunki dalszego wzrostu.'],
    ['Czy wszystkie księżyce powstają w zderzeniu?','Nie. Przy olbrzymach część może powstawać w mniejszym dysku otaczającym planetę. Niektóre ciała mogą też zostać przechwycone, jeśli odpowiednio zmienią ruch. Pochodzenie satelitów jest różnorodne.']
  ],'Teoria_wielkiego_zderzenia',2),
  topic('roznorodnosc','Nazwy porządkują różne cechy','Superziemia nie obiecuje ziemskich warunków.','types',[
    'Planety można grupować według składu, wielkości albo orbity. Superziemia to określenie obiektu większego lub masywniejszego od Ziemi, zwykle mniejszego od Neptuna; granice nazw zależą od przyjętej klasyfikacji. Sama nazwa nie gwarantuje skał, oceanu, odpowiedniej temperatury ani życia.',
    'Mini-Neptun, nazywany też w części klasyfikacji sub-Neptunem, jest mniejszy od Neptuna i może mieć znaczną gazową otoczkę. Nie istnieje jeden ostry próg oddzielający wszystkie skaliste i gazowe światy. Planety lawowe, wodne czy pokryte lodem opisują jeszcze inne cechy; nie każdy taki obraz jest potwierdzonym wyglądem konkretnej egzoplanety.'
  ],'Masa, promień, skład i temperatura to różne informacje. Jedna etykieta nie zastępuje ich wszystkich.',[
    ['A planety karłowate?','W klasyfikacji Układu Słonecznego planeta karłowata obiega Słońce, jest prawie kulista i nie jest księżycem, ale nie zdominowała otoczenia swojej orbity. Pluton jest przykładem. To inny podział niż skalista albo gazowa: nie dotyczy samego budulca.'],
    ['Czy planeta może nie mieć gwiazdy?','Istnieją obiekty o masach planetarnych niezwiązane z jedną gwiazdą. Niektóre mogły zostać wyrzucone z układu; inne mogły powstać odmiennie. Określenie planeta swobodna opisuje brak gwiazdy-gospodarza, a szczegółowa klasyfikacja zależy także od historii i definicji.']
  ],'Superziemia',10),
  topic('egzoplanety','Od tworzenia do poszukiwania','Często widzimy ślad planety, nie jej obraz.','contrast',[
    'Egzoplaneta to planeta poza Układem Słonecznym. Odległa gwiazda zwykle jest dużo jaśniejsza od planety i na niebie dzieli je bardzo mały kąt. To trochę jak próba zauważenia słabej iskierki obok odległego reflektora. Samo powiększenie obrazu nie usuwa tego problemu.',
    'Dlatego szukamy także pośrednich śladów: przygasania gwiazdy, jej ruchu albo zmiany światła jeszcze dalszego obiektu. Planeta może być prawdziwa, nawet jeśli nie potrafimy wykonać jej zwykłego zdjęcia. W następnych panelach rozdzielamy obserwowany sygnał od tego, co dopiero wnioskujemy z modelu.'
  ],'Rysunki egzoplanet często są wyobrażeniem na podstawie danych, nie fotografią ich powierzchni.',[
    ['Czy planeta świeci?','Odbija część światła gwiazdy i emituje własne promieniowanie związane z temperaturą. Młode duże planety mogą być gorące po powstaniu i wyraźniej widoczne w podczerwieni. Nie podtrzymują zwykłej gwiazdowej syntezy wodoru.'],
    ['Dlaczego potrzebna jest wiedza o gwieździe?','Wiele metod najpierw mierzy stosunek rozmiarów lub ruch gwiazdy. Jeśli źle znamy jej promień, masę czy aktywność, gorzej znamy także planetę. Gwiazda jest częścią pomiaru, nie tylko tłem.']
  ],'Planeta_pozasłoneczna',12),
  topic('tranzyt','Metoda 1: niewielkie przygasanie','Planeta przechodzi przed tarczą gwiazdy.','transit',[
    'Tranzyt zachodzi, gdy z naszego kierunku planeta przesuwa się przed widoczną tarczą gwiazdy. Zasłania niewielką część jej światła. Teleskop mierzy jasność w kolejnych chwilach. Wykres tych pomiarów to krzywa blasku: podczas przejścia pojawia się dołek.',
    'Głębokość dołka pomaga wyznaczyć stosunek promienia planety do promienia gwiazdy. Odstępy między powtórzeniami wskazują okres obiegu, czyli długość tamtejszego roku. Sam prosty tranzyt nie daje bezpośrednio masy i nie pokazuje kontynentów. Misje Kepler oraz TESS wyszukiwały takie sygnały, obserwując wiele gwiazd.'
  ],'Większa planeta na tle tej samej gwiazdy zasłania większą część światła. Ale nie każda orbita ustawia się do nas odpowiednio.',[
    ['Dlaczego większość planet nie musi tranzytować?','Jeśli patrzymy na orbitę bardziej z góry, planeta mija tarczę gwiazdy na naszym niebie. Obiega ją nadal, lecz dołek nie powstaje. Brak tranzytu nie jest dowodem braku planety.'],
    ['Czy jeden dołek wystarcza?','Nie. Gwiazdy mogą mieć plamy, aparatura może dawać błędy, a inna gwiazda może powodować zaćmienie. Szuka się powtórzeń, analizuje kształt sygnału i zbiera dodatkowe obserwacje. Odkrycie wymaga odróżnienia planety od naśladujących ją zjawisk.']
  ],'Tranzyt_(astronomia)',11,'transit','planet-detect'),
  topic('predkosc','Metoda 2: ruch wzdłuż naszego kierunku','Planeta delikatnie kołysze swoją gwiazdą.','velocity',[
    'Grawitacja działa w obie strony. Planeta i gwiazda obiegają wspólny środek masy. Zazwyczaj gwiazda porusza się po znacznie mniejszej drodze, bo jest dużo masywniejsza. Część tego ruchu może być skierowana na przemian ku nam i od nas.',
    'Prędkość radialna oznacza właśnie część prędkości wzdłuż linii patrzenia. Mierzymy ją dzięki efektowi Dopplera: charakterystyczne linie widma przesuwają się ku krótszym lub dłuższym falom. Nie chodzi zwykle o widoczne gołym okiem miganie koloru całej gwiazdy.'
  ],'Badamy ruch gwiazdy wywołany planetą. Planeta nie musi w tym celu przechodzić przed jej tarczą.',[
    ['Co mówi amplituda kołysania?','Amplituda to wielkość zmian sygnału. Przy znanej gwieździe i okresie pomaga oszacować masę towarzysza. Jeśli nie znamy nachylenia orbity, zwykle dostajemy dolną granicę masy: ruch bardziej w płaszczyźnie nieba jest mniej widoczny w tym pomiarze.'],
    ['Co może zakłócać ten sygnał?','Plamy, ruch gazu i inna aktywność gwiazdy także zmieniają widmo. Dlatego mierzy się wiele linii, powtarza obserwacje i bada aktywność. Regularność jest ważna, ale nie rozstrzyga sama wszystkich wątpliwości.']
  ],'Prędkość_radialna',11),
  topic('astrometria','Metoda 3: pozycja na niebie','Mała pętelka zdradza niewidocznego sąsiada.','astrometry',[
    'Astrometria mierzy dokładne położenia obiektów na niebie. Tutaj szukamy kołysania gwiazdy w poprzek naszego kierunku patrzenia. To druga strona tego samego obiegu środka masy, który przed chwilą poznaliśmy.',
    'Trzeba oddzielić to kołysanie od zwykłego ruchu gwiazdy oraz paralaksy: pozornej zmiany położenia, gdy patrzymy z różnych miejsc ziemskiej orbity. Z dobrze zmierzonej drogi można wywnioskować orientację orbity i masę towarzysza. Potrzebna jest duża dokładność i odpowiednio długi czas obserwacji.'
  ],'Prędkość radialna mierzy ruch ku nam i od nas. Astrometria śledzi zmianę pozycji na niebie.',[
    ['Dlaczego to tak trudne?','Widoczna pętelka może być niezwykle mała. Dalsza gwiazda o takim samym rzeczywistym ruchu rysuje mniejszy kąt na niebie. Na ilustracji celowo ogromnie powiększamy kołysanie.'],
    ['Czy długa orbita zawsze pomaga?','Szersza orbita może dawać większy ruch gwiazdy, ale jej pełne prześledzenie trwa dłużej. Przy krótkiej obserwacji trudno oddzielić fragment pętelki od innych zmian położenia. Każda metoda ma własne ograniczenia.']
  ],'Astrometria',11),
  topic('obrazowanie','Metoda 4: światło samej planety','Czasami można oddzielić planetę od blasku gwiazdy.','imaging',[
    'Bezpośrednie obrazowanie rejestruje światło pochodzące od planety: jej własną emisję cieplną lub światło odbite. Pomaga koronograf, czyli układ optyczny tłumiący blask centralnej gwiazdy. Nie sprawia on, że fizycznie gasimy gwiazdę.',
    'Stosunkowo łatwiej zobaczyć młode, gorące olbrzymy na dostatecznie szerokich orbitach. Często otrzymujemy mały punkt światła, nie szczegółową fotografię. Wielokrotne obrazy pozwalają sprawdzać, czy punkt porusza się wraz z gwiazdą i czy jego ruch pasuje do orbity.'
  ],'Bezpośrednie zdjęcie może pokazywać punkt planety. Nie musi ujawniać jej chmur ani powierzchni.',[
    ['Czemu nie wystarczy zakryć gwiazdy palcem?','Teleskop rozmywa światło gwiazdy w otaczający wzór, a planeta leży bardzo blisko na niebie. Układ optyczny i obróbka pomiarów muszą ograniczyć także te resztki blasku. Zwykła plamka na zdjęciu nie usuwa ich automatycznie.'],
    ['Czy planeta wygląda jak kolorowy rysunek w aplikacji?','Nie mamy takiej pewności. Obserwacje mogą dotyczyć podczerwieni, a kolory wizualizacji bywają umowne. Nasze tekstury pokazują mechanizm i możliwy rodzaj obiektu, nie odtworzoną mapę egzoplanety.']
  ],'Koronograf',15),
  topic('soczewka','Metoda 5: chwilowe wzmocnienie tła','Grawitacja może zrobić naturalną soczewkę.','lensing',[
    'Gdy bliższa gwiazda przechodzi prawie przed dalszą, jej grawitacja zakrzywia drogę światła tła. Dalsza gwiazda może na pewien czas wydawać się jaśniejsza. To mikrosoczewkowanie grawitacyjne: zwykle nie widzimy osobno maleńkich obrazów, lecz mierzymy zmianę łącznej jasności.',
    'Planeta przy bliższej gwieździe może dodać krótsze zaburzenie do tego rozjaśnienia. Z jego kształtu i dodatkowych danych wnioskujemy o planecie. W przeciwieństwie do tranzytu podstawowy sygnał jest tu wzrostem jasności dalekiego tła, a nie zasłonięciem własnej gwiazdy planety.'
  ],'Nie musimy widzieć światła samej planety. Jej grawitacja może zdradzić obecność.',[
    ['Co można wyliczyć z zaburzenia?','Często najłatwiej uzyskać stosunek masy planety do masy gwiazdy i odległość rzutowaną na niebo w jednostkach modelu soczewki. Do określenia rzeczywistych mas i odległości potrzeba dalszych ograniczeń. Sam dołek lub garbek nie jest gotowym odczytem w kilogramach.'],
    ['Czy można poczekać na identyczną powtórkę?','Zwykle nie. Szczególne ustawienie bliższego i dalszego układu przemija. Dlatego ważne jest szybkie zebranie danych, często wieloma teleskopami. Tak można badać także niektóre obiekty o masie planetarnej niezwiązane z gwiazdą.']
  ],'Mikrosoczewkowanie_grawitacyjne',13),
  topic('czasy','Metoda 6: niewielkie spóźnienia','Grawitacja przesuwa kosmiczne terminy.','timing',[
    'Jeśli znamy rytm powtarzanych tranzytów, możemy przewidzieć terminy następnych. Inna planeta zmienia ruch sąsiada przez grawitację. Jego przejścia mogą wypadać trochę wcześniej lub później. To zmiany czasów tranzytów, często oznaczane skrótem TTV.',
    'Inny rodzaj zegara daje pulsar: obracająca się gwiazda neutronowa wysyłająca regularne impulsy. Jej ruch wywołany planetą zmienia drogę sygnału do nas, a przez to moment dotarcia impulsu. To metoda pomiaru czasów impulsów, odmienna od TTV. Pierwsze potwierdzone egzoplanety odkryto właśnie przy pulsarze.'
  ],'Nie każde spóźnienie jest planetą. Szukamy wzoru pasującego do fizycznego modelu i sprawdzamy inne przyczyny.',[
    ['Co dają TTV oprócz wykrycia sąsiada?','W odpowiednich układach porównanie zmian terminów z obliczeniami pomaga wyznaczyć masy planet i własności orbit. Same promienie pochodzą z głębokości tranzytów. Wspólne użycie danych daje pełniejszy obraz niż pojedyncza metoda.'],
    ['Czy rytm pulsara jest absolutnie niezmienny?','Nie. Trzeba uwzględniać między innymi zmiany obrotu pulsara oraz drogę sygnału przez otoczenie. Planeta jest jednym z możliwych wyjaśnień powtarzalnego wzoru. Nie nazywamy dowolnego nieregularnego impulsu odkryciem planety.']
  ],'Planeta_pozasłoneczna',14),
  topic('atmosfery','Po odkryciu: odczytywanie światła','Atmosfera zostawia w świetle własny podpis.','spectrum',[
    'Podczas tranzytu mała część światła gwiazdy przechodzi przez brzeg atmosfery planety. Różne cząsteczki pochłaniają różne długości fal. Gdy rozdzielimy pomiar na te długości, otrzymujemy widmo. Porównując światło w tranzycie i poza nim, szukamy dodatkowego śladu atmosfery planety.',
    'Takie badanie nazywa się spektroskopią transmisyjną. Chmury, mgiełki, aktywność gwiazdy i błędy pomiaru mogą utrudniać odczyt. Punktem odniesienia jest widmo samej gwiazdy; nie każda widoczna linia pochodzi od planety. Wykrycie cząsteczki nie jest zdjęciem atmosfery ani potwierdzeniem życia.'
  ],'Widmo daje wskazówki o składzie i warunkach. Potrzebne jest porównanie wielu danych i modeli.',[
    ['Dlaczego cząsteczki pochłaniają konkretne fale?','Energia związana z ruchem i stanami cząsteczki zmienia się w określonych porcjach. Może ona pochłaniać światło pasujące do takich zmian. W laboratorium mierzymy te wzory i porównujemy je z obserwacjami. Nie oznacza to, że każdy gaz ma tylko jedną linię.'],
    ['Co jeszcze można mierzyć?','Zmiany światła podczas całego obiegu oraz schowania planety za gwiazdą mogą ograniczać jej temperaturę i rozkład jasności. To oddzielne sposoby analizy. Niekiedy różne modele atmosfery dają podobne wyniki, więc potrzebne są kolejne obserwacje.']
  ],'Spektroskopia',16),
  topic('przyklady','Rzeczywiste układy','Jedna metoda nie opisze wszystkich światów.','systems',[
    'TRAPPIST-1 ma siedem znanych planet wielkością zbliżonych do Ziemi. Obserwacje ich tranzytów i wzajemnego wpływu na terminy przejść pozwalają łączyć wiedzę o promieniach z oszacowaniami mas. Podobny rozmiar nie dowodzi identycznej atmosfery, oceanu ani warunków na powierzchni.',
    'Obrazowanie bada inny wycinek możliwości: jasne w podczerwieni, młode duże planety łatwiej oddzielone od gwiazdy. Mikrosoczewkowanie dociera do kolejnych odległych układów. Łącząc metody, dostajemy różne okna na populację planet, zamiast uznawać to, co najłatwiej znaleźć, za wszystkie istniejące światy.'
  ],'Łatwość wykrycia zależy od metody. Lista odkryć nie jest równą próbą wszystkich rodzajów planet.',[
    ['Dlaczego często odkrywamy duże, bliskie planety?','Duża planeta zasłania więcej światła i zwykle mocniej wpływa na ruch gwiazdy. Krótki obieg daje wiele powtórzeń w czasie obserwacji. Nie wynika z tego, że małe, odległe planety są nieobecne. To efekt doboru obserwacyjnego.'],
    ['Czy znamy dokładny wygląd TRAPPIST-1?','Znamy wiele własności układu, lecz szczegóły atmosfer i powierzchni nadal są badane. Kolorowe globy na ilustracji są schematem. Nie przypisujemy im sfotografowanych mórz, lądów ani pewnego życia.']
  ],'TRAPPIST-1',17),
  topic('wnioski','Masa, rozmiar i granice wiedzy','Z danych budujemy model, a nie gotową kopię świata.','density',[
    'Promień mówi, jak duża jest planeta, a masa — ile materii i energii zawiera. Gdy znamy oba pomiary, wyznaczamy średnią gęstość: masę przypadającą na objętość. Dwie planety o podobnym promieniu mogą mieć różne masy, a więc różne gęstości.',
    'Gęstość pomaga ograniczać możliwy skład, lecz nie wyznacza jednego pewnego wnętrza. Różne udziały skał, metali, wody i gazu mogą dawać podobny wynik. Także ekosfera, czyli zakres warunków napromieniowania sprzyjających ciekłej wodzie przy odpowiedniej atmosferze, nie jest gwarancją wody ani zamieszkania.'
  ],'Wiemy coraz więcej dzięki łączeniu pomiarów. Uczciwa odpowiedź czasem brzmi: kilka modeli nadal pasuje.',[
    ['Kandydat czy potwierdzona planeta?','Kandydat to sygnał mogący pochodzić od planety, nadal wymagający sprawdzenia. Potwierdzenie lub mocna walidacja oznacza, że zebrane dane odpowiednio ograniczają inne wyjaśnienia. Nie każdy podejrzany punkt od razu trafia do listy pewnych światów.'],
    ['Czy planeta w ekosferze musi być przyjazna?','Nie. Ważne są też atmosfera, ciśnienie, skład, aktywność gwiazdy i historia planety. Sama odległość nie tworzy oceanu. Skalisty rozmiar, ślady wody czy pojedynczy gaz też nie wystarczają do potwierdzenia życia.']
  ],'Gęstość',14,'density')
];
export const questions=planetQuestions;
const frame=(title,date,text,mode)=>[title,date,text,'planet-'+mode];
export const stories={
  'planet-birth':{title:'Od pyłku do nowego świata',subtitle:'9 animowanych kadrów · procesy, które tworzą układ',frames:[
    frame('Najpierw wspólny obłok','Gwiazda i otoczenie','Gaz i pył kurczą się, ale zachowują część ruchu obrotowego. Materiał nie trafia w całości do środka.','disk'),
    frame('Powstaje spłaszczony dysk','Miejsce wzrostu','Wokół młodej gwiazdy krąży gaz i drobny pył. Rysunek jest schematem, nie mapą jednego obserwowanego dysku.','disk'),
    frame('Drobiny spotykają się','Sklejanie i rozbijanie','Łagodne spotkania mogą łączyć pyłki. Mocniejsze mogą je rozbić. Nie każde zderzenie buduje planetę.','dust'),
    frame('Grawitacja zbiera większe ciała','Planetezymale i protoplanety','Zagęszczenia i rosnące ciała tworzą większe zalążki. Część materiału pozostaje poza nimi.','embryos'),
    frame('Budulec zależy od warunków','Linia śniegu','Dalej od gorących miejsc może przetrwać stały lód wody. Granica zmienia się razem z dyskiem.','snow'),
    frame('Wnętrza się rozdzielają','Planety skaliste','Dostatecznie płynna materia może się różnicować: gęstsze składniki opadają, lżejsze pozostają wyżej.','rocky'),
    frame('Duży zalążek zbiera gaz','Olbrzymy','Jeżeli gaz nadal jest dostępny i warunki pozwalają go zatrzymać, rośnie gruba otoczka. Nie każdy zalążek zdąży.','gas'),
    frame('Orbity i planety się zmieniają','Wędrówki i zderzenia','Oddziaływania mogą zmieniać orbity, a wielkie zderzenia łączyć lub rozbijać ciała.','migration'),
    frame('Pozostaje różnorodny układ','Dalsza ewolucja','Gaz stopniowo znika. Planety, księżyce i mniejsze ciała dalej zmieniają się pod wpływem grawitacji i energii.','types')]},
  'planet-detect':{title:'Jak znaleźć świat, którego nie widać?',subtitle:'9 animowanych kadrów · od sygnału do wniosku',frames:[
    frame('Gwiazda przyćmiewa planetę','Problem kontrastu','Planeta jest słaba i bardzo blisko gwiazdy na naszym niebie. Nie zawsze da się rozdzielić ich obrazy.','contrast'),
    frame('Szukamy małego dołka','Tranzyt','Planeta zasłania część tarczy gwiazdy, a pomiar jasności trochę spada. Potrzebne jest odpowiednie ustawienie.','transit'),
    frame('Szukamy kołysania ku nam','Prędkość radialna','Wspólny obieg środka masy zmienia widmo gwiazdy przez efekt Dopplera.','velocity'),
    frame('Szukamy kołysania na niebie','Astrometria','Bardzo dokładne pozycje pomagają wykryć ruch gwiazdy w innym kierunku.','astrometry'),
    frame('Tłumimy blask centralny','Obrazowanie','Koronograf ułatwia zobaczenie słabszego punktu obok gwiazdy. To zwykle nie mapa powierzchni.','imaging'),
    frame('Obserwujemy dalekie tło','Mikrosoczewkowanie','Grawitacja bliższych obiektów zmienia jasność odległej gwiazdy. Planeta dokłada własne zaburzenie.','lensing'),
    frame('Porównujemy terminy','Zmiany czasów','Grawitacja sąsiada może przesuwać terminy tranzytów. Dopasowanie modelu pomaga badać masy.','timing'),
    frame('Rozdzielamy światło','Atmosfera planety','Cząsteczki pochłaniają wybrane długości fal. Porównując światło w tranzycie i poza nim, szukamy dodatkowego śladu atmosfery planety.','spectrum'),
    frame('Sprawdzamy wspólny obraz','Wniosek z niepewnością','Masa, promień i widmo ograniczają możliwe światy. Nie dają automatycznie zdjęcia ani dowodu życia.','density')]}
};
