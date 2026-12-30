const scene=(caption,...stages)=>({caption,stages});
export const observingScenes={
  'star-spectrum':scene('Widmo gwiazdy i wzór laboratoryjny. Pozycje linii są umowne i nie identyfikują konkretnego pierwiastka. Badamy zewnętrzne warstwy, nie prześwietlamy jądra.',
    ['Rozdzielamy światło','Widmo pokazuje, ile światła dociera w poszczególnych długościach fal. Nie jest zdjęciem tarczy gwiazdy.'],
    ['Widać ślady pochłaniania','Atomy w zewnętrznych warstwach pochłaniają określone fale. W pomiarze powstają ciemniejsze linie.'],
    ['Porównujemy układ linii','Wzory mierzone w laboratorium pomagają rozpoznać pierwiastki. Temperatura i inne warunki wpływają na siłę linii.']),
  'star-color':scene('Przykładowe barwy dla temperatur widocznej warstwy. Kolory na ekranie są poglądowe; nie pokazują całego promieniowania ani identycznej jasności w każdym zakresie fal.',
    ['Chłodniejsza powierzchnia','Około 3000 K gwiazda może mieć pomarańczowoczerwony odcień. Jej środek nadal może być dużo gorętszy.'],
    ['Wiele fal miesza się w biel','Słońce ma widoczną warstwę o temperaturze około 5800 K. Emituje wiele barw naraz; jego światło jest w przybliżeniu białe.'],
    ['Gorętsza powierzchnia','Przy dziesiątkach tysięcy K światło może być niebieskawobiałe. Barwa nie oznacza emisji tylko jednego koloru.']),
  'star-brightness':scene('Ta sama emisja rozchodzi się na coraz większy obszar. Rysunek nie zachowuje skali rozmiarów gwiazdy i odległości; jasność ekranu jest umowna.',
    ['Gwiazda wysyła energię','Moc całkowita zależy od wielkości powierzchni i jej temperatury. To cecha źródła, a nie odległości obserwatora.'],
    ['Światło rozchodzi się dalej','Ta sama energia rozkłada się na większy obszar. Do jednakowego detektora dociera mniejsza część.'],
    ['Dwa razy dalej: cztery razy słabiej','Dla tego samego źródła, bez pyłu i innych przeszkód, dwa razy większa odległość daje cztery razy mniejszy całkowity strumień.']),
  'multiple-stars':scene('Trzy umowne gwiazdy i ich nierozdzielony obraz. Zbliżenie jest pomocą w rozróżnianiu składników, nie symulacją oddalania ich orbit. Pomijamy zaćmienia.',
    ['Widzimy jeden punkt','Przy małym odstępie kątowym obrazy składników zlewają się. Oko lub teleskop może ich nie rozdzielić.'],
    ['Większa rozdzielczość odsłania składniki','Powiększony schemat pokazuje trzy gwiazdy. Ich światło sumowało się w jednym nierozdzielonym pomiarze.'],
    ['Badamy ruch i widmo','Powtarzalny obieg lub kilka zestawów linii może ujawnić towarzyszy. Sam bliski kierunek na niebie nie dowodzi wspólnego układu.']),
  'star-parallax':scene('Dwa miejsca obserwacji na orbicie Ziemi i przesunięcie bliskiej gwiazdy względem dalekiego tła. Kąty są ogromnie powiększone; ruch własny gwiazdy pominięto.',
    ['Patrzymy z jednej strony orbity','Mierzymy pozycję bliskiej gwiazdy na tle znacznie dalszych obiektów.'],
    ['Pół roku później patrzymy z drugiej strony','Zmieniło się miejsce obserwatora. Bliska gwiazda pozornie przesuwa się względem tła.'],
    ['Mały kąt pozwala obliczyć odległość','Znając rozmiar ziemskiej orbity, wykorzystujemy geometrię. Dalsza gwiazda daje mniejsze przesunięcie.']),
  'past-starlight':scene('Przykład opóźnienia dla przyjętej odległości 650 lat świetlnych. Zegar liczy czas od wysłania światła zdarzenia, nie czas oczekiwania od dzisiaj. Nie jest to prognoza wybuchu Betelgezy.',
    ['Światło zdarzenia wyrusza','W umownej chwili zerowej przy gwieździe zachodzi wybuch. Odległy obserwator jeszcze nie otrzymał jego światła.'],
    ['Sygnał jest w drodze','Światło podróżuje. Obserwator nadal odbiera starsze światło gwiazdy, a nie informację o nowym zdarzeniu.'],
    ['Odbieramy zdarzenie z przeszłości','Przy przyjętej odległości światło dociera po około 650 latach. Nie znaczy to, że od dziś zostało dokładnie tyle do zobaczenia wybuchu.'])
};
export function addStellarObserving(topics,sources){
  const source=(title,url)=>sources.push([title,url])-1;
  const spectrum=source('NASA · skład gwiazd z widm','https://asd.gsfc.nasa.gov/Koji.Mukai/spectra/index.html');
  source('ESA · spektroskopia gwiazd','https://www.esa.int/cs/articles/about-us/directorates/science/gaia/spectroscopy');
  const colors=source('OpenStax · barwy gwiazd','https://openstax.org/books/astronomy/pages/17-2-colors-of-stars');
  source('NASA · białe światło Słońca','https://spaceplace.nasa.gov/blue-sky/en/');
  const brightness=source('NASA · temperatura, rozmiar i moc','https://spacemath.gsfc.nasa.gov/stars/5Page44.pdf');
  source('NASA · odległość i pozorna jasność','https://imagine.gsfc.nasa.gov/ask_astro/stars.html');
  const multiple=source('NASA · trzy gwiazdy Polaris','https://science.nasa.gov/asset/hubble/hubble-images-polariss-companion/');
  const parallax=source('ESA · geometria paralaksy','https://www.esa.int/articles/about-us/directorates/science/gaia/how-does-gaia-study-the-milky-way');
  source('NASA · cefeidy i mierzenie odległości','https://science.nasa.gov/photojournal/cepheids-as-cosmology-tools/');
  const past=source('NASA · oglądanie kosmicznej przeszłości','https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/time-travel-observing-cosmic-history/');
  source('NASA · Betelgeza, odległość około 650 lat świetlnych','https://science.nasa.gov/missions/hubble/nasa-hubble-helps-detect-wake-of-betelgeuses-elusive-companion-star/');
  const make=(id,date,title,mode,text,takeaway,details,wiki,source,lab=null)=>({id,date,title,art:'stellar-'+mode,caption:observingScenes[mode].caption,text,takeaway,details,wiki,source,lab,explorations:[]});
  const additions=[
    make('widmo-gwiazdy','Co mówi światło: skład','Skład gwiazdy odczytujemy z jej światła.','star-spectrum',[
      'Światło można rozdzielić według długości fal, czyli w widzialnym zakresie — na barwy. Taki pomiar nazywamy widmem. Atomy w zewnętrznych warstwach gwiazdy pochłaniają wybrane fale. W widmie powstają ciemniejsze linie, których układ porównujemy ze wzorami zmierzonymi w laboratorium.',
      'Charakterystyczny układ linii pomaga rozpoznać pierwiastki, na przykład wodór i hel. Nie musimy pobierać próbki z gwiazdy. Trzeba jednak uwzględnić temperaturę i inne warunki: słaba linia nie zawsze oznacza małą ilość pierwiastka. Bezpośrednio badamy głównie warstwy, z których wydostaje się obserwowane światło, a nie samo jądro.'
    ],'Widmo to zestaw informacji o świetle. Pomaga badać skład, temperaturę i ruch gwiazdy.',[
      ['Dlaczego atom pochłania tylko pewne fale?','Elektrony w atomie mogą zmieniać energię o określone porcje. Foton o pasującej energii może zostać pochłonięty. Różne pierwiastki mają różne zestawy takich przejść, dlatego ich wzory linii można rozpoznawać.'],
      ['Czy jedna linia wystarczy do pewnego rozpoznania?','Zwykle porównujemy wiele linii i cały model widma. Linie różnych składników mogą się nakładać, a warunki wpływają na ich wygląd. Tak unikamy przypisania przypadkowej ciemnej kreski do niewłaściwego pierwiastka.'],
      ['Czy to ta sama zasada, co przy atmosferach planet?','Tak. Atomy i cząsteczki zostawiają charakterystyczne ślady w świetle. W rozdziale 4 porównujemy widmo w tranzycie z widmem samej gwiazdy, aby znaleźć dodatkowy wpływ atmosfery planety. Nie każda linia widoczna podczas tranzytu pochodzi od planety.']
    ],'Spektroskopia',spectrum),
    make('barwa-gwiazdy','Co mówi światło: temperatura','Kolor pomaga odczytać temperaturę powierzchni.','star-color',[
      'Chłodniejsze widoczne warstwy gwiazd mają zwykle czerwony lub pomarańczowy odcień, gorętsze — biały i niebieskawobiały. Przykładowe 3000 K oznacza chłodną powierzchnię gwiazdy, a kilkadziesiąt tysięcy K bardzo gorącą. K to kelwiny, jednostka temperatury. Jądro tej samej gwiazdy może być wielokrotnie gorętsze niż widoczna warstwa.',
      'Gwiazda emituje szeroki zakres fal, a nie tylko jeden kolor. Słońce ma temperaturę widocznej warstwy około 5800 K i jego światło jest w przybliżeniu białe. Ziemska atmosfera, pył międzygwiazdowy i sposób zrobienia zdjęcia mogą zmieniać obserwowaną barwę. Dlatego nie sprowadzamy pomiaru temperatury do odgadnięcia koloru jednego obrazka.'
    ],'Barwa mówi o widocznej warstwie. Czerwony kolor nie oznacza automatycznie dużej odległości.',[
      ['Dlaczego rozgrzana gwiazda nie świeci jednym kolorem?','Gorąca materia wysyła fotony o wielu energiach. Wraz z temperaturą zmienia się rozkład energii pomiędzy długościami fal. Oko łączy docierające barwy, dlatego nawet jeśli pewien zakres jest najmocniejszy, nie widzimy wyłącznie jego koloru.'],
      ['Czy czerwona gwiazda zawsze się szybko oddala?','Nie. Naturalna barwa związana z temperaturą, poczerwienienie przez pył i przesunięcie ku czerwieni są różnymi zjawiskami. Ruch mierzymy między innymi z przesunięcia konkretnych linii widma. Nie wystarczy sam czerwony wygląd gwiazdy.']
    ],'Typ_widmowy',colors),
    make('blask-gwiazdy','Co mówi światło: moc i odległość','Jasna na niebie nie musi być potężniejsza.','star-brightness',[
      'Rozróżnij dwie rzeczy: moc świecenia, czyli całą energię wysyłaną w każdej sekundzie, oraz to, ile tej energii dociera do nas. Większa powierzchnia przy tej samej temperaturze wysyła więcej energii. Gorętsza powierzchnia także emituje więcej z każdego kawałka. Zatem rozmiar i temperatura razem określają całkowitą moc.',
      'Odległość nie zmienia samej mocy gwiazdy, ale rozrzedza docierające światło na większym obszarze. To samo źródło dwa razy dalej daje cztery razy mniejszy całkowity strumień, jeśli nic światła nie zasłania. Dlatego bliska słabsza gwiazda może wyglądać jaśniej niż daleki olbrzym. Pył, czułość oka i zakres fal pomiaru także mają znaczenie.'
    ],'Moc źródła i jasność odebrana na niebie to różne wielkości. Sama jasność nie wyznacza pewnej odległości.',[
      ['Jak mocno działa rozmiar?','Jeśli podwoisz promień przy tej samej temperaturze, powierzchnia wzrośnie cztery razy, więc całkowita moc też wzrośnie cztery razy. To porównanie powierzchni, nie czterokrotny wzrost masy.'],
      ['Jak mocno działa temperatura?','W prostym opisie cieplnej emisji podwojenie temperatury w kelwinach przy stałym promieniu daje szesnaście razy większą moc całkowitą. Rozkład między falami też się zmienia. Dlatego wzrost jasności w jednym paśmie widzialnym nie musi mieć dokładnie takiego samego mnożnika.'],
      ['Czy kalkulator przewiduje dokładnie wygląd dla oka?','Nie. Liczy wszystkie długości fal razem i pomija pył oraz inne przeszkody. Oko i aparatura reagują tylko na wybrane zakresy. Kolory oraz poświata na rysunku są poglądowe, a konkretne porównania podają wyniki liczbowe.']
    ],'Jasność_gwiazdy',brightness,'starlight'),
    make('wiele-gwiazd','Co kryje jeden punkt','Jedna „gwiazda” na niebie może być całym układem.','multiple-stars',[
      'To, co oko widzi jako pojedynczy punkt, może być światłem dwóch, trzech lub większej liczby gwiazd. Obrazy zlewają się, jeśli ich odstęp kątowy jest zbyt mały dla oka lub teleskopu. Rozdzielczość to zdolność odróżnienia takich sąsiednich szczegółów. Nie znaczy to, że gwiazdy fizycznie zajmują to samo miejsce.',
      'W nierozdzielonym obrazie światło składników sumuje się. Trzy jednakowe gwiazdy w tej samej odległości dałyby łącznie trzy razy większy strumień niż jedna, o ile nie ma zaćmień ani zasłaniania. Składniki rzeczywistych układów często nie są jednakowo jasne. Polaris, Gwiazda Polarna, jest przykładem układu trzech gwiazd.'
    ],'Punkt świetlny nie jest gwarancją jednego obiektu. Więcej szczegółów dają obrazy, widma i ruch.',[
      ['Czy bliskie kierunki oznaczają wspólny układ?','Nie. Jedna gwiazda może leżeć daleko za drugą i przypadkiem widzimy je w podobnym kierunku. W fizycznym układzie wielokrotnym składniki są związane grawitacyjnie. Pomagają to rozróżnić odległości i obserwacje ruchu.'],
      ['Jak znaleźć nierozdzielonego towarzysza?','Widmo może zawierać kilka zestawów linii lub pokazywać powtarzalne zmiany prędkości. Gwiazdy mogą też na przemian się zasłaniać, powodując zmiany jasności. Łącząc pomiary, badamy składniki nawet wtedy, gdy obraz pozostaje pojedynczym punktem.'],
      ['Czy potrzebujemy większego powiększenia?','Samo powiększenie rozmytego punktu nie zawsze odkrywa składniki. Potrzebna jest odpowiednia zdolność rozdzielcza aparatury i dobre warunki obserwacji. Odstęp kątowy zwykle maleje, gdy podobny fizyczny układ oglądamy z większej odległości.']
    ],'Gwiazda_wielokrotna',multiple),
    make('odleglosci-gwiazd','Jak daleko jest gwiazda?','Zmieniamy miejsce patrzenia i mierzymy mały kąt.','star-parallax',[
      'Wyciągnij palec i patrz raz jednym, raz drugim okiem. Palec pozornie przesuwa się względem dalszego tła. To paralaksa. W astronomii korzystamy z dwóch miejsc na orbicie Ziemi: po pół roku obserwator jest po przeciwnej stronie Słońca. Bliska gwiazda pozornie zmienia pozycję względem odległego tła.',
      'Znamy rozmiar ziemskiej orbity, więc z mierzonego kąta obliczamy odległość dzięki geometrii. Im dalsza gwiazda, tym mniejszy efekt. Roczna paralaksa to połowa maksymalnej zmiany między przeciwnymi miejscami obserwacji w idealnej geometrii. Trzeba oddzielić ją od rzeczywistego ruchu gwiazdy i ewentualnego kołysania przez towarzyszy.'
    ],'Paralaksa jest geometrycznym pomiarem odległości, a nie odgadywaniem jej z samej jasności.',[
      ['Co to jest milisekunda łuku?','Kąty mierzymy w stopniach: pełny obrót ma 360°. Jedna sekunda łuku to 1/3600 stopnia, a milisekunda łuku to jeszcze tysiąc razy mniej. To jednostka kąta, nie czasu. Właśnie tak drobne przesunięcia badają pomiary astrometryczne, między innymi misji Gaia.'],
      ['Co robimy, gdy paralaksa jest zbyt mała?','Łączymy inne metody skalibrowane na bliższych obiektach. Cefeidy są gwiazdami, których rozmiar i jasność okresowo się zmieniają. Okres tych zmian wiąże się z mocą świecenia. Po skalibrowaniu tej zależności porównujemy przewidywaną moc z odebranym światłem i wyznaczamy odległość, uwzględniając pył i niepewności.'],
      ['Czy cefeida jest pulsarem?','Nie. Cefeida zmienia swoje warstwy i jasność podczas pulsacji. Pulsar jest zwykle gwiazdą neutronową z obracającą się kierunkową emisją. Podobnie brzmiące słowa opisują inne mechanizmy.']
    ],'Paralaksa',parallax,'parallax')
  ];
  topics.splice(topics.findIndex(t=>t.id==='mapa-hr'),0,...additions);
  topics.find(t=>t.id==='sygnaly').explorations.push({id:'betelgeza-czas',title:'Betelgeza: kiedy zobaczymy wybuch?',art:'stellar-past-starlight',caption:observingScenes['past-starlight'].caption,text:[
    'Patrząc na gwiazdę, odbieramy światło wysłane wcześniej. Obiekt w odległości 100 lat świetlnych widzimy w pobliskim przybliżeniu takim, jaki był około 100 lat temu. Nie ma podglądu jego teraźniejszości bez czekania na sygnał. Im dalszy obiekt, tym dawniej wyruszyło docierające światło.',
    'Betelgeza jest czerwonym nadolbrzymem odległym o kilkaset lat świetlnych; dokładny wynik pomiaru ma niepewność. Jeśli do przykładu przyjmiemy 650 lat świetlnych, światło jej wybuchu potrzebowałoby około 650 lat od zdarzenia do Ziemi. Nie jest to prognoza, że zobaczymy wybuch za 650 lat od dzisiaj. Nie znamy jego daty ani nie mamy potwierdzenia, że już nastąpił.'
  ],details:[
    ['Co oznacza „mogła już wybuchnąć”?','Możemy rozważać, że odległe zdarzenie i jego obserwacja są rozdzielone czasem podróży sygnału. Nie jest to jednak dowód, że Betelgeza wybuchła. Obserwacje opisują stan, którego światło właśnie do nas dociera; nie pozwalają ogłosić nieodebranego zdarzenia jako faktu.'],
    ['Czy dla najdalszych galaktyk rachunek jest identyczny?','Nie wystarcza już proste utożsamienie obecnej odległości z czasem podróży razy prędkość światła. Podczas drogi światła rozszerzała się przestrzeń. To rozróżnienie poznaliśmy w rozdziałach 1 i 2; przykład pobliskiej gwiazdy jest dużo prostszy.']
  ],wiki:'Betelgeza',source:past});
}

