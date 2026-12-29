// Original Polish explanations; research and chronology: docs/chapter-1-sources.md.
import { historyExplorations, historyExtraQuestions } from './chapter-additions.mjs';
export const sources = [
  ['NASA · historia kosmosu', 'https://science.nasa.gov/universe/overview/'],
  ['CERN · plazma kwarkowo-gluonowa', 'https://home.cern/science/physics/heavy-ions-and-quark-gluon-plasma'],
  ['ESA · dlaczego mikrofalowe?', 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Why_the_microwave'],
  ['ESA · pomiary misji Planck', 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_science_highlights'],
  ['NASA · pierwsze gwiazdy', 'https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-were-the-first-stars-like/'],
  ['NASA · pierwsze galaktyki', 'https://science.nasa.gov/mission/webb/early-universe/'],
  ['Badania · model quasi-gwiazdy', 'https://arxiv.org/abs/0711.4078'],
  ['NASA · powstanie Układu Słonecznego', 'https://spaceplace.nasa.gov/solar-system-formation/en/'],
  ['NASA · tempo ekspansji', 'https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/'],
  ['NASA · widmo i przesunięcie światła', 'https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-beyond-temperature-and-composition/'],
  ['Badania · ekspansja i kosmiczne horyzonty', 'https://arxiv.org/abs/astro-ph/0310808'],
  ['NASA · wiek Ziemi', 'https://science.nasa.gov/earth/facts/'],
  ['NASA · dawne życie na Ziemi', 'https://cneos.jpl.nasa.gov/about/life_on_earth.html'],
  ['Smithsonian · Homo sapiens', 'https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens'],
  ['Muzeum Historii Naturalnej · czas dinozaurów', 'https://www.nhm.ac.uk/discover/when-did-dinosaurs-live.html']
];
export const topics = [
  {
    id:'poczatek', date:'Pierwsze chwile', title:'Zacznijmy od… granicy naszej wiedzy.', art:'expansion',
    text:['Nie było jeszcze Ziemi ani gwiazd. Wszechświat był niezwykle gorący i gęsty, a przestrzeń się powiększała. Wielki Wybuch to nazwa opisu tej gorącej przeszłości i jej dalszego rozwoju. Nie chodzi o bombę, która wybuchła w pustym pokoju.', 'Wyobraź sobie rodzynki w rosnącym cieście. Ciasto pęcznieje między rodzynkami, więc rosną odstępy. Ciasto oznacza tu przestrzeń, a rodzynki — dalekie galaktyki, czyli ogromne skupiska gwiazd. Same rodzynki nie muszą rosnąć. To porównanie mechanizmu: prawdziwe galaktyki powstały dużo później.'],
    takeaway:'Początek tej historii wydarzył się około 13,8 miliarda lat temu. Nie ma wskazanego środka wybuchu w przestrzeni.',
    caption:'Porównanie z rodzynkami w cieście: rośnie przestrzeń między nimi. Nie pokazujemy rzeczywistego wyglądu najwcześniejszego kosmosu.',
    details:[['Co to znaczy, że rozszerza się przestrzeń?', 'W cieście każda rodzynka widzi, że pozostałe się oddalają, nawet jeśli sama nie wędruje przez ciasto. Wszechświat nie ma jednak znanej krawędzi wypieku ani piekarnika, do którego rośnie — tu porównanie się kończy. Grawitacja, czyli wzajemne przyciąganie materii, utrzymuje blisko siebie związane układy. Ziemia i Słońce nie pęcznieją wraz z wielkoskalową ekspansją.'], ['Inflacja: co wiemy, a czego nie?', 'Inflacja to proponowany, bardzo krótki okres wyjątkowo szybkiego powiększania przestrzeni. Pomaga wyjaśniać, dlaczego kosmos w dużej skali wygląda podobnie w różnych kierunkach. Nie znamy jeszcze pewnego mechanizmu tego procesu. Nie mamy też potwierdzonego opisu samej chwili „zero” ani odpowiedzi na pytanie, co było „przed”.']],
    wiki:'Wielki_Wybuch', source:0
  },
  {
    id:'kwarki', date:'Około 0,000001 sekundy', title:'Kosmiczna zupa, bez atomów.', art:'quarks',
    text:['Milionowa część sekundy to 0,000001 s. Wcześniej materia była tak gorąca, że jej małe składniki — kwarki — nie pozostawały zamknięte w większych układach. Wraz z gluonami, które przekazują wiążące je oddziaływanie, tworzyły plazmę kwarkowo-gluonową: bardzo gorącą „zupę” cząstek.', 'Gdy robi się chłodniej, kwarki zostają związane między innymi w protonach i neutronach. To cząstki, z których zbudowane są jądra, czyli małe środki atomów. Nadal nie ma gotowych atomów, skał ani planet. Właśnie powstają dopiero ich drobne składniki.'],
    takeaway:'Kwarki → protony i neutrony → jądra → atomy. Te etapy dzielą ogromne różnice czasu.',
    caption:'Najpierw składniki poruszają się osobno, potem zbierają się w związane grupy. Kropki i kolory są umownymi znakami, nie fotografią cząstek.',
    details:[['Kwark, gluon, proton — rozłóżmy nazwy', 'Kwark jest cząstką elementarną. Gluony przenoszą oddziaływanie silne, które wiąże kwarki. Proton i neutron są złożonymi cząstkami zbudowanymi z kwarków i gluonów. Trzy wyróżnione kropki na schemacie to uproszczenie ich budowy, a nie obraz wnętrza wykonany aparatem.'], ['Czy CERN odtwarza cały Wielki Wybuch?', 'Nie. Zderzenia ciężkich jonów pozwalają na maleńki ułamek czasu wytworzyć bardzo mały obszar plazmy kwarkowo-gluonowej. Badamy dzięki temu własności podobnego stanu materii. Nie tworzymy nowego wszechświata.']],
    wiki:'Plazma_kwarkowo-gluonowa', source:1
  },
  {
    id:'jadra', date:'Około 1 sekundy → pierwsze minuty', title:'Robi się chłodniej. Nadal niewyobrażalnie gorąco.', art:'nuclei',
    text:['Po około sekundzie kosmos wypełnia gorąca mieszanina cząstek i promieniowania. Wraz z powiększaniem przestrzeni spada średnia energia promieniowania — światła i jego niewidzialnych dla oka odmian. „Chłodniej” nie oznacza jeszcze chłodnego miejsca: zwykłe atomy nadal nie mogą przetrwać.', 'W pierwszych minutach, orientacyjnie między 3. a 20. minutą, protony i neutrony tworzą lekkie jądra. Powstaje głównie materiał przyszłego wodoru i helu, z niewielką domieszką innych lekkich jąder. Ten proces nazywamy pierwotną nukleosyntezą.'],
    takeaway:'Jądro nie jest całym atomem. Na spokojne połączenie jąder z elektronami przyjdzie czekać setki tysięcy lat.',
    caption:'Protony i neutrony łączą się w jądra. Elektrony pozostają osobno; schemat nie pokazuje wszystkich reakcji.',
    details:[['Dlaczego ochładzanie pozwala coś zbudować?', 'W bardzo gorącej mieszaninie zderzenia łatwo rozbijają delikatne układy. Gdy średnia energia spada, część połączeń może przetrwać. Pomyśl o budowaniu z klocków na stale potrząsanym stole: najpierw trzeba osłabić potrząsanie. To porównanie, a nie dosłowny mechanizm działania cząstek.'], ['A gdzie podziała się antymateria?', 'Materia i antymateria mogą przy spotkaniu zamieniać się w inne cząstki, w tym promieniowanie. We wczesnym kosmosie pozostała drobna przewaga materii. To z niej powstały późniejsze obiekty. Dlaczego ta przewaga w ogóle się pojawiła, wciąż nie jest w pełni wyjaśnione.']],
    wiki:'Nukleosynteza', source:0
  },
  {
    id:'atomy', date:'Około 380 000 lat', title:'Mgła znika. Światło dostaje wolną drogę.', art:'recombination',
    text:['Przez długi czas zwykła materia jest plazmą: jądra i swobodne elektrony nie tworzą jeszcze neutralnych atomów. Światło często rozprasza się na wolnych elektronach, jakby próbowało przedrzeć się przez gęstą mgłę.', 'Po około 380 000 lat temperatura spada do mniej więcej 3000 K. Elektrony mogą pozostać związane z jądrami i powstają neutralne atomy, przede wszystkim wodoru. Swobodnych elektronów jest znacznie mniej, więc fotony mogą pokonywać wielkie odległości.'],
    takeaway:'To rekombinacja: powstają neutralne atomy, a kosmos staje się dużo bardziej przezroczysty dla promieniowania.',
    caption:'Przed: foton wielokrotnie zmienia kierunek. Po: związane elektrony i znacznie swobodniejsza droga światła.',
    details:[['Czy to ta sama plazma co na samym początku?', 'Nie. We wcześniejszej plazmie kwarkowo-gluonowej kwarki nie były zamknięte w protonach i neutronach. W dużo późniejszej plazmie przed rekombinacją protony i jądra już istnieją, lecz elektrony pozostają swobodne. W obu przypadkach mówimy o plazmie, ale o zupełnie innych jej składnikach.'], ['Atom to mały układ planetarny?', 'Rysunek elektronu na okręgu pomaga odróżnić atom od jądra. Elektron nie jest jednak planetą biegnącą po klasycznej orbicie. W fizyce kwantowej opisujemy prawdopodobieństwo jego znalezienia. Nasze kółka są symbolem związania, nie dokładnym modelem ruchu.']],
    wiki:'Rekombinacja_(fizyka)', source:2
  },
  {
    id:'cmb', date:'Światło z około 380 000 lat → dziś', title:'Najstarsze światło, które możemy zobaczyć.', art:'cmb',
    text:['Fotony, czyli małe porcje światła, istniały już wcześniej. Gdy kosmiczna mgła ustąpiła, wiele z nich mogło wyruszyć w długą podróż bez ciągłego rozpraszania, czyli zmieniania kierunku przy spotkaniach z materią. Ich dzisiejsza pozostałość to mikrofalowe promieniowanie tła, w skrócie CMB.', 'Przestrzeń rosła, a wraz z nią rozciągały się długości fal tego światła. Dziś odpowiada ono temperaturze około 2,7 K i dociera z całego nieba. CMB jest zapisem bardzo młodego kosmosu, ale nie zdjęciem samej chwili Wielkiego Wybuchu.'],
    takeaway:'Plamki na mapach CMB oznaczają maleńkie różnice temperatury, a nie gotowe gwiazdy czy galaktyki.',
    caption:'Własna, umowna wizualizacja różnic temperatury. To nie jest mapa danych z satelity Planck; kolory i kontrast są umowne.',
    details:[['Dlaczego mikrofalowe, skoro dawniej było gorące?', 'Dłuższa fala fotonu oznacza mniejszą energię. Rozszerzanie przestrzeni rozciągnęło fale dawnego promieniowania. Dlatego jego widmo odpowiada dziś bardzo niskiej temperaturze. 2,7 K to około −270°C. Nie jest to temperatura każdej gwiazdy i każdego obiektu w kosmosie.'], ['Co naukowcy wyczytują z plamek?', 'Bardzo drobne nierówności temperatury pozwalają badać warunki w młodym kosmosie i sprawdzać modele jego składu oraz ewolucji. Misje COBE, WMAP i Planck mierzyły to promieniowanie. Z takich pomiarów, połączonych z modelem kosmologicznym, wyznaczamy między innymi wiek wszechświata.']],
    wiki:'Mikrofalowe_promieniowanie_tła', source:3, story:'early'
  },
  {
    id:'ciemne-wieki', date:'Po 380 000 lat, przed pierwszymi gwiazdami', title:'Ciemność nie oznacza bezczynności.', art:'collapse',
    text:['Są już atomy, ale nie ma jeszcze gwiazd. To ciemne wieki. Gaz nie jest rozłożony idealnie równo. Miejsca odrobinę gęstsze przyciągają więcej materii i z czasem rosną.', 'Gaz wpada w zagęszczenia związane z ciemną materią. Niektóre obłoki kurczą się pod wpływem grawitacji. Cały wszechświat średnio stygnie, lecz środek kurczącego się obłoku może się ogrzewać. Nie ma w tym sprzeczności: mówimy o różnych skalach.'],
    takeaway:'Grawitacja wzmacnia małe nierówności. Tak zaczyna się budowanie przyszłych gwiazd i galaktyk.',
    caption:'Rozproszony gaz zbiera się w zagęszczenia. Jaśniejsze miejsca oznaczają tu większą koncentrację materii.',
    details:[['Co robi ciemna materia?', 'Nie świeci jak gwiazdy, ale jej obecność wnioskujemy z efektów grawitacyjnych. W modelach stanowi ważny element budowania wielkoskalowych struktur. Nie wiemy jeszcze, z czego jest złożona. Nie jest tym samym co ciemna energia, związana z przyspieszaniem ekspansji.']],
    wiki:'Chronologia_Wszechświata', source:0
  },
  {
    id:'pierwsze-gwiazdy', date:'Pierwsze setki milionów lat', title:'Zapalają się pierwsze kosmiczne piece.', art:'first-stars',
    text:['Orientacyjnie około 100–200 milionów lat po początku, według modeli, pojawiają się pierwsze gwiazdy. Nie znamy dokładnej daty zapalenia tej pierwszej. Grawitacja, czyli wzajemne przyciąganie materii, ściska gaz. W gorącym centrum rusza synteza jądrowa: lekkie jądra łączą się w cięższe, uwalniając energię.', 'Pierwsze pokolenie nazywamy populacją III. Jego materiałem są prawie wyłącznie wodór i hel. Wiele tych gwiazd mogło być bardzo masywnych i krótko żyjących. Ich wnętrza i późniejsza ewolucja wzbogacają otoczenie w cięższe pierwiastki.'],
    takeaway:'Zwykła gwiazda świeci dzięki syntezie jądrowej. Nie każda pierwsza gwiazda musiała wyglądać i kończyć życie tak samo.',
    caption:'Gaz zagęszcza się, rośnie temperatura centrum, a następnie zapala się gwiazda. Jej kolor jest ilustracyjny.',
    details:[['Dlaczego „populacja III”, skoro była pierwsza?', 'To historyczna nazwa grupy gwiazd według składu chemicznego. Numer III nie oznacza trzeciego pokolenia w kolejności narodzin. Pierwsze gwiazdy nie mogły mieć dużo węgla czy tlenu, bo przed nimi brakowało gwiazd, które zdążyłyby te pierwiastki wytworzyć.'], ['Quasi-gwiazdy: osobny, hipotetyczny pomysł', 'Quasi-gwiazda nie jest po prostu inną nazwą pierwszej gwiazdy. To proponowany obiekt z czarną dziurą ukrytą wewnątrz ogromnej gazowej otoczki. Energię daje głównie opadanie materii na czarną dziurę. Takie modele mogą wyjaśniać szybki wzrost zalążków supermasywnych czarnych dziur. Nie przedstawiamy ich tu jako potwierdzonego etapu losów każdej pierwszej gwiazdy.']],
    wiki:'Populacje_gwiazdowe', source:4, extraWiki:['Quasistar','Quasi-gwiazdy'], hypothesis:true
  },
  {
    id:'galaktyki', date:'Pierwsze setki milionów lat → około 1 mld lat', title:'Z pojedynczych świateł powstają kosmiczne miasta.', art:'galaxies',
    text:['Gwiazdy, gaz, pył i ciemna materia tworzą układy związane grawitacją: galaktyki. Najwcześniejsze nie musiały przypominać pięknych spiral. Często były małe, nieregularne i bogate w gaz. Rosły, zbierając materię i łącząc się z innymi układami.', 'Światło młodych gwiazd i galaktyk wybija elektrony z neutralnego wodoru. Powstają obszary zjonizowanego gazu, które rozrastają się i łączą. To rejonizacja. Do końca pierwszego około miliarda lat duża część gazu między galaktykami jest już zjonizowana.'],
    takeaway:'Galaktyka to ogromny układ, a nie pojedyncza gwiazda. Ich powstawanie było procesem, nie jedną wspólną datą.',
    caption:'Małe zagęszczenia łączą się w większe układy. Jasne otoczki symbolizują rozrastające się obszary zjonizowanego gazu.',
    details:[['Rekombinacja i rejonizacja — łatwo je pomylić', 'Przy rekombinacji elektrony wiążą się z jądrami i tworzą neutralne atomy. Podczas rejonizacji promieniowanie ponownie odrywa elektrony od części tych atomów. Obszary były bardzo rozrzedzone: zjonizowany gaz między galaktykami nie odtworzył gęstej, nieprzezroczystej plazmy młodego kosmosu.'], ['Dlaczego daleko znaczy także dawno?', 'Światło nie dociera natychmiast. Gdy obserwujesz odległą galaktykę, odbierasz światło wysłane dawno temu i widzisz jej przeszłość. Ekspansja dodatkowo wydłuża falę światła. Dlatego podczerwień jest tak przydatna w badaniu wczesnych galaktyk.']],
    wiki:'Galaktyka', source:5
  },
  {
    id:'nasz-dom', date:'Około 9,2 mld lat po początku', title:'Dopiero teraz pojawia się nasz adres.', art:'solar',
    text:['Przeskakujemy wiele miliardów lat. Gwiazdy rodzą się, przekształcają materię i kończą życie. Z obłoku gazu i pyłu wzbogaconego przez wcześniejsze pokolenia powstaje Słońce oraz otaczający je dysk.', 'Około 4,6 miliarda lat temu zaczyna się tworzyć Układ Słoneczny. W dysku drobiny zderzają się i łączą w coraz większe ciała. Z części z nich powstaną planety. Ziemia nie istniała od początku wszechświata — dołącza bardzo późno.'],
    takeaway:'4,6 mld lat temu i 9,2 mld lat po początku opisują ten sam przybliżony moment, liczony z dwóch stron.',
    caption:'Słońce i dysk materii przyszłych planet. Rozmiary oraz odległości są umowne.',
    details:[['Czy jesteśmy zbudowani z gwiezdnego pyłu?', 'Duża część cięższych pierwiastków w skałach i naszych ciałach ma historię związaną z wcześniejszymi gwiazdami i ich gwałtownymi końcami. Wodór ma jeszcze starszy rodowód: większość powstałego z niego materiału pochodzi z wczesnego kosmosu. Nie wszystkie pierwiastki powstają w jednym rodzaju zdarzenia.']],
    wiki:'Układ_Słoneczny', source:7
  },
  {
    id:'dzisiaj', date:'Dzisiaj · około 13,8 mld lat', title:'Historia nadal się pisze.', art:'web',
    text:['Dzisiejszy kosmos to galaktyki ułożone w rozległą sieć, z ogromnymi, słabiej wypełnionymi obszarami pomiędzy nimi. W galaktykach nadal rodzą się gwiazdy i planety. Nasz obserwowalny wszechświat jest tylko tą częścią, z której sygnały zdążyły do nas dotrzeć.', 'Ekspansja trwa i w obecnej epoce przyspiesza. W modelu kosmologicznym wiążemy to z ciemną energią. Znamy wiele śladów historii kosmosu, ale natura ciemnej energii, ciemnej materii i najwcześniejszych chwil wciąż skrywa pytania.'],
    takeaway:'To opowieść oparta na śladach: ekspansji, lekkich pierwiastkach, CMB i obserwacjach coraz dawniejszych galaktyk.',
    caption:'Własny schemat kosmicznej sieci. Jasne punkty to symboliczne skupiska galaktyk, nie pojedyncze gwiazdy.',
    details:[['Skąd wiemy, że to nie tylko ładna opowieść?', 'Dobry model musi pasować do wielu niezależnych obserwacji jednocześnie. Rozszerzanie się kosmosu, proporcje lekkich pierwiastków i własności CMB wspólnie wspierają obraz gorącej przeszłości. Gdy nowe pomiary nie pasują, naukowcy sprawdzają zarówno pomiary, jak i założenia modelu. Nie każde szczegółowe pytanie jest już rozstrzygnięte.']],
    wiki:'Rozszerzanie_się_Wszechświata', source:0, story:'late'
  }
];

for(const topic of topics)topic.explorations=historyExplorations[topic.id]||[];

export const stories = {
  early: { title:'Jak kosmos wypuścił światło', subtitle:'9 animowanych kadrów · od gorącej plazmy do CMB', frames:[
    ['Powiększa się przestrzeń','Pierwsze chwile','Ciasto rośnie między rodzynkami, a ich odstępy się zwiększają. Rodzynki oznaczają galaktyki, ciasto przestrzeń. To tylko porównanie: galaktyki nie istniały jeszcze w pierwszych chwilach.','expansion'],
    ['Zupa najmniejszych składników','Okolice milionowej sekundy','Różnokolorowe kropki poruszają się w gorącej mieszaninie. To umowne kwarki i gluony. Nie ma jeszcze neutralnych atomów.','quarks'],
    ['Kwarki zostają związane','Wczesne ochładzanie','Kropki zbierają się w grupy. Symbolizują kwarki wiązane w protonach i neutronach, gdy kosmos staje się chłodniejszy.','confinement'],
    ['Materia i antymateria','Bardzo wczesny kosmos','Pary punktów znikają, a pojawiają się fale promieniowania. Kilka punktów pozostaje: symbol drobnej przewagi materii, której pochodzenia nadal badamy.','annihilation'],
    ['Powstają lekkie jądra','Pierwsze minuty','Protony i neutrony zbliżają się, tworząc lekkie jądra. Krążące osobno małe punkty to elektrony. Pełne atomy jeszcze nie powstały.','nuclei'],
    ['Fotony błądzą we mgle','Przed 380 000 lat','Linia światła wielokrotnie zmienia kierunek przy swobodnych elektronach. To rozpraszanie, które utrudnia fotonom daleką podróż.','plasma'],
    ['Elektrony wiążą się z jądrami','Około 380 000 lat','Małe punkty zbliżają się do jąder i zostają objęte umownymi pierścieniami. To powstawanie neutralnych atomów — rekombinacja.','recombination'],
    ['Mgła ustępuje','Około 380 000 lat','Teraz linie światła mogą przechodzić przez dużo większy obszar. Fotony istniały wcześniej; zmieniła się przede wszystkim swoboda ich podróży.','release'],
    ['Światło staje się mikrofalowe','Podróż aż do dziś','Fale stopniowo się wydłużają wraz z ekspansją. Dzisiejsze CMB ma temperaturę około 2,7 K i niesie zapis kosmosu sprzed narodzin gwiazd.','redshift']
  ]},
  late: { title:'Jak ciemność stała się naszym domem', subtitle:'9 animowanych kadrów · od gazu do dzisiejszego kosmosu', frames:[
    ['Nie ma jeszcze gwiazd','Ciemne wieki','Widać tylko delikatne obłoki gazu. Ciemność nie oznacza pustki: wodór, hel i grawitacja już tu są.','dark'],
    ['Grawitacja zbiera materiał','Przed pierwszymi gwiazdami','Punkty spływają do zagęszczeń. Gaz staje się gęstszy, a w kurczącym się centrum może rosnąć temperatura.','collapse'],
    ['Zapala się pierwsza gwiazda','Pierwsze setki milionów lat','Centrum obłoku rozjaśnia się, gdy rusza synteza jądrowa. Data jest orientacyjna, a jasny błysk jest skrótem ilustracyjnym.','ignite'],
    ['Powstaje pierwsze pokolenie','Populacja III','Pojawia się kilka gwiazd z pierwotnego gazu. Wodór i hel dominują w ich składzie. Nie zakładamy, że wszystkie mają identyczną masę.','first-stars'],
    ['Kosmos wzbogaca swój skład','Kolejne pokolenia gwiazd','Otoczka wybranej masywnej gwiazdy rozchodzi się w przestrzeń. To symbol wyrzucania wzbogaconej materii; nie każda gwiazda kończy życie taką eksplozją.','supernova'],
    ['Rosną pierwsze galaktyki','Pierwsze setki milionów lat','Grupy gwiazd i gazu zbliżają się w większe układy. Wczesne galaktyki są często nieregularne, a grawitacja wiąże ich składniki.','galaxies'],
    ['Światło zmienia otaczający gaz','Do około 1 mld lat','Jasne otoczki rozrastają się i łączą. Symbolizują obszary, w których promieniowanie jonizuje neutralny wodór. To rejonizacja.','reionization'],
    ['Powstaje nasze Słońce i planety','Około 4,6 mld lat temu','Wokół młodego Słońca pojawia się dysk, a w nim skupiska przyszłych planet. Przeszliśmy już około 9,2 mld lat kosmicznej historii.','solar'],
    ['Docieramy do teraźniejszości','Około 13,8 mld lat po początku','Odsłania się sieć skupisk galaktyk. Kosmos wciąż się zmienia: gwiazdy powstają, galaktyki oddziałują, a wielkoskalowa ekspansja trwa.','web']
  ]}
};

// First option is correct in this authored bank; display order is shuffled per attempt.
const q = (id, topic, prompt, correct, b, c, explanation) => ({ id, topic, prompt, answers:[correct,b,c], correct, explanation });
export const questions = [
  ...historyExtraQuestions,
  q('q01','poczatek','Co przede wszystkim opisuje model Wielkiego Wybuchu?','Gorącą, gęstą przeszłość i rozszerzanie kosmosu','Wybuch pierwszej gwiazdy w pustej przestrzeni','Zderzenie wszystkich obecnych galaktyk','Model opisuje ewolucję gorącego, gęstego kosmosu. Nie jest opowieścią o wybuchu gwiazdy.'),
  q('q02','poczatek','Gdzie znajduje się wskazany środek Wielkiego Wybuchu?','Model nie wskazuje takiego środka w przestrzeni','W centrum Drogi Mlecznej','Dokładnie w miejscu dzisiejszej Ziemi','Przestrzeń rozszerza się wszędzie w wielkiej skali; nie wyznaczamy miejsca eksplozji w już istniejącym pokoju.'),
  q('q03','poczatek','Czym jest inflacja kosmologiczna?','Proponowanym etapem bardzo szybkiej ekspansji','Potwierdzonym nagraniem chwili zero','Zwiększaniem rozmiarów planet','Inflacja jest modelem wczesnej ekspansji. Jej mechanizm nadal jest badany.'),
  q('q04','kwarki','Ile wynosi milionowa część sekundy?','0,000001 sekundy','0,001 sekundy','1 000 000 sekund','Sześć miejsc po przecinku: 0,000001 s. To skala bardzo wczesnej historii kosmosu.'),
  q('q05','kwarki','Co wyróżnia plazmę kwarkowo-gluonową?','Kwarki nie są zamknięte w protonach i neutronach','Składa się z gotowych planet','Jest zimnym gazem neutralnych atomów','W tak gorącym stanie kwarki i gluony tworzą mieszaninę, inną od późniejszej plazmy jąder i elektronów.'),
  q('q06','kwarki','Która kolejność jest poprawna?','Kwarki → protony i neutrony → jądra → atomy','Atomy → galaktyki → kwarki → jądra','Jądra → kwarki → planety → protony','Najpierw wiążą się składniki protonów i neutronów, później lekkie jądra, a dużo później neutralne atomy.'),
  q('q07','kwarki','Co odtwarzają zderzenia ciężkich jonów w CERN?','Niewielki, krótkotrwały obszar podobnego stanu materii','Cały nowy wszechświat','Gotowe pierwsze galaktyki','Badamy własności plazmy w mikroskopijnej skali, a nie tworzymy nowego kosmosu.'),
  q('q08','jadra','Co powstaje podczas pierwotnej nukleosyntezy?','Lekkie jądra atomowe','Od razu planety skaliste','Głównie jądra żelaza i złota','Pierwsze minuty to przede wszystkim lekkie jądra. Cięższe pierwiastki mają późniejszą historię.'),
  q('q09','jadra','Dlaczego jądro helu nie jest jeszcze pełnym neutralnym atomem helu?','Brakuje związanych z nim elektronów','Musi zawierać małą galaktykę','Musi zamienić się w wodę','Neutralny atom składa się z dodatniego jądra i związanych elektronów równoważących jego ładunek.'),
  q('q10','jadra','Dlaczego ekspansja pomagała w budowaniu trwałych układów?','Ochładzanie zmniejszało energię rozbijających zderzeń','Każda cząstka stawała się planetą','Grawitacja przestała działać','Gdy energia mieszaniny malała, część wcześniej rozbijanych połączeń mogła przetrwać.'),
  q('q11','jadra','Czy znamy już pełne wyjaśnienie przewagi materii nad antymaterią?','Nie, to nadal otwarty problem','Tak, zrobiło to światło pierwszej latarki','Tak, antymateria nigdy nie istniała','Obserwujemy przewagę materii, lecz jej pełne pochodzenie pozostaje przedmiotem badań.'),
  q('q12','atomy','Dlaczego kosmos przed rekombinacją utrudniał daleką podróż fotonom?','Światło często rozpraszało się na wolnych elektronach','Fotony nie istniały','Całą przestrzeń zajmowały skały','Gęsta plazma zawierała dużo swobodnych elektronów, na których rozpraszało się promieniowanie.'),
  q('q13','atomy','Kiedy w przybliżeniu zachodzi rekombinacja?','Po około 380 000 lat','Po około jednej sekundzie','Dopiero po powstaniu Ziemi','Po około 380 000 lat elektrony mogą trwale wiązać się z jądrami, a promieniowanie podróżuje swobodniej.'),
  q('q14','atomy','Co dzieje się podczas rekombinacji?','Elektrony wiążą się z jądrami w neutralne atomy','Galaktyki zderzają się z Ziemią','Kwarki zamieniają się bezpośrednio w planety','Rekombinacja to wiązanie elektronów z jądrami; nie należy jej mylić z późniejszą rejonizacją.'),
  q('q15','cmb','Czego zapisem jest CMB?','Warunków w kosmosie z około 380 000 lat','Fotografii dokładnej chwili zero','Światła wyprodukowanego przez dzisiejsze planety','CMB pokazuje młody kosmos z epoki ostatniego intensywnego rozpraszania, a nie sam początek czasu.'),
  q('q16','cmb','Dlaczego dawne promieniowanie jest dziś mikrofalowe?','Ekspansja wydłużyła jego fale','Fotony zardzewiały','Całe światło zatrzymało się na Ziemi','Wydłużenie fali oznacza mniejszą energię fotonu. To skutek ekspansji przestrzeni.'),
  q('q17','cmb','Jakiej temperaturze odpowiada dziś CMB?','Około 2,7 K','Około 3000°C','Dokładnie 0 K','Promieniowanie ma dziś temperaturę około 2,7 K, czyli około −270°C.'),
  q('q18','cmb','Co przedstawiają plamki na naukowej mapie CMB?','Maleńkie różnice temperatury promieniowania','Zdjęcia gotowych pierwszych gwiazd','Granice państw na dawnej Ziemi','Kolory na mapach są umowne i uwydatniają niewielkie różnice temperatury.'),
  q('q19','ciemne-wieki','Dlaczego mówimy o ciemnych wiekach?','Nie było jeszcze gwiazd świecących w kosmosie','Nie istniała żadna materia','Wszechświat przestał się zmieniać','Był gaz i działała grawitacja, ale nie narodziły się jeszcze gwiazdy.'),
  q('q20','ciemne-wieki','Jak grawitacja wpływa na nieco gęstsze obszary gazu?','Przyciągają więcej materii i mogą rosnąć','Zawsze natychmiast je rozprasza','Zmienia je w gotowe atomy złota','Grawitacja wzmacnia początkowe nierówności i pomaga zbierać materiał przyszłych struktur.'),
  q('q21','ciemne-wieki','Czy stygnący kosmos może zawierać ogrzewający się obłok?','Tak, kurczący się obłok może się lokalnie ogrzewać','Nie, wszystkie miejsca mają zawsze tę samą temperaturę','Tylko jeśli istnieje już Ziemia','Średnie ochładzanie wszechświata i lokalne ogrzewanie przy zapadaniu grawitacyjnym opisują różne skale.'),
  q('q22','pierwsze-gwiazdy','Z czego powstawały pierwsze gwiazdy populacji III?','Prawie wyłącznie z wodoru i helu','Głównie z żelaza i tlenu','Z gotowych planet','Nie było jeszcze wcześniejszych pokoleń gwiazd, które wzbogaciłyby gaz w duże ilości cięższych pierwiastków.'),
  q('q23','pierwsze-gwiazdy','Co zasila świecenie zwykłej gwiazdy?','Synteza jądrowa w jej wnętrzu','Odbijanie światła Ziemi','Spalanie drewna','Gwiazda uwalnia energię w reakcjach jądrowych. Nie jest ogniskiem ani lampą odbijającą światło planet.'),
  q('q24','pierwsze-gwiazdy','Jak traktujemy datę narodzin pierwszych gwiazd?','Jako przybliżenie, a nie dokładnie znaną chwilę','Jako dokładny dzień zapisany w kalendarzu','Jako moment powstania Układu Słonecznego','Mówimy orientacyjnie o pierwszych setkach milionów lat. Dokładna chwila nie jest ustalona.'),
  q('q25','pierwsze-gwiazdy','Czym jest quasi-gwiazda w opisanym modelu?','Hipotetyczną gazową otoczką z czarną dziurą wewnątrz','Inną nazwą każdej pierwszej gwiazdy','Potwierdzoną pierwszą planetą','Quasi-gwiazdy są osobną hipotezą dotyczącą wzrostu czarnych dziur. Nie są synonimem populacji III.'),
  q('q26','galaktyki','Czym jest galaktyka?','Wielkim układem gwiazd, gazu i innych składników związanych grawitacją','Pojedynczą gwiazdą','Inną nazwą planety','Galaktyka zawiera wiele składników i ogromną liczbę gwiazd; nie jest pojedynczym świecącym obiektem tego samego rodzaju.'),
  q('q27','galaktyki','Co oznacza rejonizacja?','Ponowne odrywanie elektronów od neutralnego gazu przez promieniowanie','Łączenie jąder z elektronami po raz pierwszy','Ochłodzenie wszystkich gwiazd do zera','Rejonizacja jonizuje wcześniej neutralny gaz. Rekombinacja prowadziła wcześniej w przeciwną stronę.'),
  q('q28','galaktyki','Dlaczego obserwacja odległej galaktyki pokazuje przeszłość?','Jej światło potrzebowało czasu, by do nas dotrzeć','Teleskop wysyła tam wehikuł czasu','W galaktykach czas nie płynie','Odbieramy światło wysłane dawno temu. Dodatkowo ekspansja może wydłużyć jego fale.'),
  q('q29','nasz-dom','Kiedy zaczął powstawać Układ Słoneczny?','Około 4,6 miliarda lat temu','W pierwszej minucie istnienia kosmosu','Około 380 000 lat temu','Nasz układ jest znacznie młodszy od wszechświata. Powstał po około 9,2 mld lat jego historii.'),
  q('q30','nasz-dom','Skąd w materiale Ziemi cięższe pierwiastki?','Między innymi z wcześniejszych pokoleń gwiazd i ich ewolucji','Wszystkie powstały wyłącznie w pierwszej sekundzie','Przyniosły je współczesne teleskopy','Kosmiczna materia była wzbogacana długo przed narodzinami naszego układu.'),
  q('q31','dzisiaj','Co wiemy o dzisiejszej wielkoskalowej ekspansji?','Trwa i przyspiesza','Całkowicie zatrzymała się po narodzinach Słońca','Rozciąga każdą planetę tak samo jak odległości między galaktykami','Obserwacje wskazują przyspieszającą ekspansję. Nie oznacza to rozciągania związanych układów w ten sam sposób.'),
  q('q32','dzisiaj','Czy ciemna materia i ciemna energia to to samo?','Nie, pełnią różne role w opisie kosmosu','Tak, to dwie nazwy Słońca','Tak, to rodzaje CMB','Ciemna materia pomaga opisywać grawitację i struktury, a ciemna energia przyspieszoną ekspansję. Ich natura nadal jest badana.')
];
