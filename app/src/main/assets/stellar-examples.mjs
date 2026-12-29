import {AU,MSUN,C,schwarzschild} from './stellar-math.mjs';
// The drawing and calculator share SI constants and the same distance scale.
export const tonScale=Object.freeze({massSolar:66e9,planetaryDiameterAU:60,
  diameterAU:2*schwarzschild(66e9*MSUN)/AU,
  get planetaryWidths(){return this.diameterAU/this.planetaryDiameterAU;}});
export const gw150914=Object.freeze({first:36,second:29,final:62,radiated:3,joules:3*MSUN*C*C});
const scene=(caption,...stages)=>({caption,stages});
export const exampleScenes={
  'ton-scale':scene('Obszar orbit do Neptuna ma około 60 AU średnicy. Horyzont TON 618 liczymy dla 66 miliardów M☉, bez obrotu. To nie rozmiar jasnego dysku ani cienia.',
    ['Ustalamy kosmiczną linijkę','Neptun obiega Słońce około 30 AU od niego. Cały okrąg tej orbity ma więc około 60 AU średnicy. AU to średnia odległość Ziemi od Słońca. Rozmiary samych planet są na rysunku powiększone.'],
    ['Oddalamy kamerę','Nasz obszar planet kurczy się na ekranie. Odsłaniamy dużo większy horyzont TON 618. Zmieniamy skalę widoku, a nie rzeczywisty rozmiar planet.'],
    ['Około 43 szerokości obszaru planet','Na średnicy około 2606 AU mieści się w jednym rzędzie 43 razy po 60 AU, z niewielką resztą. Mierzymy odległości; nie pokazujemy planet, które mogłyby bezpiecznie tam krążyć.']),
  'black-hole-merger':scene('Zacieśnianie orbity, połączenie i uspokojenie pozostałości. Kręgi oznaczają fale grawitacyjne, nie światło ani gaz. Czas, amplitudy i odległości są zmienione dla czytelności.',
    ['Orbita oddaje energię falom','Dwie czarne dziury obiegają wspólny środek masy. Zmienny układ wytwarza fale grawitacyjne, które unoszą energię. Orbita się zacieśnia, a obieg przyspiesza.'],
    ['Powstaje jedna czarna dziura','W końcowej fazie tworzy się wspólny horyzont. Sygnał szybko narasta. Nie widzimy wybuchu powierzchni ani światła wydostającego się z wnętrza horyzontu.'],
    ['Pozostałość się uspokaja','Końcowa czarna dziura drga coraz słabiej, podobnie jak wygasające drganie dzwonu. W GW150914 po obiektach około 36 i 29 M☉ pozostało około 62 M☉; energia fal odpowiadała około 3 M☉.'])
};
export function addStellarExamples(topics,sources){
  const source=(title,url)=>sources.push([title,url])-1;
  const scaleSource=source('NASA · Neptun i skala Układu Słonecznego','https://science.nasa.gov/resource/oort-cloud-and-scale-of-the-solar-system-infographic/');
  const mergerSource=source('LIGO · odkrycie GW150914','https://ligo.org/science-summaries/GW150914/');
  source('LIGO i Virgo · publikacja odkrycia GW150914','https://arxiv.org/abs/1602.03837');
  const add=(topic,id,title,mode,text,details,wiki,source)=>topics.find(t=>t.id===topic).explorations.push({id,title,art:'stellar-'+mode,caption:exampleScenes[mode].caption,text,details,wiki,source});
  add('atlas','ton-scale','TON 618 a nasz obszar planet','ton-scale',[
    'Wyobraź sobie obszar od jednej strony orbity Neptuna do drugiej: około 60 AU. Dla przyjętej tu masy TON 618, 66 miliardów M☉, modelowy horyzont ma około 1303 AU promienia, czyli 2606 AU średnicy. Wzdłuż tej średnicy zmieściłyby się obok siebie około 43 takie obszary planet. To znacznie więcej niż kilka.',
    'Masa TON 618 jest szacowana pośrednio i ma dużą niepewność. Pokazujemy wynik wybranego przykładu w prostym modelu nierotującej czarnej dziury. Jasny dysk jest materią poza horyzontem, a cień to ciemny obszar obrazu powstały przez losy promieni światła. Nie mają tej samej średnicy co horyzont.'
  ],[
    ['Czy to 43 całe Układy Słoneczne?','Dokładnie: 43 szerokości obszaru planet do Neptuna. Układ Słoneczny obejmuje też znacznie dalsze ciała. Jego rozległa, wnioskowana z orbit komet otoczka — Obłok Oorta — może sięgać dziesiątek tysięcy AU od Słońca. Całość z tym obłokiem jest dużo większa od modelowego horyzontu TON 618. Dlatego zawsze podajemy, którą granicę porównujemy.'],
    ['Czy można umieścić tam działające układy planet?','Rząd krążków jest kosmiczną linijką, nie projektem orbit. Po przekroczeniu horyzontu nie ma drogi sygnału prowadzącej na zewnątrz. Zwykłe stabilne układy planet nie mogłyby tam po prostu nadal funkcjonować jak u nas.'],
    ['Co zmieni inna masa?','W tym modelu średnica horyzontu rośnie proporcjonalnie do masy. Mniejszy szacunek masy oznacza też mniejszy wynik porównania. W kalkulatorze promienia możesz samodzielnie zmienić masę i odczytać liczbę szerokości obszaru planet.']
  ],'TON_618',scaleSource);
  add('sygnaly','gw150914','Gdy połączyły się dwie czarne dziury','black-hole-merger',[
    '14 września 2015 roku dwa detektory LIGO odebrały sygnał GW150914. Ogłoszono go 11 lutego 2016 roku jako pierwszą bezpośrednią detekcję fal grawitacyjnych. Przebieg pasował do końcowego obiegu i połączenia dwóch czarnych dziur. W pierwotnym opisie miały około 36 i 29 M☉, a pozostałość około 62 M☉. To przybliżenia z niepewnością, nie ważenie z dokładnością do całego Słońca.',
    'Gdzie podziała się różnica? Fale grawitacyjne uniosły energię równoważną około 3 masom Słońca: około 5,4 × 10⁴⁷ J. J oznacza dżul, jednostkę energii; zapis 10⁴⁷ oznacza jedynkę z 47 zerami. Energia ta odpowiadałaby pełnej zamianie trzech Słońc według E = mc². Nie oznacza to, że trzy zwykłe gwiazdy dosłownie spłonęły albo że powstała substancja nazywana „czystą energią”.'
  ],[
    ['Skąd pochodzi energia, skoro nic nie ucieka z horyzontu?','Rozliczamy energię całego układu, w tym ruch i oddziaływanie grawitacyjne. Podczas zacieśniania orbity i przebudowy geometrii energia jest unoszona przez fale. Nie wymaga to ucieczki materii czy wiadomości z wnętrza horyzontu. Masa końcowej czarnej dziury jest mniejsza od sumy początkowych mas; bilans uwzględnia energię, która odeszła w falach.'],
    ['Co mierzy LIGO?','LIGO porównuje światło lasera wysłane w dwa prostopadłe ramiona. Fala grawitacyjna nieco zmienia ich względne długości, rozciągając jeden kierunek i ściskając drugi, a potem odwrotnie. Zmienia się wynik porównania wracającego światła. To detektor zmian odległości, nie mikrofon i nie fotografia czarnych dziur.'],
    ['Skąd znamy masy i wiemy, że to połączenie?','Porównujemy zmiany częstotliwości i siły sygnału z obliczeniami teorii względności. Coraz szybszy obieg, połączenie oraz wygasające drgania końcowej czarnej dziury dają charakterystyczny wzór. Dwa detektory odebrały zgodne sygnały z małym opóźnieniem. Dopasowanie pozwala oszacować masy wraz z zakresem niepewności.'],
    ['Czy to ten sam obieg co w modelu grawitacji wyżej?','W prostym modelu orbity wyżej celowo pomijamy straty energii na fale i pokazujemy stałą orbitę. Tutaj te straty są istotą zjawiska: dwie bardzo zwarte masy zbliżają się, ruch przyspiesza i ostatecznie się łączą. Animacja jest schematem faz, a nie numerycznym odtworzeniem danych LIGO.'],
    ['Czy fale grawitacyjne są „czystą energią”?','Fala niesie energię, tak jak światło też ją niesie, ale energia jest wielkością fizyczną, nie osobnym tworzywem. W tym przypadku wskazujemy konkretny nośnik: fale grawitacyjne. W próżni przenoszą zaburzenie lokalnie z prędkością światła.']
  ],'GW150914',mergerSource);
}