const q=(topic,prompt,correct,b,c,explanation)=>({topic,prompt,correct,answers:[correct,b,c],explanation});
export const observingQuestions=[
  q('widmo-gwiazdy','Co pozwala rozpoznać pierwiastki w zewnętrznych warstwach gwiazdy?','Układ linii widma porównany z wzorami laboratoryjnymi','Sam rozmiar gwiazdy na zdjęciu','Wyłącznie odległość od Ziemi','Atomy pochłaniają określone fale. Porównujemy wiele linii i uwzględniamy warunki.'),
  q('widmo-gwiazdy','Czy widmo zwykłego światła gwiazdy jest bezpośrednim obrazem jej jądra?','Nie, badamy przede wszystkim zewnętrzne warstwy','Tak, pokazuje dokładnie całe wnętrze','Tak, każda ciemna linia jest zdjęciem jądra','Do budowy głębi potrzebne są modele i inne pomiary. Temperatura wpływa także na widoczność linii.'),
  q('barwa-gwiazdy','Która z dwóch gwiazd ma zwykle gorętszą widoczną warstwę?','Niebieskawobiała, gdy porównujemy ich naturalne barwy','Zawsze pomarańczowoczerwona','Zawsze ta, która leży bliżej','Barwa wiąże się z rozkładem energii między falami. Pył i sposób obserwacji mogą ją zmieniać.'),
  q('barwa-gwiazdy','Czy czerwony wygląd gwiazdy dowodzi, że jest bardzo daleko?','Nie, znaczenie mają też temperatura i pył','Tak, kolor jest samodzielnym miernikiem odległości','Tak, wszystkie bliskie gwiazdy są niebieskie','Naturalna barwa, pochłanianie przez pył i przesunięcie linii widma to różne informacje.'),
  q('blask-gwiazdy','Jak zmienia się całkowity strumień tego samego źródła po dwukrotnym zwiększeniu odległości?','Spada cztery razy, jeśli nic światła nie zasłania','Spada tylko dwa razy','Rośnie cztery razy','Ta sama energia rozchodzi się na większy obszar. Moc źródła się przez to nie zmienia.'),
  q('blask-gwiazdy','Od czego zależy całkowita moc cieplnej emisji sferycznej gwiazdy?','Od jej promienia i temperatury widocznej warstwy','Tylko od odległości obserwatora','Wyłącznie od powiększenia teleskopu','Większa powierzchnia i gorętsza powierzchnia zwiększają całkowitą moc. Odbierana energia zależy dodatkowo od odległości.'),
  q('wiele-gwiazd','Czy jeden punkt na niebie może zawierać światło trzech gwiazd?','Tak, jeśli obrazów składników nie rozdzielamy','Nie, jeden punkt zawsze oznacza jedno ciało','Tak, ale wszystkie muszą zajmować to samo miejsce','Mały odstęp kątowy może powodować zlanie obrazów. Bez zaćmień światło składników sumuje się.'),
  q('wiele-gwiazd','Czy podobny kierunek dwóch gwiazd dowodzi wspólnego układu?','Nie, jedna może leżeć daleko za drugą','Tak, sam kierunek wystarcza','Tak, odległości i ruch nie mają znaczenia','Fizyczne związanie sprawdzamy między innymi przez odległość i ruch. Przypadkowe ustawienie to inna sytuacja.'),
  q('odleglosci-gwiazd','Co wywołuje roczną paralaksę gwiazdy?','Zmiana miejsca obserwacji na orbicie Ziemi','Rzeczywisty coroczny lot gwiazdy wokół Ziemi','Okresowe gaśnięcie gwiazdy','Bliskie obiekty przesuwają się pozornie względem dalszego tła. Geometria i znana baza pozwalają mierzyć odległość.'),
  q('odleglosci-gwiazd','Jak cefeidy pomagają mierzyć dalsze odległości?','Ich okres zmian wiąże się z mocą, którą porównujemy z odebraną jasnością','Wszystkie mają zawsze identyczny kolor i odległość','Pozwalają ignorować pył i wszelkie niepewności','Zależność trzeba skalibrować bliższymi obiektami. Cefeida nie jest tym samym co pulsar.'),
  q('sygnaly','Jaką przeszłość widzimy dla pobliskiej gwiazdy odległej o 100 lat świetlnych?','Stan, którego światło wyruszyło około 100 lat temu','Zawsze jej dokładną teraźniejszość','Wyłącznie stan sprzed jednego dnia','Światło potrzebuje czasu na podróż. Dla bardzo odległego kosmosu rozszerzanie wymaga dodatkowego uwzględnienia.'),
  q('sygnaly','Czy przykład 650 lat podróży światła Betelgezy oznacza wybuch widoczny za 650 lat od dzisiaj?','Nie, to opóźnienie od zdarzenia, a nie znana data jego obserwacji','Tak, jest to dokładna prognoza','Tak, dowodzi że gwiazda już wybuchła','Przyjęta odległość ma niepewność. Nie znamy daty wybuchu ani nie potwierdziliśmy, że jego sygnał już jest w drodze.')
].map((item,i)=>({id:`stellar-observing-${i+1}`,...item}));
