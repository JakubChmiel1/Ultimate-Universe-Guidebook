import {earthScenes} from './earth-scenes.mjs';
import {earthQuestions} from './earth-questions.mjs';
// Original beginner lesson. Research and model limits: docs/chapter-7-sources.md.
export const sources=[
 ['NASA · Ziemia: budowa i własności','https://science.nasa.gov/earth/facts/'],
 ['NASA · powstanie Księżyca','https://science.nasa.gov/moon/formation/'],
 ['University of Chicago · narodziny Ziemi i Księżyca','https://news.uchicago.edu/explainer/formation-earth-and-moon-explained'],
 ['NASA · Księżyc i jego dawne wnętrze','https://science.nasa.gov/moon/facts/'],
 ['OpenStax · skład i wnętrze Ziemi','https://openstax.org/books/astronomy-2e/pages/8-1-the-global-perspective'],
 ['OpenStax · skorupa i płyty','https://openstax.org/books/astronomy-2e/pages/8-2-earths-crust'],
 ['NASA · geodynamo i ochrona magnetyczna','https://science.nasa.gov/science-research/earth-science/earths-magnetosphere-protecting-our-planet-from-harmful-space-energy/'],
 ['NASA · magnetosfera i jonosfera','https://science.nasa.gov/heliophysics/focus-areas/magnetosphere-ionosphere/'],
 ['NASA · warstwy atmosfery','https://science.nasa.gov/earth/earth-atmosphere/earths-atmosphere-a-multi-layered-cake/'],
 ['OpenStax · atmosfera i klimat','https://openstax.org/books/astronomy-2e/pages/8-3-earths-atmosphere'],
 ['NASA Glenn · model ciśnienia i temperatury','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/earth-atmosphere-equation-metric/'],
 ['NASA · dlaczego niebo jest niebieskie','https://spaceplace.nasa.gov/blue-sky/en/'],
 ['NASA · dlaczego gwiazdy migoczą','https://starchild.gsfc.nasa.gov/docs/StarChild/questions/question26.html'],
 ['OpenStax · co robi teleskop','https://openstax.org/books/astronomy-2e/pages/6-1-telescopes'],
 ['NASA · fazy Księżyca','https://science.nasa.gov/moon/moon-phases/'],
 ['NASA · zaćmienia','https://science.nasa.gov/moon/eclipses/'],
 ['NASA · pływy','https://science.nasa.gov/moon/tides/'],
 ['NASA Glenn · odrzut rakiety','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/rocket-thrust/'],
 ['OpenStax · orbity i ucieczka','https://openstax.org/books/astronomy-2e/pages/3-5-motions-of-satellites-and-spacecraft'],
 ['NASA · mikrograwitacja i wspólne spadanie','https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-microgravity-2/'],
 ['NASA · słabe zaburzenia w nieważkości','https://www.nasa.gov/centers-and-facilities/glenn/what-is-microgravity/'],
 ['NASA · światło i oddziaływanie z materią','https://science.nasa.gov/ems/03_behaviors/'],
 ['USGS · jak odtwarzamy wnętrze','https://pubs.usgs.gov/gip/interior/'],
 ['NASA Ames · sprężanie gazu i powrót','https://www.nasa.gov/ames/core-area-of-expertise-entry-systems/'],
 ['NASA Ames · działanie osłon cieplnych','https://www.nasa.gov/ames/entry-systems-and-technology-division/thermophysics-facilities-faq/']
];
const topic=(id,date,title,mode,text,takeaway,details,wiki,source,lab=null,story=null)=>({id,date,title,art:'earth-'+mode,caption:earthScenes[mode].caption,text,takeaway,details,wiki,source,lab,story});
export const topics=[
 topic('poczatek','Około 4,54 miliarda lat historii','Ziemia nie zaczęła jako błękitna kula.','accretion',[
  'W dysku wokół młodego Słońca małe ciała zbierały się w większe. Z kolejnych spotkań rosła przyszła Ziemia. Spadanie materii i zderzenia uwalniały energię, a rozpad niektórych jąder atomowych także ogrzewał wnętrze. Wczesny świat był wielokrotnie przebudowywany; nie miał od razu dzisiejszych oceanów, kontynentów i powietrza.',
  'W gorącym, częściowo stopionym budulcu gęstszy metal opadał ku środkowi, a lżejsze skały pozostawały wyżej. Tak planeta rozdzielała się na warstwy. Wiek około 4,54 miliarda lat wynika z porównywania materiału ziemskiego, meteorytowego i modeli przemian pierwiastków. Nie mamy kamery, która nagrała dzień narodzin Ziemi.'
 ],'Dzisiejsza powierzchnia jest późnym etapem bardzo długiej historii ogrzewania, zderzeń i stygnięcia.',[
  ['Skąd wiemy coś o czasie sprzed najstarszych zachowanych skał?','Porównujemy minerały i meteoryty z tej samej historii Układu Słonecznego. Rozpad promieniotwórczy działa jak mierzalny zegar przemian atomowych, ale trzeba sprawdzić, czy materiał zachował badane składniki.'],
  ['Czy od początku całe wnętrze było takie jak dzisiaj?','Nie. Zmieniały się temperatura, skład i stan materii. Rozdzielanie metalu i skał zaczęło się wcześnie, lecz wnętrze nadal ewoluuje. Dzisiejszy stały środek nie jest po prostu nietkniętą pierwszą kulką pyłu.']
 ],'Ziemia',2),
 topic('theia','Wczesna historia · wielkie zderzenie','Theia i narodziny naszego towarzysza.','theia',[
  'Najlepiej wsparta rodzina wyjaśnień powstania Księżyca zakłada wielkie zderzenie młodej Ziemi z innym zalążkiem planety. Nazywamy go Theią; w wielu modelach ma rozmiar zbliżony do Marsa. Energia spotkania mogła stopić i częściowo odparować skały. Część materiału trafiła na orbitę, skąd powstał Księżyc. To nie był gotowy glob spokojnie odłamujący się od zimnego kontynentu.',
  'Za takim pochodzeniem przemawiają między innymi podobieństwa składu skał ziemskich i księżycowych oraz ślady bardzo gorącej przeszłości Księżyca. Wciąż bada się kąt zderzenia, masę Thei, mieszanie materiału i dokładny czas wzrostu nowego ciała. Animacja pokazuje jedną klasę modeli, a nie pewny przebieg każdej sekundy pradawnego wydarzenia.'
 ],'Wielkie zderzenie jest silnie wspieranym wyjaśnieniem, lecz szczegółowa wersja historii nie jest zamknięta.',[
  ['Czy znaleźliśmy osobny kamień z etykietą „Theia”?','Nie. Wnioskujemy z pomiarów skał, ruchu i modeli zgodnych z fizyką. Theia to nazwa hipotetycznego ciała w tym wyjaśnieniu, a nie sfotografowana dziś planeta.'],
  ['Co znaczy podobny skład izotopowy?','Izotopy są odmianami tego samego pierwiastka różniącymi się liczbą neutronów w jądrze. Ich proporcje bywają śladem pochodzenia i mieszania materiału. Podobieństwo wymaga wyjaśnienia, ale samo nie daje jednego filmu zderzenia.']
 ],'Hipoteza_wielkiego_zderzenia',1,null,'earth-birth'),
 topic('ksiezyc','Gorący początek, stare ślady','Księżyc także miał ocean — magmy.','moonbirth',[
  'Materiał po zderzeniu pozostał częściowo związany z Ziemią. W różnych modelach zbiera się w Księżyc w różnym tempie. Młody glob był gorący, a badania skał wskazują na rozległy ocean magmy, czyli stopionych skał. Podczas stygnięcia jedne składniki opadały, inne krzepły wyżej, budując wczesną skorupę.',
  'Dzisiejsze jasne wyżyny i ciemne „morza” nie są dwiema połowami pokrytymi wodą. Ciemne obszary są głównie dawnymi basenami wypełnionymi lawą, która zastygła. Liczne kratery zachowują ślady uderzeń. Brak ziemskiej pogody i znacznie słabsze przetwarzanie powierzchni pomagają przechowywać te stare zapisy. Próbki Apollo pozwoliły porównać Księżyc z Ziemią bez zgadywania tylko po kolorze.'
 ],'Księżycowe morza są nazwą krajobrazu dawnych law, a nie oceanami ciekłej wody.',[
  ['Dlaczego zawsze widzimy podobną stronę?','Księżyc obraca się wokół osi w czasie podobnym do jednego obiegu względem gwiazd. To obrót synchroniczny. Naprawdę się obraca — właśnie dzięki temu utrzymuje podobne ustawienie względem Ziemi.'],
  ['Czy Księżyc nie ma żadnej atmosfery?','Ma skrajnie rozrzedzoną egzosferę: pojedyncze cząstki, a nie gęste powietrze. Nie tworzy to pogody, osłony i dźwiękowego otoczenia podobnego do ziemskiego.']
 ],'Księżyc',3),
 topic('oceany','Planeta stygnie i zmienia otoczkę','Skąd wzięły się oceany i powietrze?','oceans',[
  'Gdy gorąca Ziemia oddawała ciepło, powierzchnia mogła krzepnąć, a para wodna w odpowiednich warunkach skraplać się. Woda miała złożoną historię: znajdowała się w materiale budującym planetę, była uwalniana z wnętrza i dostarczana przez część małych ciał. Nie wystarcza opowieść, że jeden deszcz komet napełnił wszystkie oceany.',
  'Wulkany uwalniały gazy, a atmosfera i skały wymieniały składniki. Dzisiejszy tlen nie czekał w gotowym powietrzu od pierwszego dnia. Organizmy wykorzystujące światło do wytwarzania związków potrzebnych do życia — prowadzące fotosyntezę — z czasem silnie zmieniły skład otoczenia. Woda, powietrze, skały i życie nie rozwijały się jako cztery niezależne historie.'
 ],'Błękitna powierzchnia i tlenowe powietrze są wynikiem ewolucji planety oraz późniejszego życia.',[
  ['Czy sama woda wystarcza do istnienia życia?','Nie. Znane życie potrzebuje też odpowiedniej chemii, źródeł energii i warunków utrzymujących procesy. Odkrycie wody jest ważną wskazówką środowiska, a nie automatycznym potwierdzeniem organizmów.'],
  ['Dlaczego oceany nie uciekają w całości w kosmos?','Grawitacja wiąże planetę i atmosferę, a temperatura oraz ciśnienie umożliwiają ciekłą wodę. Część cząstek może uciekać z górnej atmosfery, ale nie oznacza to natychmiastowego zniknięcia całej wody.']
 ],'Hydrosfera',9),
 topic('sklad','Powierzchnia nie opisuje całej masy','Z czego naprawdę jest Ziemia?','composition',[
  'Z daleka widzimy błękit oceanu i chmury, lecz większość masy Ziemi to skały i metal. Ważnymi pierwiastkami są żelazo, tlen, krzem i magnez. Pierwiastek jest rodzajem atomu; związek chemiczny to atomy różnych pierwiastków połączone w substancję. Tlen związany w skale nie jest wolnym gazem, którym da się oddychać.',
  'Skład całej planety różni się od składu skorupy, oceanu i powietrza. W jądrze skupia się wiele żelaza, a w skalnych warstwach związki tlenu i krzemu. Woda i atmosfera mają niewielki udział w masie globu, mimo ogromnego znaczenia dla życia. Gdy porównujesz procenty, zawsze sprawdź, czy chodzi o masę całej Ziemi, liczbę cząsteczek powietrza czy powierzchnię oceanów.'
 ],'Procent masy, procent powierzchni i procent gazu opisują różne rzeczy.',[
  ['Czy ziemski tlen pochodzi tylko z powietrza?','Nie. Bardzo wiele atomów tlenu jest w minerałach i wodzie. Ta sama nazwa pierwiastka nie oznacza tej samej substancji ani tych samych własności.'],
  ['Co to są minerały i skały?','Minerał jest naturalną substancją o określonej budowie i składzie w pewnym zakresie. Skała jest zbiorem minerałów lub innego materiału geologicznego. Granit zawiera kilka rodzajów minerałów; nie jest jednym wielkim atomem.']
 ],'Ziemia',4),
 topic('wnetrze','Do środka jest około 6371 km','Cztery warstwy, różne stany materii.','interior',[
  'Skorupa jest cienka: ma od kilku do kilkudziesięciu kilometrów grubości. Pod nią rozciąga się płaszcz, sięgający około 2900 km głębokości. To głównie stała skała. Potrafi jednak bardzo powoli się odkształcać i przemieszczać w skali milionów lat. Nie żyjemy na cienkim wieczku nad jednym wielkim morzem płynnej lawy.',
  'Jądro zewnętrzne jest płynne i bogate w żelazo, z domieszką niklu oraz lżejszych składników. W samym środku leży stałe jądro wewnętrzne, o promieniu około 1220 km. Mimo bardzo wysokiej temperatury ogromne ciśnienie sprzyja jego stałemu stanowi. Dokładny skład i temperaturę odtwarzamy pośrednio. Wnętrze przechowuje ciepło powstania i przemian, a część ciepła skalnych warstw dostarcza rozpad promieniotwórczy.'
 ],'Gorąca materia nie musi być płynna: znaczenie mają także ciśnienie i skład.',[
  ['Dlaczego zewnętrzne jądro jest płynne, a jeszcze gorętszy środek stały?','Temperatura topnienia zależy od ciśnienia i składu. W centrum nacisk jest tak wielki, że stop żelaza może pozostawać stały mimo wyższej temperatury niż w warstwie nad nim.'],
  ['Czy dotarliśmy wiertłem do płaszcza lub jądra?','Najgłębsze odwierty mają rząd kilkunastu kilometrów, a nie tysięcy. Budowę poznajemy przez fale drgań, grawitację, pole magnetyczne, doświadczenia laboratoryjne i modele sprawdzane z pomiarami.']
 ],'Ziemia',22),
 topic('plyty','Powierzchnia, która nie jest jedną skorupą','Kontynenty jadą na ruchomych płytach.','plates',[
  'Sztywna zewnętrzna część Ziemi, czyli litosfera, obejmuje skorupę i najwyższą sztywną część płaszcza. Jest podzielona na płyty poruszające się zwykle o centymetry rocznie. Pod nimi znajduje się gorący materiał, który może wolno się odkształcać. Ruch płyt wiąże się z całym obiegiem ciepła i siłami grawitacyjnymi, także z opadaniem chłodnych fragmentów.',
  'Płyty mogą się rozsuwać, zderzać lub przesuwać obok siebie. Przy rozsuwaniu tworzy się nowa skorupa oceaniczna. Gdy jedna część zanurza się pod drugą, zachodzi subdukcja. Granice skupiają wiele trzęsień, wulkanów i gór, ale nie każde trzęsienie i nie każdy wulkan leżą na tej samej klasie granicy. Magma jest lokalnie stopioną skałą we wnętrzu; lawa to taka materia po wydostaniu na powierzchnię.'
 ],'Płyta to nie sam kontynent, a pod płytami nie ma jednolitego płynnego oceanu magmy.',[
  ['Dlaczego stała skała może się przemieszczać?','Przez krótki czas jest sztywna, ale przy wysokiej temperaturze i długotrwałym nacisku jej struktura powoli się odkształca. Różnica między sekundą a milionem lat jest tu kluczowa.'],
  ['Skąd bierze się trzęsienie?','Skały gromadzą naprężenia, czyli wewnętrzne siły związane z odkształceniem. Gdy fragmenty nagle się przesuwają, część energii rozchodzi się jako drgania. Nie trzeba, by cała płyta stała się płynna.']
 ],'Tektonika_płyt',5),
 topic('fale','Drgania jako prześwietlenie planety','Jak zaglądamy tam, gdzie nie sięga wiertło?','seismic',[
  'Trzęsienia wysyłają fale sejsmiczne, czyli drgania przechodzące przez Ziemię. Czujniki — sejsmometry — zapisują ich nadejście. Fale P ściskają i rozciągają materiał wzdłuż kierunku ruchu. Fale S odkształcają go poprzecznie. Mają różne prędkości i inaczej reagują na stan oraz skład warstw.',
  'Fale S nie przechodzą bezpośrednio przez płynne jądro jako fale poprzeczne, natomiast fale P potrafią przenosić się przez płyny i zmieniają tam tor oraz szybkość. Porównując wiele trzęsień i stacji, odtwarzamy granice oraz stany warstw. To przypomina wnioskowanie o wnętrzu przedmiotu po tym, jak przenosi drgania, a nie fotografowanie tysiące kilometrów pod nogami.'
 ],'Różne zachowanie fal daje sprawdzalne wskazówki, że jądro zewnętrzne jest płynne.',[
  ['Czy cień sejsmiczny znaczy, że w Ziemi jest pusta dziura?','Nie. To obszar, gdzie dany rodzaj bezpośredniej fali nie dociera w prosty oczekiwany sposób, bo zmienia tor lub nie przechodzi przez płynną warstwę. Istnieją też fale odbite i przekształcone.'],
  ['Czy jedno trzęsienie wystarcza do całej mapy?','Nie. Potrzeba wielu danych, porównania różnych tras i modeli. Dodatkowe wskazówki dają grawitacja, pole magnetyczne oraz doświadczenia z materiałem pod wysokim ciśnieniem.']
 ],'Fale_sejsmiczne',22),
 topic('dynamo','Ruch ciekłego metalu głęboko pod nami','Skąd bierze się pole magnetyczne?','dynamo',[
  'W płynnym jądrze zewnętrznym porusza się przewodzący metal. Różnice temperatury i składu pomagają napędzać ruch, a obrót Ziemi go organizuje. Ruch przewodnika i pola może wytwarzać prądy elektryczne, które z kolei podtrzymują pole. Ten sprzężony proces nazywamy geodynamem. To nie stały magnes sztabkowy włożony do środka planety.',
  'Pole ma skomplikowaną budowę i zmienia się z czasem. Bieguny magnetyczne nie pokrywają się dokładnie z geograficznymi końcami osi obrotu. W historii zdarzały się odwrócenia ich układu, lecz nie oznaczało to obrócenia całej Ziemi do góry nogami. Skały mogą zachowywać zapis dawnych kierunków pola i pomagać odczytywać historię planety.'
 ],'Ruch przewodzącego płynu, prądy i pole wzajemnie się podtrzymują.',[
  ['Dlaczego nie wystarczy powiedzieć „żelazo jest magnesem”?','Gorące żelazo w ziemskim wnętrzu nie zachowuje się po prostu jak chłodny trwały magnes na lodówce. Kluczowy jest ruch przewodzącego materiału i układ prądów elektrycznych.'],
  ['Czy odwrócenia mają regularny termin?','Nie. Ich odstępy w zapisie geologicznym są bardzo nierówne. Nie da się wyznaczyć daty kolejnego przez prosty licznik „co tyle samo lat”.']
 ],'Pole_magnetyczne_Ziemi',6),
 topic('ochrona','Dwie różne osłony, żadna nie jest absolutna','Pole i atmosfera chronią na inne sposoby.','shield',[
  'Wiatr słoneczny jest strumieniem naładowanych cząstek. Ziemskie pole zmienia tory wielu z nich, a oddziaływanie pola i przepływu tworzy magnetosferę: rozległy obszar naszego magnetycznego otoczenia. Od strony Słońca jest ściskany, po nocnej stronie wydłuża się w ogon. Część cząstek bywa uwięziona, a część energii przenika do środka.',
  'Atmosfera jest osobną warstwą ochrony. Ozon pochłania znaczną część groźnego ultrafioletu, a inne gazy pochłaniają kolejne pasma promieniowania i oddziałują z cząstkami. Pole magnetyczne nie zatrzymuje zwykłego światła słonecznego jak nieprzezroczysta parasolka. Nie każda bardzo energetyczna cząstka jest zatrzymana; osłona jest złożona i nie jest stuprocentowo szczelna. W jej obrębie również działają satelity narażone na pogodę kosmiczną.'
 ],'Pole przede wszystkim zmienia ruch naładowanej materii; atmosfera pochłania wiele fal i hamuje część cząstek.',[
  ['Czy pasy radiacyjne to dodatkowa bezpieczna ściana?','Nie. Pasy Van Allena zawierają uwięzione energetyczne cząstki. Są częścią magnetycznego otoczenia i mogą być niebezpiecznym środowiskiem dla urządzeń oraz ludzi. Nie są stałą materialną powłoką.'],
  ['Czy wystarczy mieć pole, żeby planeta nadawała się do życia?','Nie. Znaczenie mają także atmosfera, temperatura, woda, skład, historia i wiele innych warunków. Nie wolno z jednego elementu robić całego wyjaśnienia losu Ziemi, Wenus i Marsa.']
 ],'Magnetosfera',7),
 topic('zorze','Gdy kosmiczne otoczenie staje się widoczne','Zorza jest światłem ziemskiego gazu.','aurora',[
  'W magnetosferze energia i cząstki są przemieszczane przez zmienne pole oraz wiatr słoneczny. Część cząstek dociera wzdłuż kierunków pola ku górnej atmosferze, zwłaszcza w okolicach polarnych. Zderzenia przekazują energię atomom i cząsteczkom. Kiedy gaz ją oddaje jako światło, widzimy zorzę.',
  'Tlen i azot mogą dawać różne barwy, zależnie od wysokości i warunków. To nie dziura w atmosferze, płomień w próżni ani odbicie lodu. Silne zaburzenia magnetycznego otoczenia mogą wpływać na łączność, nawigację, satelity i sieci energetyczne. Piękny widok na niebie jest częścią większego oddziaływania Słońca z Ziemią.'
 ],'Zorza świeci w naszej atmosferze, ale energię jej zjawisk trzeba rozumieć wraz z magnetosferą i Słońcem.',[
  ['Czy zawsze widać dokładnie takie kolory jak na zdjęciu?','Nie. Oko słabo rozpoznaje barwy słabych zjawisk. Aparat może dłużej zbierać światło i rejestrować intensywniejsze kolory. Zdjęcie i widok gołym okiem nie są tą samą metodą pomiaru.'],
  ['Czy każda zorza oznacza koniec ochrony Ziemi?','Nie. Oddawanie i przepływ energii są normalną częścią działania tego układu. Znaczenie ma skala i przebieg zaburzeń, nie samo pojawienie się świateł.']
 ],'Zorza_polarna',6),
 topic('powietrze','Żyjemy na dnie oceanu gazu','Powietrze to głównie azot, nie tlen.','air',[
  'Suche powietrze blisko powierzchni składa się w przybliżeniu z 78% azotu i 21% tlenu. Pozostałą część tworzą głównie argon oraz niewielkie ilości innych gazów, w tym dwutlenku węgla. Te udziały odnoszą się do składu gazu, a nie do procentu masy całej Ziemi. Para wodna jest zmienna, więc oddzielamy ją w tym prostym porównaniu.',
  'Mała ilość gazu nie oznacza małego znaczenia. Ozon silnie pochłania pewne fale ultrafioletu, a para wodna i dwutlenek węgla wpływają na przepływ ciepła. Azot i tlen są najczęściej cząsteczkami z dwóch atomów, a ozon składa się z trzech atomów tlenu. Różne połączenie atomów zmienia własności substancji.'
 ],'Skład, ciśnienie i temperatura są trzema różnymi cechami powietrza.',[
  ['Czy wodór, tlen i woda są tym samym?','Nie. Woda jest związkiem wodoru i tlenu. Samo rozdzielenie wody na pierwiastki wymaga energii i odpowiednich procesów; nazwy jej składników nie oznaczają, że w szklance znajduje się mieszanka dwóch zwykłych gazów.'],
  ['Dlaczego trzeba dopisać słowo „suche”?','Bo udział pary wodnej zmienia się z miejscem i pogodą. Bez tego dopisku prosta suma stałych procentów byłaby myląca.']
 ],'Atmosfera_Ziemi',9),
 topic('warstwy','Od pogody do skrajnie rzadkich cząstek','Atmosfera ma warstwy, ale nie sufity.','layers',[
  'W troposferze żyjemy i powstaje większość pogody. Jej wysokość zmienia się: zwykle od kilku do kilkunastu kilometrów zależnie od miejsca i warunków. Wyżej jest stratosfera, sięgająca około 50 km, z obszarem zwiększonej ilości ozonu. W mezosferze, mniej więcej do 80–85 km, świeci wiele meteorów wchodzących w atmosferę.',
  'Dalej zaczyna się termosfera, gdzie powietrze jest bardzo rzadkie, występują zorze i krąży ISS. Wysoka temperatura pojedynczych cząstek nie oznacza otoczenia jak gęsty piec. Egzosfera stopniowo przechodzi w jeszcze rzadsze otoczenie. Jonosfera, czyli obszar z wieloma jonami i elektronami, nakłada się na części warstw termicznych; nie jest po prostu szóstą równą półką. Granice i warunki zmieniają się w czasie.'
 ],'Podział warstw pomaga opisywać zmiany temperatury i gazu; nie wyznacza materialnych ścian.',[
  ['Dlaczego ozon jest ważny?','W stratosferze pochłania dużą część promieniowania UV szkodliwego dla życia. Nie blokuje całego światła ani nie jest zasłoną z litej materii. Ten sam rodzaj substancji w różnych miejscach może pełnić różne role.'],
  ['Czy na orbicie naprawdę nie ma ani jednej cząstki?','Nie. Wokół niskich orbit nadal jest bardzo rzadki gaz. Daje niewielki opór, który przez długi czas może obniżać orbitę i wymagać korekt.']
 ],'Atmosfera_Ziemi',8),
 topic('cisnienie','Wyżej jest mniej powietrza nad tobą','Ciśnienie maleje, zanim dotrzesz do kosmosu.','pressure',[
  'Powietrze ma masę i jest utrzymywane przez grawitację. Jego cząstki uderzają w otoczenie, tworząc ciśnienie. Dolna warstwa ma nad sobą większy słup gazu niż warstwa wysoko w górach. Dlatego zwykle jest gęstsza i ma większe ciśnienie. To stopniowa zmiana, a nie nagłe wyłączenie atmosfery na jednej wysokości.',
  'W próżni nie ma dostatecznie gęstego ośrodka, by dźwięk rozchodził się jak w powietrzu. Światło nie potrzebuje takiego ośrodka i nadal dociera. Rakieta może być słyszana w atmosferze, a wewnątrz statku drgania oraz powietrze także przenoszą dźwięki. Filmowy huk pomiędzy odległymi statkami w pustej przestrzeni nie jest właściwym modelem. Kalkulator poniżej pokazuje ciśnienie w uproszczonej standardowej atmosferze.'
 ],'Próżnia nie „zasysa” sama z siebie. Różnica ciśnień może wypychać gaz z miejsca o wyższym ciśnieniu.',[
  ['Co znaczy hPa?','Hektopaskal to jednostka ciśnienia: 100 paskali. Na poziomie morza model przyjmuje 1013,25 hPa. Rzeczywista pogoda może dać inną wartość; to nie prognoza dla twojej miejscowości.'],
  ['Czy temperatura zawsze maleje do samego kosmosu?','Nie. W różnych warstwach gaz inaczej pochłania energię, więc temperatura może ponownie rosnąć. Prostego trendu z troposfery nie wolno przedłużać na całą atmosferę.']
 ],'Ciśnienie_atmosferyczne',10,'air'),
 topic('klimat','Energia łączy ocean, powietrze i powierzchnię','Ziemia musi też oddawać ciepło.','climate',[
  'Światło Słońca dostarcza energię. Część odbijają chmury, lód, lądy i atmosfera, a część zostaje pochłonięta. Ogrzana Ziemia emituje promieniowanie cieplne, głównie podczerwień. Niektóre gazy je pochłaniają i emitują, przez co utrudniają odpływ energii z powierzchni. To efekt cieplarniany, nie tworzenie energii z niczego.',
  'Naturalny efekt cieplarniany jest ważną częścią warunków naszego świata. Zmiana ilości gazów może jednak przesunąć równowagę i temperatury. Oceany magazynują i przenoszą energię, lód wpływa na odbicie światła, a obieg wody łączy te części. Pogoda jest stanem w danej chwili; klimat opisuje wzory i statystykę wielu lat. Jeden chłodny dzień nie opisuje sam całego klimatu.'
 ],'Powierzchnia, atmosfera i oceany wymieniają energię. Nie działają jako osobne termostaty.',[
  ['Co to jest albedo?','To udział docierającego światła, który dany obszar odbija. Jasny śnieg zwykle odbija więcej niż ciemny ocean. Reszta energii może zostać pochłonięta lub przejść dalej, zależnie od materiału.'],
  ['Czy cząsteczka gazu zatrzymuje energię na zawsze?','Nie. Energia jest przekazywana i emitowana. Efekt wynika z całej drogi energii przez układ, a nie z zamknięcia jednego promienia w wiecznym pudełku.']
 ],'Efekt_cieplarniany',9),
 topic('niebo','Patrzymy przez własną planetarną osłonę','Dlaczego dzień zasłania większość gwiazd?','sky',[
  'Słoneczne światło zawiera wiele długości fal, czyli także różne barwy. Cząsteczki powietrza rozpraszają krótsze fale silniej niż dłuższe. Rozproszone światło dociera z wielu kierunków i rozjaśnia niebo. Widzimy je zwykle jako błękitne. Nie jest to przede wszystkim odbicie oceanu ani dowód, że kosmiczna pustka ma niebieski kolor.',
  'W dzień gwiazdy nie gasną. Ich słaby blask ginie na jasnym tle rozproszonego światła. Przy zachodzie światło Słońca przechodzi dłuższą drogę przez atmosferę i traci z bezpośredniej wiązki więcej krótkich fal, dlatego często pozostaje czerwień i pomarańcz. W przestrzeni ponad gęstą atmosferą nie ma tak jasnego błękitnego tła. Aparat może jednak nie rejestrować słabych gwiazd przy ekspozycji dobranej do jasnej Ziemi.'
 ],'Widok kosmosu zależy od źródła światła, atmosfery, oka i ustawień aparatu.',[
  ['Czy niebo powinno być fioletowe, skoro krótsze fale rozpraszają się silniej?','Znaczenie ma również ilość różnych fal w świetle słonecznym i czułość oka. Nie wystarczy wybrać jednej najmniejszej długości fali i uznać jej za cały widoczny kolor.'],
  ['Czy mogę bez filtra patrzeć na Słońce przez teleskop?','Nie. Do obserwacji Słońca potrzebny jest odpowiedni certyfikowany filtr słoneczny i właściwa konfiguracja instrumentu. Zwykłe okulary przeciwsłoneczne nie zastępują takiej ochrony.']
 ],'Rozpraszanie_Rayleigha',11),
 topic('noc','Obserwator jedzie razem z obracającą się Ziemią','Niebo się przesuwa, gwiazdy migoczą.','night',[
  'Ziemia obraca się, więc patrzymy kolejno w różne kierunki. Gwiazdy pozornie przesuwają się po łukach; na długiej ekspozycji mogą tworzyć smugi. W ciągu roku zmienia się także nocny kierunek patrzenia względem Słońca. Gwiazdozbiór jest obszarem nieba i widocznym wzorem, a nie grupą gwiazd obowiązkowo położonych blisko siebie.',
  'Powietrze ma zmienną temperaturę i gęstość. Jego ruch nieznacznie ugina drogę światła i powoduje migotanie punktów gwiazd. Atmosfera, chmury i łuna sztucznego oświetlenia ograniczają widok. Zdjęcie zbierające światło przez wiele sekund lub godzin może pokazać barwy i słabe obiekty, których oko nie dostrzega w tej samej chwili. To różne sposoby rejestrowania tego samego nieba.'
 ],'Migotanie gwiazdy na niebie zwykle mówi o ziemskim powietrzu, a nie o zmianie jej mocy co ułamek sekundy.',[
  ['Dlaczego planety często migoczą mniej?','Mają małą, ale rozciągłą widoczną tarczę, a nie prawie punktowy obraz jak większość gwiazd. Zaburzenia z różnych fragmentów częściowo się uśredniają. Nisko nad horyzontem planety również mogą wyraźnie migotać.'],
  ['Dlaczego w mieście widzę mniej gwiazd?','Rozproszone sztuczne światło rozjaśnia tło. Słaby sygnał trudniej wtedy odróżnić. Zwiększenie powiększenia nie usuwa automatycznie całej łuny ani zachmurzenia.']
 ],'Scyntylacja',12),
 topic('teleskopy','Każda długość fali niesie inne informacje','Teleskop to przede wszystkim zbieracz sygnału.','telescope',[
  'Większe lustro lub soczewka może zebrać więcej światła niż oko. Instrument kieruje je do detektora, który rejestruje sygnał. Powiększenie obrazu jest tylko częścią zadania: ważne są też szczegóły, czułość i badane długości fal. Jasny punkt na zdjęciu nie musi oznaczać, że rozdzieliliśmy powierzchnię dalekiej gwiazdy.',
  'Atmosfera przepuszcza światło widzialne i część fal radiowych, lecz zasłania wiele innych pasm. Dlatego część teleskopów działa na ziemi, a inne wysyłamy ponad atmosferę. Teleskop kosmiczny nie musi patrzeć wyłącznie oczami widzialnego światła. Barwy przypisane podczerwieni lub promieniowaniu rentgenowskiemu pomagają czytać dane, ale nie są obietnicą takiego koloru dla ludzkiego oka.'
 ],'Dobieramy instrument do pytania i rodzaju sygnału. Jeden aparat nie widzi wszystkiego.',[
  ['Dlaczego patrzenie daleko jest patrzeniem w przeszłość?','Światło potrzebuje czasu na podróż. Księżyc oglądamy z opóźnieniem około 1,3 sekundy, Słońce około ośmiu minut, a odległe galaktyki takimi, jakie były znacznie dawniej. Teleskop nie usuwa tego czasu.'],
  ['Czy obrazy radiowe są fałszywe?','Nie. Są obrazami rzeczywistych pomiarów innych fal. Należy tylko powiedzieć, jaki instrument je zebrał, jak przypisano barwy i czego nie rozdzielono. Fałszem byłoby podpisanie takiego obrazu jako widoku gołym okiem.']
 ],'Teleskop',13),
 topic('horyzont','Widok z gruntu i z orbity','Im wyżej jesteś, tym dalej sięga horyzont.','horizon',[
  'Ziemia jest w przybliżeniu kulą, nie idealnie płaską sceną. Linia wzroku w pewnym kierunku tylko dotyka powierzchni, a dalszy grunt jest zasłaniany przez krzywiznę. To geometryczny horyzont. Gdy podnosisz punkt obserwacji, miejsce styku przesuwa się dalej. Nie trzeba najpierw przekroczyć jednej magicznej granicy, aby widok zaczął się zmieniać.',
  'W rzeczywistości przeszkadzają lub pomagają góry, chmury i załamanie światła w powietrzu. Kalkulator poniżej celowo pomija te efekty i używa gładkiej kuli. Odróżnia prostą linię od oka do horyzontu od drogi mierzonej po powierzchni. Z orbity można zobaczyć ogromny fragment planety, ale nie całą powierzchnię Ziemi naraz.'
 ],'Wysokość zmienia widoczny fragment globu. Horyzont nie jest krawędzią samej planety.',[
  ['Czy zdjęcie z bardzo szerokiego obiektywu zawsze pokazuje prawdziwą krzywiznę?','Nie. Obiektyw może ją wzmacniać lub zmieniać geometrię. Wniosek o kształcie Ziemi opiera się na wielu pomiarach, nie na jednym wybranym zdjęciu z nieznanym obiektywem.'],
  ['Dlaczego mamy dwa wyniki odległości?','Prosty odcinek do widocznego punktu i łuk po powierzchni to dwie różne drogi. Przy małej wysokości są podobne; na dużej różnica rośnie.']
 ],'Horyzont',4,'horizon'),
 topic('fazy','Około 29,5 dnia między kolejnymi nowiami','Fazy Księżyca nie są cieniem Ziemi.','phases',[
  'Słońce oświetla w przybliżeniu połowę Księżyca. Podczas jego obiegu zmienia się kąt, pod jakim tę połowę widzimy. Przy nowiu oświetlona strona jest skierowana głównie od nas. Przy pełni widzimy ją niemal w całości. Pomiędzy nimi pojawiają się sierpy i kwadry. To geometria oświetlenia, a nie codzienne gaszenie kawałka globu.',
  'Cień Ziemi pada na Księżyc podczas zaćmienia Księżyca. Księżyc może też zasłonić Słońce dla części Ziemi podczas zaćmienia Słońca. Nie dzieje się to przy każdej pełni i każdym nowiu, ponieważ orbita Księżyca jest nachylona do płaszczyzny ziemskiego obiegu. Około 29,5 dnia do powtórzenia fazy nie jest tym samym co około 27,3 dnia obiegu względem dalekich gwiazd: Ziemia też zdążyła przesunąć się wokół Słońca.'
 ],'Zwykła faza pokazuje widoczną część oświetlonej półkuli. Zaćmienie jest dodatkowym szczególnym ustawieniem.',[
  ['Co znaczy pierwsza kwadra, skoro widzę pół tarczy?','Nazwa dotyczy około jednej czwartej drogi przez cykl faz od nowiu. Oświetlona jest wtedy w przybliżeniu połowa tarczy widzianej z Ziemi.'],
  ['Dlaczego zaćmiony Księżyc może być czerwony?','Część światła przechodzi przez ziemską atmosferę, ulega załamaniu i trafia w cień. Krótsze fale silniej wypadają z bezpośredniej drogi, więc dociera więcej czerwieni. Nie jest to zapalanie się Księżyca.']
 ],'Fazy_Księżyca',14,'moon'),
 topic('plywy','Ziemia i Księżyc wpływają na siebie','Pływy zmieniają też bardzo długi zegar.','tides',[
  'Grawitacja Księżyca nie przyspiesza każdej części Ziemi jednakowo. Bliższa strona jest przyciągana silniej niż środek, a dalsza słabiej. Te różnice tworzą oddziaływanie pływowe. W prostym modelu powstają dwa wybrzuszenia względem wspólnego ruchu planety. Nie chodzi tylko o wodę zasysaną w jeden stożek pod Księżycem.',
  'Prawdziwe pływy zależą także od Słońca, kształtu brzegów, głębokości oceanów i przepływów, więc rysunek dwóch wybrzuszeń nie jest lokalnym rozkładem morza. Długotrwałe oddziaływanie rozprasza energię i wymienia ruch między obrotem Ziemi a orbitą Księżyca. Nasz dzień powoli się wydłuża, a Księżyc obecnie oddala się średnio o kilka centymetrów rocznie. Tego tempa nie wolno bez zmian mnożyć przez całą przeszłość.'
 ],'Liczy się różnica przyciągania i ruch całego układu, a nie tylko siła w jednym punkcie.',[
  ['Czy pływy działają tylko na wodę?','Nie. Stała Ziemia również nieco się odkształca. Woda jest dla nas szczególnie widocznym przykładem, ale różnice grawitacji działają na całą materię.'],
  ['Dlaczego najbliższa pełnia nie wyznacza sama poziomu każdego portu?','Oceany reagują dynamicznie, a wybrzeża i głębokości zmieniają przebieg fal. Dokładne lokalne pływy wymagają pomiarów i modeli danego akwenu.']
 ],'Pływy_morskie',16),
 topic('granica','Wysokość nie jest tym samym co orbita','Gdzie zaczyna się kosmos?','boundary',[
  'Powietrze stopniowo rzednie. Jedną z umownych granic kosmosu jest linia Kármána na wysokości 100 km. Inne zastosowania mogą przyjmować inną umowę. Na tej kresce nie kończy się cała atmosfera i nie znika grawitacja. Ziemia przyciąga także znacznie dalej niż niska orbita.',
  'Można wznieść się wysoko i potem spaść z powrotem: to lot suborbitalny. Aby przez dłuższy czas obiegać planetę, trzeba mieć też odpowiedni ruch w bok. Balon wysoko w atmosferze nie staje się automatycznie satelitą. Z kolei satelita nie potrzebuje znajdować się poza wszelkim gazem, choć nawet rzadkie powietrze może z czasem zmienić jego orbitę.'
 ],'Przekroczenie umownej wysokości i osiągnięcie orbity są różnymi osiągnięciami.',[
  ['Czy na 100 km człowiek nagle staje się nieważki?','Nie od samego przekroczenia kreski. Odczucie ciężaru zależy od tego, jak jesteś podpierany i jak się poruszasz. Swobodne spadanie może dawać nieważkość także niżej.'],
  ['Czy grawitacja ma jedną końcową granicę?','Nie w tym prostym sensie. Słabnie z odległością, a przy większych dystansach znaczenie innych ciał może być ważniejsze. Nie istnieje ściana, za którą ziemskie przyciąganie nagle wynosi zero.']
 ],'Linia_Kármána',8),
 topic('rakieta','Trzeba zmienić wysokość i przede wszystkim ruch','Rakieta działa także w próżni.','rocket',[
  'Silnik rakietowy wyrzuca materiał w jedną stronę, a rakieta otrzymuje zmianę ruchu w przeciwną. To odrzut. Nie musi odpychać się od powietrza. Rakieta chemiczna zabiera paliwo i utleniacz — składnik umożliwiający reakcję bez pobierania tlenu z atmosfery. Nie każdy rodzaj napędu kosmicznego działa przez chemiczne spalanie, ale każdy musi wymieniać pęd w zgodzie z fizyką.',
  'Pierwsze odcinki lotu pozwalają ominąć teren i najgęstsze powietrze. Tor później coraz bardziej skręca, by budować szybkość w bok. Gdy opróżnione zbiorniki i niepotrzebne silniki zostają odrzucone, kolejny stopień przyspiesza lżejszy pozostały pojazd. To stopniowanie. Samo „jeszcze wyżej” nie wystarcza do uzyskania długiego obiegu.'
 ],'Spaliny niosą ruch w jedną stronę, a rakieta otrzymuje ruch w przeciwną. Powietrze nie jest potrzebnym oparciem.',[
  ['Dlaczego samolot nie jest po prostu rakietą lecącą dalej?','Zwykłe skrzydła potrzebują przepływu powietrza, a wiele silników lotniczych pobiera z niego tlen. Rakieta ma inny sposób napędu i własne potrzebne składniki. Wysokość i szybkość orbitalna stawiają też inne wymagania.'],
  ['Czy odrzucanie części nie marnuje materiału?','Usuwa niepotrzebną masę, którą inaczej trzeba byłoby dalej rozpędzać. Różne konstrukcje próbują odzyskiwać niektóre stopnie. Nie zmienia to podstawowej potrzeby uzyskania odpowiedniej energii i ruchu.']
 ],'Rakieta',17,null,'earth-orbit'),
 topic('orbita','Około 7,7 km/s na wysokości 400 km','Satelita stale spada i stale mija Ziemię.','orbit',[
  'Rzucony obiekt spada pod wpływem grawitacji, a ruch w bok przenosi go jednocześnie dalej. Przy odpowiedniej szybkości i dostatecznej wysokości powierzchnia stale „ucieka” pod zakrzywiającym się torem. Tak działa orbita. Grawitacja nie zostaje pokonana ani wyłączona: właśnie ona zakrzywia ruch i podtrzymuje obieg.',
  'W prostym modelu na wysokości 400 km orbita kołowa wymaga około 7,7 km/s i trwa około 92 minut. To odpowiednik rzędu 28 tysięcy km/h, nie powolnego wiszenia nad miastem. Na większej orbicie kołowej szybkość jest mniejsza, lecz droga większa, więc okres zwykle rośnie. Kalkulator pomija atmosferę i nierówności pola; nie wyznacza stabilności dowolnej rzeczywistej misji.'
 ],'Orbita jest ruchem w grawitacji, nie miejscem, w którym grawitacji już nie ma.',[
  ['Czy satelita musi stale palić silnik?','Nie do samego idealnego obiegu. W rzeczywistości potrzebuje czasem korekt przez opór i inne zaburzenia. Wyłączenie silnika nie usuwa dotychczasowej szybkości.'],
  ['Co znaczy geostacjonarny?','Satelita na odpowiedniej kołowej orbicie nad równikiem, lecący zgodnie z obrotem Ziemi, może pozostawać nad podobnym miejscem gruntu. Potrzeba właściwej wysokości, kierunku i nachylenia; nie każda wysoka orbita daje taki efekt.']
 ],'Orbita',18,'orbit'),
 topic('ucieczka','Obieg i odejście to dwie różne energie','Czy trzeba od razu lecieć 11,2 km/s?','escape',[
  'Prędkość ucieczki opisuje, jak szybko trzeba ruszyć w idealnym modelu, aby bez dalszego napędu nie wrócić pod wpływem przyciągania jednego ciała. Przy powierzchni nierotującej Ziemi to około 11,2 km/s. Nie oznacza to, że każda rakieta musi osiągnąć tę wartość od razu tuż przy gruncie, w najgęstszym powietrzu.',
  'Rakieta może dodawać energię stopniowo, także po wejściu na orbitę. Im dalej od środka Ziemi, tym inna lokalna prędkość ucieczki. Po opuszczeniu ziemskiego otoczenia statek nadal porusza się pod wpływem Słońca i innych ciał. Nie trafia do obszaru pozbawionego wszelkiej grawitacji. Porównanie prędkości w kalkulatorze dotyczy modelu z pominięciem tych dodatkowych wpływów.'
 ],'Prędkość ucieczki jest warunkiem energii w określonym modelu, a nie jedną magiczną liczbą dla każdego etapu lotu.',[
  ['Czy satelita na orbicie już uciekł z Ziemi?','Nie. Orbita zamknięta jest nadal związana z Ziemią. To inna sytuacja niż tor pozwalający oddalić się bez powrotu w idealnym modelu jednego przyciągającego ciała.'],
  ['Czy dwa razy większa wysokość oznacza dwa razy większą wymaganą szybkość?','Nie. Liczy się odległość od środka, a zależności nie są liniowe. Kalkulator pozwala zobaczyć zmianę, zamiast wymagać zapamiętania skomplikowanego wzoru.']
 ],'Prędkość_ucieczki',18),
 topic('iss','Niska orbita w bardzo rzadkiej atmosferze','Dlaczego astronauci unoszą się w kabinie?','iss',[
  'ISS, czyli Międzynarodowa Stacja Kosmiczna, krąży na wysokości rzędu 400 km. Ziemska grawitacja jest tam nadal silna: w naszym modelu około 89% wartości przy powierzchni. Ludzie, stacja i puszczone przedmioty mają jednak podobny ruch i wspólnie spadają, stale omijając planetę. Podłoga nie naciska na astronautę tak jak podczas stania na ziemi.',
  'To dlatego ciało i przedmioty unoszą się względem kabiny. Ich masa nie znika: ciężki sprzęt nadal trudno rozpędzić lub zatrzymać i nadal można się nim uderzyć. Mówimy o mikrograwitacji, bo rzeczywiste warunki mają drobne zaburzenia: opór, drgania i ruch załogi. Na stacji potrzebne są też powietrze pod ciśnieniem, kontrola temperatury oraz osłony. Samo pole Ziemi nie zastępuje statku.'
 ],'Nieważkość opisuje wspólne swobodne spadanie i brak zwykłego podparcia, a nie brak grawitacji lub masy.',[
  ['Czy nieważkość można uzyskać na Ziemi?','Tak, na krótko w swobodnym spadku, na przykład w wieży zrzutowej lub odpowiednim locie samolotu. Nie trzeba w tym celu oddalać się od Ziemi na milion kilometrów.'],
  ['Dlaczego stacja czasem podnosi orbitę?','Bardzo rzadki gaz nadal wywiera niewielki opór. Z czasem zmniejsza energię obiegu. Korekty pomagają utrzymać pożądaną orbitę; jej wysokość nie jest stale jedną dokładną liczbą.']
 ],'Międzynarodowa_Stacja_Kosmiczna',19),
 topic('powrot','Trzeba oddać ogromną energię ruchu','Powrót to nie tylko skierowanie nosa w dół.','reentry',[
  'Statek na orbicie ma ogromną szybkość. Aby wejść w atmosferę, zmienia tor i obniża część orbity. Samo wyłączenie silnika nie powoduje natychmiastowego pionowego spadku na ziemię. W gęstniejącym gazie ruch statku przekazuje energię otoczeniu. Gaz przed pojazdem jest gwałtownie sprężany i ogrzewany, a gorąca warstwa przekazuje część energii osłonie.',
  'Nie wystarcza opis „metal trze o powietrze jak dłonie”. Ważne są sprężanie, fale uderzeniowe i przepływ energii. Osłona cieplna ogranicza ogrzewanie wnętrza; niektóre materiały celowo tracą część powierzchni, zabierając energię. Późniejsze hamowanie może wykorzystywać spadochrony, skrzydła lub silniki zależnie od pojazdu. Schemat nie jest instrukcją bezpiecznego lotu, tylko wyjaśnieniem, gdzie trafia energia.'
 ],'Powrót wymaga kontrolowanej utraty energii, a nie zniknięcia dotychczasowej prędkości.',[
  ['Czy czerwona otoczka oznacza, że cała kabina płonie?','Nie. Gorący i częściowo zjonizowany gaz wokół pojazdu może emitować światło. Osłona i konstrukcja mają oddzielać te warunki od wnętrza. Barwa animacji jest poglądowa.'],
  ['Czy spadochron działa równie dobrze w próżni?','Nie. Potrzebuje dostatecznego gazu, by powstał opór. Dlatego nie zastępuje wcześniejszego rozwiązania problemu wielkiej energii i bardzo rzadkiej atmosfery.']
 ],'Lot_kosmiczny',23),
 topic('perspektywa','Jedna planeta, wiele połączonych procesów','Z kosmosu nasza osłona wygląda delikatnie.','perspective',[
  'Z powierzchni góry i atmosfera wydają się ogromne. Z daleka widać jednak, jak niewielka jest ich grubość względem całego globu. Ziemia ma około 12 742 km średnicy, a większość powietrza skupia się nisko nad gruntem. Zdjęcie cienkiego jasnego brzegu pomaga zrozumieć skalę, choć dokładny wygląd zależy od oświetlenia i aparatu.',
  'Ciepło wnętrza wiąże się z ruchem skał i metalu; metaliczne przepływy z polem; atmosfera z oceanami, klimatem i życiem. Księżyc zmienia pływy, Słońce dostarcza energię, a my możemy mierzyć kosmos dzięki światłu, które do nas dociera. Opuszczając planetę, zabieramy ze sobą mały odpowiednik części jej warunków. Statek musi zapewnić to, co na powierzchni zwykle przyjmujemy za oczywiste.'
 ],'Ziemia jest połączonym układem, a nie tylko tłem dla człowieka i osobnych zjawisk.',[
  ['Czy zobaczenie całego globu znaczy zobaczenie całej powierzchni naraz?','Nie. Z jednego kierunku oglądamy tylko zwróconą ku nam część. Mapy globalne i mozaiki łączą pomiary z wielu chwil lub miejsc; ich podpis powinien to wyjaśniać.'],
  ['Czy atmosfera kończy się na widocznym niebieskim brzegu?','Nie. Widoczne światło uwydatnia tylko określone warstwy i warunki. Bardzo rzadkie cząstki sięgają dalej, niż sugeruje jasny fragment fotografii.']
 ],'Ziemia',0)
];
export const questions=earthQuestions;
const f=(title,date,text,mode)=>[title,date,text,'earth-'+mode];
export const stories={
 'earth-birth':{title:'Jak powstały Ziemia i Księżyc?',subtitle:'9 animowanych kadrów · od gorącego budulca do wspólnej historii',frames:[
  f('Małe ciała zbierają się','Około 4,5 miliarda lat temu','Grawitacja i zderzenia budują młodą Ziemię. Jej otoczenie nie przypomina jeszcze dzisiejszego spokojnego widoku.','accretion'),
  f('Wnętrze się ogrzewa','Spadanie i przemiany materii','Część materiału topi się. Gęstszy metal może oddzielać się od lżejszych skał i opadać ku środkowi.','interior'),
  f('Nadchodzi hipotetyczna Theia','Model wielkiego zderzenia','Drugi zalążek planety zbliża się do młodej Ziemi. Jego dokładna masa i tor są przedmiotem badań.','theia'),
  f('Spotkanie dostarcza ogromnej energii','Nie spokojne odłamanie globu','Materiał jest ogrzewany, częściowo topiony i odparowywany. Część trafia na orbitę, a część pozostaje na Ziemi.','theia'),
  f('Z orbitalnego budulca rośnie Księżyc','Różne tempo w różnych modelach','Grawitacja zbiera materiał. Nie znamy jednej bezspornej długości wszystkich etapów.','moonbirth'),
  f('Gorący Księżyc stopniowo krzepnie','Ocean magmy','Skały zebrane znacznie później zachowują ślady gorącej przeszłości i podobieństw z ziemskim materiałem.','moonbirth'),
  f('Ziemia stygnie i wymienia gazy','Woda i młoda atmosfera','Przy odpowiednich warunkach może pojawić się ciekła woda. Materiał budowy, wnętrze i dostawy małych ciał mają wspólną rolę.','oceans'),
  f('Życie zmienia otoczenie','Długie miliardy lat','Powietrze nie miało od początku dzisiejszego tlenu. Organizmy i chemia przebudowują wspólny świat.','air'),
  f('Historia nadal trwa','Dzisiejsza Ziemia i Księżyc','Planeta stygnie, płyty się przemieszczają, a pływy powoli zmieniają ruch całego układu.','tides')]},
 'earth-orbit':{title:'Od powierzchni do orbity i z powrotem',subtitle:'9 animowanych kadrów · wysokość, ruch i energia',frames:[
  f('Na dole podpiera nas grunt','Powierzchnia Ziemi','Powietrze ma ciśnienie, grawitacja przyciąga, a podłoże naciska na stopy. Wiele warunków wydaje się oczywistych.','pressure'),
  f('Rakieta wyrzuca spaliny','Odrzut','Gaz otrzymuje ruch w jedną stronę, rakieta w przeciwną. Własny utleniacz pozwala silnikowi chemicznemu pracować bez atmosferycznego tlenu.','rocket'),
  f('Powietrze stopniowo rzednie','Wznoszenie','Nie ma jednej fizycznej ściany. Po drodze maleją ciśnienie i opór.','boundary'),
  f('100 km nie daje automatycznie orbity','Umowna granica','Lot wyłącznie wysoko w górę może skończyć się powrotem. Nadal działa ziemska grawitacja.','boundary'),
  f('Potrzebny jest duży ruch w bok','Wejście na orbitę','Grawitacja zakrzywia tor, a pojazd stale mija planetę. Silnik nie musi potem stale pchać go do przodu.','orbit'),
  f('Kabina i załoga spadają razem','Nieważkość','Astronauta unosi się względem ścian, ale jego masa i ziemskie przyciąganie nie znikają.','iss'),
  f('Statek musi zapewnić własne warunki','Życie na orbicie','Potrzebne są powietrze, temperatura, woda i osłony. Magnetosfera nie jest zamiennikiem kadłuba.','iss'),
  f('Powrót wymaga oddania energii','Wejście w gęstszy gaz','Sprężanie i oddziaływanie z gazem ogrzewają otoczenie pojazdu. Osłona ogranicza dopływ ciepła do wnętrza.','reentry'),
  f('Znów jesteśmy pod wspólną osłoną','Planeta jako całość','Lot pomaga zobaczyć skalę atmosfery i rolę wszystkich połączonych procesów, od jądra po ocean.','perspective')]}
};
