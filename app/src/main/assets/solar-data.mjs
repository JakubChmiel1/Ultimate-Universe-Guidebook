import {solarScenes} from './solar-scenes.mjs';
import {solarQuestions} from './solar-questions.mjs';
// Original narrative and diagrams. Research: docs/chapter-6-sources.md.
export const sources=[
 ['NASA · jak powstał nasz układ','https://spaceplace.nasa.gov/solar-system-formation/en/'],
 ['NASA · od pyłu do planet','https://science.nasa.gov/exoplanets/how-do-planets-form/'],
 ['NASA · Słońce','https://science.nasa.gov/sun/facts/'],
 ['NASA · losowa wędrówka energii w Słońcu','https://science.gsfc.nasa.gov/attic/cosmicopia.gsfc.nasa.gov/qa_sun.html'],
 ['NASA · Merkury','https://science.nasa.gov/mercury/facts/'],
 ['NASA · Wenus','https://science.nasa.gov/venus/venus-facts/'],
 ['NASA · Ziemia','https://science.nasa.gov/earth/facts/'],
 ['NASA · Mars','https://science.nasa.gov/mars/facts/'],
 ['NASA · Jowisz','https://science.nasa.gov/jupiter/jupiter-facts/'],
 ['NASA · Saturn','https://science.nasa.gov/saturn/facts/'],
 ['NASA · Uran','https://science.nasa.gov/uranus/facts/'],
 ['NASA · Neptun','https://science.nasa.gov/neptune/neptune-facts/'],
 ['OpenStax · dlaczego działa wypór','https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle'],
 ['NASA · rodzaje ciał Układu Słonecznego','https://science.nasa.gov/solar-system/10-things-whats-that-space-rock/'],
 ['NASA · Pas Kuipera','https://science.nasa.gov/solar-system/kuiper-belt/'],
 ['NASA · gdzie kończy się Układ Słoneczny','https://science.nasa.gov/svs/where-is-the-edge-of-the-solar-system/'],
 ['ESA · przyszłość Słońca','https://www.esa.int/media/the-sun-s-future'],
 ['OpenStax · budowa planet','https://openstax.org/books/astronomy-2e/pages/7-2-composition-and-structure-of-planets'],
 ['OpenStax · wnętrze Słońca i transport energii','https://openstax.org/books/astronomy-2e/pages/16-3-the-solar-interior-theory'],
 ['NASA · czas lotu światła w naszym układzie','https://science.nasa.gov/universe/stories/quick-reads/how-big-is-our-galaxy-the-milky-way/'],
 ['NASA · skąd biorą się pory roku','https://spaceplace.nasa.gov/seasons/en/'],
 ['Caltech · rozmyte wnętrze Saturna','https://www.caltech.edu/about/news/saturn-makes-waves-in-its-own-rings'],
 ['NASA · Europa i jej ocean','https://science.nasa.gov/jupiter/jupiter-moons/europa/europa-facts/'],
 ['NASA · komety','https://science.nasa.gov/solar-system/comets/'],
 ['OpenStax · orbity i grawitacja','https://openstax.org/books/astronomy-2e/pages/3-4-orbits-in-the-solar-system'],
 ['NASA · setki tysięcy lat przekazywania energii','https://nightsky.jpl.nasa.gov/media/documents/resources/ExploreSunCards2.pdf'],
 ['NASA · poznawanie odległych lodowych olbrzymów','https://science.nasa.gov/missions/webb/examining-ice-giants-with-nasas-webb-telescope/'],
 ['NASA · Pluton','https://science.nasa.gov/dwarf-planets/pluto/facts/'],
 ['OpenStax · widoczne warstwy Słońca','https://openstax.org/books/astronomy-2e/pages/15-1-the-structure-and-composition-of-the-sun'],
 ['NASA · płynne jądro Marsa w danych InSight','https://www.nasa.gov/missions/insight/nasa-insight-study-provides-clearest-look-ever-at-martian-core/'],
 ['Oxford · naturalne kolory Urana i Neptuna','https://www.ox.ac.uk/news/2024-01-05-new-images-reveal-what-neptune-and-uranus-really-look-0']
];
const topic=(id,date,title,mode,text,takeaway,details,wiki,source,lab=null,story=null)=>({id,date,title,art:'solar-'+mode,caption:solarScenes[mode].caption,text,takeaway,details,wiki,source,lab,story});
export const topics=[
 topic('poczatek','Około 4,6 miliarda lat temu','Nasz dom zaczyna się od obłoku.','cloud',[
  'Zanim istniały Ziemia i Słońce, był chłodny obłok gazu i pyłu w Drodze Mlecznej. Większość stanowiły wodór i hel, ale w pyle były też cięższe pierwiastki, zbudowane wcześniej w gwiazdach i gwałtownych kosmicznych zdarzeniach. Fragment obłoku zaczął kurczyć się pod własną grawitacją. Nie znamy jednego potwierdzonego zdarzenia, które uruchomiło dokładnie nasz układ.',
  'Spadająca materia ogrzewała środek. Ponieważ obłok już trochę się obracał, po skurczeniu obrót nabrał znaczenia — podobnie jak łyżwiarz obraca się szybciej po przyciągnięciu rąk. Gaz mógł oddawać ciepło i osiadać w dysku. W centrum rosło przyszłe Słońce; wokół pozostał budulec planet. Słońce nie wyrzuciło gotowych planet ze swojego wnętrza.'
 ],'Słońce i planety mają wspólne pochodzenie, ale nie powstały z jednego wybuchu gotowych kul.',[
  ['Skąd wiemy, ile lat ma układ?','Mierzymy proporcje pierwiastków i produktów ich rozpadu w najstarszych minerałach meteorytów. Rozpad promieniotwórczy to samoczynna przemiana niestabilnych jąder atomowych. Znając tempo tej przemiany, można odtworzyć czas krzepnięcia materiału. Najstarsze znane składniki mają około 4,567 miliarda lat; 4,6 miliarda to zaokrąglenie.'],
  ['Czy mamy zdjęcie narodzin naszego Słońca?','Nie. Obserwujemy za to inne młode gwiazdy z dyskami i porównujemy ich własności z modelami oraz materiałem zachowanym w naszym układzie. Zdjęcie HL Tauri w galerii jest wyraźnie opisanym przykładem innego układu.']
 ],'Powstanie_i_ewolucja_Układu_Słonecznego',0),
 topic('dysk','Pierwsze miliony i dziesiątki milionów lat','Pył staje się całymi światami.','disk',[
  'W obracającym się dysku ziarna spotykały się, sklejały albo rozpadały. Nie każde zderzenie pomagało. Gdy budulca zbierało się dużo, grawitacja potrafiła ściągnąć go w większe ciała. Z nich rosły zalążki planet. Blisko Słońca było za gorąco na wiele lodów; dalej woda i inne substancje mogły zamarzać, dostarczając dodatkowego stałego budulca.',
  'Duże zalążki, które zdążyły urosnąć przed rozproszeniem gazu, mogły zebrać potężne otoczki z wodoru i helu. Mniejsze skaliste planety dojrzewały przez zderzenia dłużej. W gorących, częściowo stopionych wnętrzach gęstszy metal opadał ku środkowi, a lżejsze skały zostawały wyżej. Tak powstawały jądro, płaszcz i skorupa. Planety także zmieniały orbity: dzisiejszy układ nie jest nieruchomą kopią pierwszego dysku.'
 ],'Miejsce narodzin, dostępny budulec i czas wzrostu pomagają wyjaśnić różne rodzaje planet.',[
  ['Co znaczy jądro, płaszcz i skorupa?','Jądro to obszar centralny, w skalistych planetach bogaty w metal. Płaszcz jest grubą skalną warstwą ponad nim, a skorupa cienką zewnętrzną częścią. Płaszcz Ziemi jest przeważnie stały, choć przez miliony lat potrafi powoli się odkształcać i przemieszczać. To nie ocean płynnej lawy.'],
  ['Dlaczego olbrzymy nie są po prostu wielkimi kulami powietrza?','Ich ciężar ściska głębokie warstwy. Wodór staje się gęstym płynem, a inne składniki również przyjmują niezwykłe stany. Słowo gazowy mówi o składzie i rozległej atmosferze, nie o tym, że całe wnętrze przypomina powietrze w pokoju.']
 ],'Dysk_protoplanetarny',1,null,'solar-birth'),
 topic('slonce','Gwiazda, która skupia niemal całą masę układu','Słońce od środka do korony.','sun',[
  'Słońce zawiera około 99,8% masy Układu Słonecznego. Jest gorącą kulą głównie wodoru i helu, przede wszystkim w postaci plazmy: materii, w której wiele elektronów nie jest już związanych z pojedynczymi atomami. Nie ma skalistej podłogi ani płonącego drewna. W jądrze, przy około 15 milionach stopni, zachodzi synteza: lekkie jądra łączą się w cięższe, a część masy przechodzi w energię.',
  'Grawitacja ściska Słońce, a ciśnienie gorącej materii przeciwdziała ściskaniu. Energia płynie na zewnątrz: przez głęboką strefę promienistą i zewnętrzną strefę konwekcyjną. Konwekcja to unoszenie ogrzanej materii i opadanie chłodniejszej. Fotosfera jest widoczną warstwą, nie stałą powierzchnią. Ponad nią są chromosfera i rzadka korona, czyli części atmosfery. Korona jest znacznie gorętsza od fotosfery; jej ogrzewanie wiąże się z procesami magnetycznymi i nadal jest badane.'
 ],'Słońce jest gwiazdą podtrzymywaną przez ciśnienie, a jego światło pochodzi z energii wytwarzanej głęboko w środku.',[
  ['Jak duże jest w porównaniu z Ziemią?','W poprzek Słońca zmieściłoby się około 109 średnic Ziemi. Jego masa to około 333 tysięcy mas Ziemi. Średnica opisuje rozmiar, masa ilość materii — to dwie różne wielkości. Poniżej możesz zmniejszyć cały układ do wybranej skali.'],
  ['Dlaczego nie oglądamy jądra przez teleskop?','Zewnętrzne warstwy są nieprzezroczyste. Wnętrze poznajemy z modeli sprawdzanych pomiarami, między innymi drganiami widocznej warstwy i neutrinami. Neutrina są bardzo słabo oddziałującymi cząstkami; niektóre powstają w reakcjach jądrowych i wydostają się prawie bez przeszkód.']
 ],'Słońce',2,'scale'),
 topic('swiatlo-slonca','Długa droga energii, krótki lot w próżni','Dlaczego światło tak długo ucieka?','randomwalk',[
  'Wnętrze Słońca jest zatłoczone. Promieniowanie oddziałuje z materią: zmienia kierunek, bywa pochłaniane, a materia emituje nowe fotony. Foton to porcja energii promieniowania. Nie należy wyobrażać sobie jednego niezmiennego promienia, który przez cały czas pamięta drogę od jądra do twojego oka. Przekazywana jest energia, a fotony i ich energie się zmieniają.',
  'Kroki w przypadkowych kierunkach dają niewielki postęp na zewnątrz. Szacunki transportu energii przez gęste wnętrze sięgają dziesiątek do setek tysięcy lat i zależą od modelu oraz od tego, jaki etap liczymy. W zewnętrznych warstwach pomaga ruch samej materii. Dopiero po opuszczeniu widocznej warstwy światło ma niemal pustą drogę do Ziemi: około 8 minut i 19 sekund. Długi transport wewnątrz nie oznacza, że w próżni światło porusza się powoli.'
 ],'Nie porównuj czasu przekazywania energii przez zatłoczoną gwiazdę z czasem prostego lotu światła w przestrzeni.',[
  ['Jak wyobrazić sobie losową wędrówkę?','Przejście przez pusty pokój jest szybkie. Jeśli po każdym kroku losujesz nowy kierunek, możesz długo krążyć, zanim dojdziesz do drzwi. W Słońcu kierunek zmieniają oddziaływania z materią, nie decyzje fotonu. To porównanie drogi, a nie twierdzenie, że światło chodzi jak człowiek.'],
  ['Czy zgaśnięcie reakcji byłoby widoczne po ośmiu minutach?','Nie w tak prosty sposób. Osiem minut dotyczy sygnału wychodzącego z okolic widocznej warstwy. Gwiazda ma ogromny zapas energii i jej warstwy reagują w różnych skalach czasu. Zmiana procesów w jądrze nie wyłącza natychmiast całej fotosfery.']
 ],'Strefa_promienista',3,null,'solar-light'),
 topic('aktywnosc','Gwiazda żyje także na zewnątrz','Plamy, rozbłyski i wiatr słoneczny.','activity',[
  'Na Słońcu są plamy: ciemniejsze, chłodniejsze obszary widocznej warstwy. Same nadal są bardzo gorące. Pole magnetyczne wpływa na ruch plazmy i może tworzyć rozległe struktury ponad fotosferą. Gdy układ pola gwałtownie się zmienia, uwalnia energię. Rozbłysk to nagły wzrost promieniowania; koronalny wyrzut masy jest z kolei wyrzuceniem dużej porcji plazmy.',
  'Słońce wysyła też stale wiatr słoneczny, czyli strumień cząstek, a nie powietrze takie jak wiatr na Ziemi. Pole magnetyczne Ziemi zmienia tory wielu naładowanych cząstek. Część energii trafia w górną atmosferę i może wywoływać zorze. Silne zaburzenia mogą wpływać na satelity i sieci energetyczne. Światło rozbłysku dociera po minutach, a materia wyrzutu zwykle znacznie później.'
 ],'Rozbłysk, wyrzut materii i stały wiatr to powiązane, ale różne zjawiska.',[
  ['Czy zorza to dziura w atmosferze?','Nie. Atomy i cząsteczki wysoko w atmosferze otrzymują energię, a potem oddają ją jako światło. Różne składniki i warunki dają różne kolory. Pole Ziemi kieruje część oddziaływań ku okolicom biegunowym.'],
  ['Czy można bezpiecznie patrzeć na Słońce?','Bez odpowiedniego certyfikowanego filtra słonecznego — nie. Zwykłe okulary przeciwsłoneczne nie wystarczają. Szczególnie groźne jest patrzenie przez lornetkę lub teleskop bez właściwego filtra z przodu instrumentu.']
 ],'Wiatr_słoneczny',2),
 topic('mapa','Od 0,39 do 30 AU','Osiem planet i jedna prędkość światła.','map',[
  'Od Słońca kolejno krążą: Merkury, Wenus, Ziemia, Mars, Jowisz, Saturn, Uran i Neptun. Pierwsze cztery są skaliste. Jowisz i Saturn to gazowe olbrzymy, Uran i Neptun — lodowe olbrzymy. Dalej są także planety karłowate, małe lodowe ciała i komety. Układ nie kończy się za ostatnią planetą.',
  'AU, czyli jednostka astronomiczna, to około 149,6 miliona kilometrów: skala odległości Ziemia–Słońce. Światło pokonuje 1 AU w około 499 sekund. Poniżej porównasz wszystkie planety i wyślesz umowny impuls. Liczymy drogę od Słońca do planety, nie od Ziemi do planety. Odległość Ziemia–Mars zmienia się znacznie w czasie, więc nie jest stale równa odległości Mars–Słońce.'
 ],'Czasy odnoszą się do umownych odległości od Słońca. To porównanie orbit, a nie aktualny zegar łączności z sondami.',[
  ['Dlaczego pokazujemy także zakres czasu?','Planety krążą po elipsach. Raz są bliżej Słońca, raz dalej. Główna wartość używa dużej półosi orbity: charakterystycznej odległości stosowanej w opisie jej rozmiaru. Zakres bierze najbliższy i najdalszy punkt uproszczonej orbity.'],
  ['Czy radio leci wolniej niż światło?','W próżni fale radiowe i światło widzialne rozchodzą się z tą samą prędkością. Różnią się długością fali, nie prędkością w pustce. Natychmiastowa odpowiedź z odległej sondy musi jeszcze pokonać drogę powrotną.']
 ],'Układ_Słoneczny',19,'light'),
 topic('merkur','Pierwsza planeta · mały skalisty świat','Merkury: duże jądro, cienka osłona.','merkur',[
  'Merkury jest najmniejszą z ośmiu planet i leży najbliżej Słońca. Jego stara powierzchnia jest pełna kraterów po uderzeniach. Niemal brak gęstej atmosfery sprawia, że ciepło trudno przenosi się z oświetlonej strony na nocną. W dzień skały mogą rozgrzewać się do około 430°C, nocą bardzo silnie stygną. Mimo bliskości Słońca nie jest najgorętszą planetą.',
  'Pod cienką skalną osłoną znajduje się wyjątkowo duże metaliczne jądro. Część wnętrza pozostaje płynna. Jeden obieg trwa około 88 ziemskich dni, ale obrót względem dalekich gwiazd około 59 dni. Pełny cykl od południa do kolejnego południa trwa około 176 dni: ruch obrotowy i orbitalny nakładają się. W wiecznie zacienionych kraterach przy biegunach może przetrwać lód.'
 ],'Bliskość Słońca nie wystarcza do ustalenia temperatury. Ogromne znaczenie ma atmosfera.',[
  ['Czy Merkury ma zawsze tę samą stronę zwróconą do Słońca?','Nie. Wykonuje trzy obroty względem gwiazd na dwa obiegi wokół Słońca. Ten rytm nazywamy rezonansem 3:2: po dwóch obiegach układ ustawienia się powtarza.']
 ],'Merkury',4,'body:merkur'),
 topic('wenus','Druga planeta · rozmiar podobny do Ziemi','Wenus: atmosfera zmienia wszystko.','wenus',[
  'Wenus jest podobna rozmiarem do Ziemi, ale przy powierzchni ma około 465°C. Gruba atmosfera, głównie z dwutlenku węgla, utrudnia ucieczkę ciepła. To silny efekt cieplarniany, nie dodatkowe źródło energii. Ciśnienie przy gruncie jest około 90 razy większe niż ziemskie. Jasna osłona chmur zawiera krople kwasu siarkowego; to nie ocean wody nad planetą.',
  'Model środka obejmuje skalną skorupę, gorący płaszcz i metaliczne jądro. Ich szczegóły są gorzej znane niż na Ziemi. Wenus obraca się bardzo powoli i przeciwnie niż większość planet. Obrót względem gwiazd trwa około 243 dni, dłużej niż jej 225-dniowy rok. Nie znaczy to, że odstęp między kolejnymi wschodami trwa tyle samo: wynika z połączenia obrotu i obiegu.'
 ],'Wenus jest gorętsza od Merkurego, choć krąży dalej od Słońca.',[
  ['Jak widzimy powierzchnię pod chmurami?','Radar wysyła fale radiowe i mierzy odbicie od gruntu. Tak zmapowano góry, równiny i wulkany. Mapa radarowa pokazuje własności odbicia, a nie prawdziwy kolor skał widziany oczami.']
 ],'Wenus',5,'body:wenus'),
 topic('ziemia','Trzecia planeta · nasz punkt odniesienia','Ziemia: skały, woda i ruch wnętrza.','ziemia',[
  'Ziemia ma skalną powierzchnię, rozległe oceany ciekłej wody i atmosferę głównie z azotu oraz tlenu. Woda, atmosfera i dopływ energii tworzą warunki dla znanego nam życia. Samo położenie w odpowiedniej odległości od gwiazdy nie gwarantuje jednak oceanu ani organizmów. Jedna masa i jeden promień Ziemi są w aplikacji wygodnymi jednostkami porównania planet.',
  'Cienka skorupa leży na grubym, przeważnie stałym płaszczu. Pod nim jest płynne jądro zewnętrzne oraz stałe jądro wewnętrzne, bogate w żelazo. Ruch przewodzącej cieczy pomaga wytwarzać pole magnetyczne. Powolne odkształcanie płaszcza wiąże się z ruchem płyt budujących powierzchnię. Ziemi poświęcony będzie osobny rozdział; tutaj traktujemy ją jako jedną z planet wspólnej historii.'
 ],'Gorące wnętrze nie oznacza, że pod całą skorupą rozciąga się płynna lawa.',[
  ['Dlaczego gorętszy środek może być stały, a warstwa wyżej płynna?','O stanie materii decyduje zarówno temperatura, jak i ciśnienie oraz skład. Ogromne ciśnienie w samym środku podnosi temperaturę topnienia żelaza na tyle, że może ono pozostawać stałe.']
 ],'Ziemia',6,'body:ziemia'),
 topic('mars','Czwarta planeta · ślady dawnej wody','Mars: mały świat z wielką przeszłością.','mars',[
  'Mars jest mniejszy od Ziemi i ma cienką atmosferę, głównie z dwutlenku węgla. Dzisiaj jego powierzchnia jest chłodna i sucha, ale zachowała doliny i minerały wskazujące na dawną ciekłą wodę. Rdzawy pył zawiera utlenione żelazo — podobny chemiczny powód czerwieni jak w znanej nam rdzy. Bieguny mają czapy lodowe, a krajobraz ogromne wulkany i kaniony.',
  'W środku modelujemy skorupę, skalny płaszcz i płynne, bogate w żelazo jądro. Fale drgań z lądownika InSight poprawiły ten obraz, ale dokładne granice nadal są badane. Mars nie ma dziś globalnego pola magnetycznego podobnego do ziemskiego. Dzień trwa około 24,6 godziny, rok 687 ziemskich dni. Dwa małe księżyce, Fobos i Deimos, mają nieregularne kształty.'
 ],'Ślady dawnej wody są ważnym dowodem historii środowiska; nie są dowodem odkrycia życia.',[
  ['Czy można oddychać na Marsie?','Nie. Atmosfera jest zbyt rzadka i ma nieodpowiedni dla nas skład. Potrzebne byłyby hermetyczne schronienia i układy podtrzymywania życia, a nie tylko ciepła kurtka.']
 ],'Mars',7,'body:mars'),
 topic('planetoidy','Pomiędzy Marsem a Jowiszem','Pas planetoid nie jest kosmicznym murem.','asteroids',[
  'Główny pas planetoid zawiera wiele skalistych i metalicznych ciał oraz planetę karłowatą Ceres. Są to zachowane składniki i produkty zderzeń z historii układu. Grawitacyjne zaburzenia Jowisza utrudniały zbudowanie w tym regionie jednej dużej planety. Nie należy przedstawiać całego pasa jako pewnej pozostałości jednej planety, która nagle wybuchła.',
  'Choć ciał jest dużo, odstępy są ogromne w porównaniu z ich rozmiarami. Sondy nie muszą lawirować jak w filmowym polu kamieni. Mały okruch w przestrzeni nazywamy meteoroidem. Gdy tworzy jasny ślad w atmosferze, widzimy meteor; część, która dociera do gruntu, jest meteorytem. To nie trzy całkiem niezależne rodzaje kosmicznych skał.'
 ],'Wielka liczba planetoid nie oznacza ciasnego tłoku. Większość pasa jest pustą przestrzenią.',[
  ['Czy wszystkie planetoidy są w głównym pasie?','Nie. Niektóre mają tory zbliżające je do Ziemi; inne dzielą obieg z planetami, na przykład trojańczycy Jowisza. To grupy orbit, a nie nazwy jednego rodzaju skały.'],
  ['Dlaczego Ceres jest planetą karłowatą?','Jest dość duża, by grawitacja nadała jej prawie kulisty kształt, ale nie zdominowała swojej okolicy orbitalnej. Reszta pasa nie jest jej gęstą atmosferą ani pierścieniem.']
 ],'Pas_planetoid',13),
 topic('jowisz','Piąta planeta · największy olbrzym','Jowisz: chmury nad oceanem wodoru.','jowisz',[
  'Jowisz ma około 318 mas Ziemi i jest największą planetą układu. Z daleka widzimy pasma chmur oraz wielkie burze, w tym Wielką Czerwoną Plamę. Szybki, około dziesięciogodzinny obrót pomaga porządkować atmosferę w pasy. To głównie wodór i hel, lecz Jowisz nie jest niedoszłym Słońcem, któremu wystarczyłoby podpalić gaz: ma za małą masę na trwałą syntezę wodoru.',
  'Pod chmurami ciśnienie i temperatura rosną. Nie ma wyraźnej skalnej powierzchni: wodór stopniowo staje się gęstym płynem, a głębiej wodorem metalicznym, który przewodzi prąd. Dane sondy Juno wskazują na rozległe, rozmyte wnętrze bogatsze w cięższe składniki, zmieszane z wodorem. Silne pole magnetyczne jest związane z ruchem przewodzącej materii. Przekrój przedstawia model, nie odsłonięte przez aparat warstwy.'
 ],'Gazowy olbrzym zawiera ogromnie ściśnięte płyny. Brak podłogi nie oznacza możliwości przelotu przez całą planetę.',[
  ['Czy mogę zanurzyć się między chmury i wyjść drugą stroną?','Nie. Narastające ciśnienie ściska, a wysoka temperatura niszczy obiekt. Opór otoczenia hamuje ruch i ogrzewa. Zwykła sonda lub człowiek nie zachowają kształtu przez taką podróż.']
 ],'Jowisz',8,'body:jowisz'),
 topic('saturn','Szósta planeta · jasne pierścienie','Saturn: lekki średnio, potężny w środku.','saturn',[
  'Saturn jest drugim co do wielkości olbrzymem. Składa się głównie z wodoru i helu, a otaczają go jasne pierścienie. Jego średnia gęstość jest mniejsza od gęstości wody. Nie znaczy to, że każda głęboka warstwa jest rzadka, ani że da się zbudować zwykły basen i umieścić w nim nienaruszoną planetę. Średnia łączy rozległą lżejszą otoczkę z dużo gęstszym wnętrzem.',
  'Pod chmurami rosną ciśnienie i temperatura. Są tam obszary gęstego i metalicznego wodoru. Drgania planety pozostawiają ślady w jej pierścieniach; z ich badań wnioskujemy o rozmytym, rozległym wnętrzu bogatszym w cięższe składniki. To pomaga odejść od zbyt prostego obrazu twardej kulki zamkniętej w balonie. Saturn oddaje także własne ciepło: nie cała emitowana energia jest odbitym światłem Słońca.'
 ],'Średnia gęstość całej planety i gęstość jej środka są czymś innym.',[
  ['Skąd własne ciepło planety bez gwiezdnej syntezy?','Część pochodzi z powstawania i powolnego kurczenia. W Saturnie znaczenie ma też rozdzielanie składników: hel może opadać przez wodór i uwalniać energię. Nie jest to spalanie paliwa jak w ognisku.']
 ],'Saturn',21,'body:saturn'),
 topic('spadanie','Co się dzieje pod chmurami olbrzyma?','Czy można w końcu zawisnąć?','descent',[
  'Wypór działa w cieczy i w gazie. Ciśnienie otoczenia jest większe od dołu niż od góry, więc pojawia się siła skierowana ku górze. Jej wielkość zależy od ciężaru wypartej materii. Gdy otoczenie jest rzadsze od średniej gęstości obiektu, sam wypór nie równoważy ciężaru. W gęstszym otoczeniu może stać się większy.',
  'Wyobraź sobie niezniszczalny przedmiot o stałej objętości. Jeśli trafi na warstwę o tej samej gęstości, wypór może zrównać się z jego ciężarem. Po wyhamowaniu mógłby tam pozostawać, a wcześniej kołysać się w górę i w dół. Człowiek nie jest takim przedmiotem: ściska się, ogrzewa i rozpada. W prawdziwym olbrzymie zmienia się też skład otoczenia i działają przepływy. Nie obiecujemy więc, że spadający człowiek po prostu bezpiecznie zawiśnie w atmosferze.'
 ],'Równowaga wyporu jest możliwa w modelu. Nie jest gwarantowanym przystankiem podczas realnego spadania w Jowisza.',[
  ['Czy opór i wypór to to samo?','Nie. Opór zależy od ruchu względem otoczenia i hamuje ten ruch. Może dać stałą prędkość spadania, która nadal nie jest zerowa. Wypór wynika z różnicy ciśnienia i istnieje także dla nieruchomego zanurzonego obiektu.'],
  ['Co znaczy gęstość i kg/m³?','Gęstość mówi, ile masy mieści się w danej objętości. 1000 kg/m³ to tona w sześcianie o boku jednego metra — blisko gęstości zwykłej wody. Obiekt o mniejszej średniej gęstości łatwiej unosi się w takiej wodzie.']
 ],'Siła_wyporu',12,'buoyancy'),
 topic('uran','Siódma planeta · lodowy olbrzym','Uran: oś niemal położona na boku.','uran',[
  'Uran jest większy średnicą od Neptuna, ale ma mniejszą masę. Jego oś jest przechylona o około 98°, więc obiega Słońce jak planeta tocząca się na boku. Daje to bardzo długie i skrajne pory roku. Jeden obieg zajmuje około 84 ziemskich lat. Pochylenie może być śladem dawnego zderzenia lub bardziej złożonej historii, a nie potwierdzonym filmem jednego znanego uderzenia.',
  'W atmosferze dominuje wodór i hel, z domieszką metanu pochłaniającego część czerwonego światła. To pomaga wyjaśnić niebieskozielony wygląd. Lodowy olbrzym nie oznacza zamarzniętej kuli: wewnątrz spodziewamy się gorących, gęstych mieszanin. Woda, amoniak i metan są tradycyjnymi składnikami modeli, ale udziały skał i podział warstw nie są rozstrzygnięte. Mamy znacznie mniej danych niż o Ziemi; przekrój jest jednym z uproszczonych obrazów.'
 ],'Nazwa „lodowy” opisuje rodzaj budulca, a nie zimny, twardy lód w całym środku.',[
  ['Czy biegun ma zimę przez kilkadziesiąt lat?','W okolicach biegunów mogą występować wieloletnie okresy oświetlenia i ciemności. Jedna czwarta 84-letniego obiegu to około 21 ziemskich lat. Pogoda i przepływ ciepła nie sprowadzają się jednak do prostego włącznika dnia i nocy.']
 ],'Uran',10,'body:uran'),
 topic('neptun','Ósma planeta · daleko, lecz nie spokojnie','Neptun: cztery godziny od Słońca.','neptun',[
  'Neptun krąży około 30 razy dalej od Słońca niż Ziemia. W tej odległości dopływ światła na taką samą powierzchnię jest około 900 razy mniejszy. Mimo to w atmosferze istnieją silne wiatry i zmienne burze. Planeta oddaje energię z wnętrza, a jej obrót i przepływy również wpływają na pogodę. Rok trwa około 165 ziemskich lat, więc człowiek nie przeżywa zwykle nawet jednego neptunowego obiegu.',
  'Neptun jest lodowym olbrzymem, podobnie jak Uran. Jego budowy nie należy traktować jako dokładnie poznanej kanapki o ostrych granicach. Pod wodorem i helem modelujemy gorące, gęste mieszaniny oraz cięższe centrum. Metan wpływa na barwę, ale mocno nasycone kolory niektórych zdjęć są także wynikiem sposobu obróbki. Neptun i Uran w widoku zbliżonym do naturalnego są bardziej podobne, niż sugerują popularne skrajnie niebieskie ilustracje.'
 ],'Słabe nasłonecznienie nie wyłącza energii wnętrza ani ruchu atmosfery.',[
  ['Skąd wiedzieliśmy, gdzie szukać Neptuna?','Zaburzenia orbity Urana pomogły przewidzieć położenie dalszej planety. W 1846 roku znaleziono ją teleskopowo blisko przewidzianego miejsca. To przykład połączenia obliczeń grawitacyjnych z rzeczywistą obserwacją.']
 ],'Neptun',11,'body:neptun'),
 topic('ksiezyce','Małe układy wokół planet','Księżyce mają własne historie.','moons',[
  'Naturalny satelita to ciało obiegające planetę lub inny większy obiekt. Nasz Księżyc jest skalisty. Europa przy Jowiszu i Enceladus przy Saturnie są światami z lodowymi powierzchniami i dowodami na wodę pod nimi. Tytan, również przy Saturnie, ma gęstą atmosferę oraz jeziora ciekłych węglowodorów, takich jak metan. Nie są to jeziora zwykłej ciekłej wody na powierzchni.',
  'Grawitacja działa nieco inaczej na bliższą i dalszą część księżyca. Tak powstają siły pływowe. Gdy kształt zmienia się podczas obiegu, wewnętrzne tarcie może ogrzewać ciało — podobnie jak wielokrotne zginanie ogrzewa materiał. To jedno ze źródeł ciepła pod lodem. Obecność oceanu tworzy ciekawe warunki do badań, lecz nie potwierdza istnienia życia.'
 ],'Księżyce nie są tylko dekoracją planet. Niektóre mają własną atmosferę, oceany i aktywne wnętrza.',[
  ['Dlaczego Księżyc pokazuje nam głównie jedną stronę?','Obraca się wokół osi w tym samym czasie, w jakim obiega Ziemię względem gwiazd. To obrót synchroniczny. Nie stoi nieruchomo: wykonuje obrót, dzięki któremu ta sama półkula pozostaje skierowana ku Ziemi.'],
  ['Czy zewnętrzna zamarznięta skorupa wyklucza wodę?','Nie. Izolujący lód, ciepło wnętrza i ogrzewanie pływowe mogą umożliwiać ciekłą wodę pod spodem. W każdym świecie trzeba osobno sprawdzać dane i model.']
 ],'Satelita_naturalny',22),
 topic('pierscienie','Osobne orbity miliardów okruchów','Pierścienie są cienkie i ruchome.','rings',[
  'Najbardziej widowiskowe pierścienie ma Saturn, ale posiadają je wszystkie cztery olbrzymy. Są zbudowane z wielu oddzielnych cząstek lodu, skał lub pyłu. Każda krąży po własnej orbicie. Bliższe zwykle obiegają planetę szybciej niż dalsze. Jasny pierścień nie jest więc sztywną obręczą, po której można spacerować.',
  'Zderzenia cząstek mogą osłabiać ruchy ponad i pod wspólną płaszczyzną, dając bardzo cienką strukturę w porównaniu z jej szerokością. Księżyce oddziałują grawitacyjnie, tworząc fale i przerwy. Blisko planety siły pływowe mogą utrudniać zlepienie luźnego materiału w większy księżyc. Historia pierścieni zależy od dostarczania i utraty materii; nie wszystkie powstały w tej samej chwili co planety.'
 ],'Różne szybkości obiegu cząstek i oddziaływanie księżyców rzeźbią pierścienie.',[
  ['Dlaczego pierścienie czasem prawie znikają na zdjęciu?','Gdy patrzymy na cienką warstwę niemal z boku, ma bardzo małą widoczną szerokość. Zmienia się geometria obserwacji, a nie nagle znika cały materiał.']
 ],'Saturn',9),
 topic('pluton','Pas Kuipera · za głównymi planetami','Pluton nie kończy listy światów.','pluto',[
  'Za Neptunem rozciąga się Pas Kuipera, rozległy region lodowo-skalnych ciał. Pluton jest jednym z jego mieszkańców i planetą karłowatą. Jest na tyle duży, by grawitacja zaokrągliła jego kształt, ale nie zdominował swojej okolicy orbitalnej. To kryterium odróżnia go w tej klasyfikacji od ośmiu planet. Nie oznacza, że jest nieciekawy albo że zniknął.',
  'Sonda New Horizons zobaczyła na Plutonie góry z lodu wodnego i rozległe równiny z lodów azotu. W tak zimnych warunkach różne substancje odgrywają role inne niż na Ziemi: lód wodny może budować twarde góry, a inne lody wolniej płyną. Duży towarzysz Charon wraz z Plutonem obiega wspólny środek masy leżący poza Plutonem. Dalej znamy jeszcze inne małe światy; to nadal część historii naszego układu.'
 ],'Planeta karłowata jest pełnoprawnym światem do zbadania. Nazwa opisuje klasyfikację orbity i kształtu.',[
  ['Czy Pluton może zderzyć się z Neptunem?','W obecnym układzie rezonans 3:2 utrzymuje ich powtarzające się ustawienia z dala od bliskich spotkań, a orbita Plutona jest także nachylona. Samo nakładanie się zakresów odległości od Słońca nie oznacza trafienia jednego ciała w drugie.']
 ],'Pluton',27),
 topic('komety','Zamrożony budulec z dalekich rejonów','Kometa budzi się przy Słońcu.','comet',[
  'Jądro komety jest małym ciałem zawierającym lody, pył i skały. Daleko od Słońca może być słabo aktywne. Przy zbliżaniu ogrzewanie sprawia, że część lodu przechodzi bezpośrednio w gaz — to sublimacja. Gaz porywa pył i tworzy rozmytą otoczkę. Materia nie pojawia się z niczego: opuszcza niewielkie jądro, które stopniowo ją traci.',
  'Ciśnienie promieniowania odpycha pył, a wiatr słoneczny wpływa na naładowany gaz. Mogą powstać dwa różne ogony: zakrzywiony pyłowy i bardziej prosty jonowy. Są skierowane ogólnie od Słońca, a nie zawsze do tyłu względem ruchu komety. Część komet pochodzi z rejonu Pasa Kuipera, inne prawdopodobnie z dużo odleglejszego obłoku Oorta.'
 ],'Długi ogon nie jest całym ciałem komety i nie musi wskazywać kierunku, z którego nadleciała.',[
  ['Czy spadająca gwiazda jest kometą?','Zwykle nie. Meteor to świecenie związane z małym okruchem wchodzącym w atmosferę. Roje meteorów powstają często wtedy, gdy Ziemia przecina strumień pyłu pozostawiony przez kometę. To pozostałości jej materii, a nie spadające prawdziwe gwiazdy.']
 ],'Kometa',23),
 topic('granice','Kilka różnych znaczeń słowa „koniec”','Gdzie kończy się nasz układ?','edge',[
  'Neptun nie jest ścianą na końcu Układu Słonecznego. Główna część Pasa Kuipera leży mniej więcej od 30 do 50 AU. Jeszcze dalej istnieją rozproszone ciała o bardzo wydłużonych orbitach. Inny rodzaj granicy to heliopauza: miejsce, gdzie wiatr słoneczny przestaje dominować nad otaczającym ośrodkiem międzygwiazdowym. Nie ma tam twardej powłoki.',
  'Dalekie komety wskazują na istnienie obłoku Oorta: bardzo rozległej, w przybliżeniu kulistej populacji lodowych ciał, od tysięcy do dziesiątek tysięcy AU i dalej, zależnie od modelu. Nie mamy zdjęcia całego obłoku. Sondy Voyager przekroczyły heliopauzę, lecz nie przeleciały przez cały obłok Oorta. Grawitacja Słońca słabnie stopniowo; nie wyłącza się nagle na jednej narysowanej linii.'
 ],'Koniec obszaru planet, koniec dominacji wiatru i daleki zasięg związanych ciał to różne granice.',[
  ['Czy obłok Oorta jest gęstą chmurą jak na rysunku?','Nie. To bardzo rozrzedzony zbiór oddzielnych ciał. Słowo obłok opisuje ich rozkład, nie mgłę wypełniającą przestrzeń. Wnioskujemy o nim głównie z orbit komet, a nie z fotografii świetlistej kuli wokół Słońca.']
 ],'Obłok_Oorta',15),
 topic('orbity','Grawitacja i ruch w bok','Dlaczego planety nie spadają na Słońce?','orbit',[
  'Planety właśnie spadają — ale mają też ruch w bok. Grawitacja wciąż zmienia kierunek ich ruchu, a one mijają środek zamiast trafić prosto w gwiazdę. Tak powstaje orbita. Pomyśl o piłce rzuconej coraz szybciej poziomo: im większa szybkość, tym dalej spada. Dla odpowiedniej orbity powierzchnia lub środek stale pozostaje „ominięty”.',
  'Bliższe planety krążą szybciej i mają krótszą drogę, dlatego ich lata są krótsze. Orbity są elipsami, choć wiele jest bliskich kołom, i wzajemnie się zaburzają. Planety nie potrzebują silnika do podtrzymywania samego ruchu; w niemal pustej przestrzeni nie ma ziemskiego tarcia, które szybko zatrzymuje rzuconą piłkę. Słońce też nie jest nieruchomym kołkiem: cały układ porusza się wokół wspólnego środka masy.'
 ],'Obieg to ciągły ruch pod wpływem grawitacji, a nie równowaga między przyciąganiem a brakiem przyciągania.',[
  ['Dlaczego większość planet krąży podobnie?','Odziedziczyły kierunek obiegu i przybliżoną płaszczyznę po wspólnym dysku. Późniejsze spotkania, migracje i zderzenia zmieniały szczegóły. Obroty wokół własnych osi, jak na Wenus czy Uranie, nie muszą wyglądać tak samo jak kierunek obiegu.']
 ],'Orbita',24),
 topic('pory-roku','Obrót, obieg i przechylenie osi','Rok to nie to samo co dzień.','seasons',[
  'Obrót planety wokół własnej osi pomaga wyznaczać dzień, a obieg wokół Słońca — rok. Ziemska oś jest przechylona o około 23,4° od kierunku prostopadłego do płaszczyzny orbity. W ciągu roku jej kierunek niewiele się zmienia. Dlatego raz północna, raz południowa półkula jest zwrócona bardziej ku Słońcu.',
  'Latem Słońce jest dłużej nad horyzontem i oświetla grunt bardziej stromo: energia skupia się na mniejszej powierzchni. Zimą dni są krótsze, a promienie padają bardziej ukośnie. Nie chodzi głównie o zmianę odległości: gdy północ ma zimę, południe ma lato, choć obie półkule znajdują się prawie tak samo daleko od Słońca. Mars i Saturn także mają pory roku, a mocno przechylony Uran — szczególnie skrajne.'
 ],'Na Ziemi pory roku wynikają przede wszystkim z przechylenia osi, nie z bliskości Słońca.',[
  ['Czy bliżej Słońca zawsze jest lato?','Ziemia przechodzi najbliżej Słońca na początku stycznia, gdy w Polsce jest zima. Odległość wpływa na dopływ energii, ale nie tłumaczy przeciwstawnych pór roku na półkulach.'],
  ['Co oznacza 84-letni rok Urana?','Jeden obieg trwa tyle co około 84 lata na Ziemi. Nie oznacza to, że sekundy na Uranie płyną 84 razy wolniej. Porównujemy czas dwóch różnych orbit.']
 ],'Pory_roku',20),
 topic('przyszlosc','Kolejne miliardy lat','Układ nie pozostanie taki na zawsze.','future',[
  'Słońce stopniowo zmienia swoje wnętrze i jasność. W bardzo dalekiej przyszłości większy dopływ energii pozbawi Ziemię warunków dla dzisiejszych oceanów i życia, zanim Słońce osiągnie największy rozmiar. Nie jest to prognoza pogody na konkretny dzień. Za około 5 miliardów lat wyczerpanie wodoru w centrum rozpocznie przejście ku czerwonym olbrzymom. Jądro i zewnętrzne warstwy reagują wtedy inaczej: środek się kurczy, otoczka rozdyma.',
  'Merkury i Wenus najpewniej zostaną pochłonięte. Los samej orbity Ziemi zależy od rywalizacji rozszerzania orbit przy utracie masy Słońca i oddziaływań z jego rozległą otoczką; bezpieczna, nadająca się do życia Ziemia nie przetrwa takiego etapu. Po późniejszych przemianach Słońce odda zewnętrzne warstwy. Zostanie biały karzeł, który będzie stygnąć. Słońce ma za małą masę, żeby wybuchnąć jako typowa supernowa zapadania jądra albo stworzyć czarną dziurę.'
 ],'Pozostanie mniejsza gwiezdna pozostałość i zmieniony układ. To historia miliardów lat, a nie nagłe zgaśnięcie jutro.',[
  ['Dlaczego utrata masy może rozszerzać orbity?','Gdy gwiazda powoli traci część masy, jej przyciąganie słabnie. Ocalające planety mogą przechodzić na większe orbity. W pobliżu olbrzyma znaczenie mają też pływy i opór jego warstw, więc nie wystarcza jedna prosta reguła dla każdego obiektu.'],
  ['Czy biały karzeł będzie małą wersją dzisiejszego Słońca?','Nie. To gęsta pozostałość o rozmiarze zbliżonym do Ziemi, z wielką masą. Nie prowadzi zwykłej syntezy wodoru w jądrze; przez bardzo długi czas oddaje zgromadzone ciepło. Szczegóły jego podtrzymywania opisuje rozdział o ewolucji gwiazd.']
 ],'Słońce',16)
];
export const questions=solarQuestions;
const f=(title,date,text,mode)=>[title,date,text,'solar-'+mode];
export const stories={
 'solar-birth':{title:'Od obłoku do ośmiu planet',subtitle:'9 animowanych kadrów · wspólne narodziny, różne światy',frames:[
  f('Materiał ma starszą historię','Przed 4,6 miliarda lat','Wodór, hel i pył zawierają też pierwiastki wytworzone wcześniej w gwiazdach. Z tego budulca powstanie nasz układ.','cloud'),
  f('Grawitacja zbiera obłok','Początek kurczenia','Gęstszy fragment przyciąga materiał. Spadanie ogrzewa środek; nie ma jeszcze ośmiu gotowych planet.','cloud'),
  f('Obrót i chłodzenie tworzą dysk','Młode Słońce','Gaz osiada w spłaszczonym układzie, zachowując obieg. W centrum rośnie przyszła gwiazda.','disk'),
  f('Małe ziarna budują większe ciała','Pierwsze miliony lat','Zderzenia i grawitacyjne skupianie pyłu tworzą budulec planet. Nie wszystkie zderzenia sklejają materiał.','disk'),
  f('Dalej można zachować więcej lodu','Różne warunki w dysku','Blisko jest goręcej; daleko dodatkowy stały materiał pomaga szybciej budować duże zalążki.','disk'),
  f('Olbrzymy zbierają gaz','Gaz musi jeszcze istnieć','Duże zalążki chwytają wodór i hel. Rozproszenie gazowego dysku kończy możliwość tak szybkiego wzrostu otoczek.','jowisz'),
  f('Skaliste światy dojrzewają','Zderzenia i ogrzewanie','Rosną planety skaliste. Gęstszy metal w gorącym wnętrzu oddziela się od lżejszych skał.','ziemia'),
  f('Zostaje mnóstwo małego budulca','Planetoidy i komety','Nie cała materia staje się dużymi planetami. Zachowane drobne ciała pomagają odtwarzać pradawną historię.','asteroids'),
  f('Dzisiejszy układ wciąż się zmienia','4,6 miliarda lat później','Planety krążą, Słońce świeci, komety tracą materię. Obecny układ jest etapem historii, nie jej nieruchomym finałem.','map')]},
 'solar-light':{title:'Od energii w jądrze do światła na Ziemi',subtitle:'9 animowanych kadrów · dwie zupełnie różne podróże',frames:[
  f('Synteza dostarcza energii','W jądrze','Lekkie jądra łączą się. Część masy przechodzi w energię; to nie spalanie wodoru z tlenem.','sun'),
  f('Nie ma prostej pustej drogi','Gęste wnętrze','Promieniowanie trafia na materię. Energia przechodzi między promieniowaniem i składnikami gwiazdy.','randomwalk'),
  f('Kierunek wciąż się zmienia','Bardzo wiele oddziaływań','Rozpraszanie, pochłanianie i nowa emisja sprawiają, że nie śledzimy jednego niezmiennego fotonu.','randomwalk'),
  f('Postęp na zewnątrz jest powolny','Dziesiątki do setek tysięcy lat','Wiele przypadkowych kroków daje długi czas przekazywania energii. Dokładna wartość zależy od modelu.','randomwalk'),
  f('Materiał także transportuje ciepło','Strefa konwekcyjna','Ogrzana materia wznosi się, chłodniejsza opada. To ruch materii, a nie pusta przestrzeń między planetami.','sun'),
  f('Światło opuszcza widoczną warstwę','Fotosfera','Wokół Słońca otoczenie jest znacznie bardziej przezroczyste. Zaczyna się szybka droga przez układ.','randomwalk'),
  f('Mijają około trzy minuty','Okolica orbity Merkurego','Odległość Merkurego zmienia się w czasie obiegu. Trzy minuty to przybliżenie, a nie stały czas każdego dnia.','merkur'),
  f('Energia dociera do Ziemi','Około 8 minut i 19 sekund','Światło pokonało około 1 AU. To opóźnienie obserwacji Słońca, a nie czas całego transportu od jądra.','ziemia'),
  f('Podróż trwa także dalej','Neptun: około 4 godzin','Ta sama prędkość światła, większa odległość. Radio w próżni rozchodzi się tak samo szybko.','map')]}
};
