import { structureStages } from './structure-stages.mjs';
import { additionStages } from './chapter-additions.mjs';
import { stellarStages } from './stellar-scenes.mjs';
import { planetStages } from './planet-scenes.mjs';
import {galaxyStages} from './galaxy-scenes.mjs';
import {solarStages} from './solar-scenes.mjs';
import {earthStages} from './earth-scenes.mjs';
import {futureStages} from './future-scenes.mjs';
export const stages={
  ...futureStages,
  ...earthStages,
  ...solarStages,
  ...galaxyStages,
  ...planetStages,
  ...structureStages,
  ...additionStages,
  ...stellarStages,
  expansion:[['Rodzynki są blisko','Wyobraź sobie wycinek ciasta z rodzynkami. Ciasto oznacza przestrzeń, rodzynki — odległe galaktyki. To porównanie rozszerzania, a nie wygląd samego początku kosmosu.'],['Rośnie ciasto pomiędzy nimi','Rodzynki nie przemieszczają się samodzielnie przez ciasto i nie zwiększają rozmiarów. Oddalają się, bo rośnie to, co jest między nimi.'],['Odstępy są większe','Podobnie rosną odległości między dalekimi galaktykami. Wszechświat nie ma jednak znanej krawędzi wypieku ani piekarnika — tych cech porównania nie przenosimy do kosmosu.']],
  quarks:[['Bardzo gorąca mieszanina','Małe znaki przedstawiają kwarki i gluony: składniki późniejszych protonów i neutronów. Nie są jeszcze zamknięte w takich większych cząstkach.'],['Mieszanina się ochładza','Wraz ze spadkiem temperatury kwarki zostają związane w grupy. Zbliżające się kropki pokazują ten proces umownie, a nie rzeczywiste trajektorie.'],['Powstają większe składniki','Protony i neutrony są już związanymi układami. Później staną się składnikami jąder, czyli środków atomów. Gotowych atomów jeszcze nie ma.']],
  nuclei:[['Składniki poruszają się osobno','Dwa kolory oznaczają protony i neutrony. Małe niebieskawe kropki to elektrony. Tak odróżniamy składniki, a nie ich prawdziwe kolory.'],['Łączą się lekkie jądra','Niektóre protony i neutrony tworzą trwalsze grupy. Proces budowania takich jąder nazywamy nukleosyntezą.'],['Jądro to jeszcze nie atom','Elektrony pozostają osobno. Na neutralne atomy, w których elektrony są związane z jądrami, trzeba poczekać znacznie dłużej.']],
  recombination:[['Światło ciągle zmienia kierunek','Fotony, czyli małe porcje światła, często spotykają swobodne elektrony. Ich droga jest poszarpana, a daleka podróż utrudniona.'],['Elektrony wiążą się z jądrami','Gdy kosmos jest chłodniejszy, powstają neutralne atomy. Okręgi oznaczają związanie elektronu, a nie dokładną trasę jego ruchu.'],['Światło może podróżować dalej','Jest mniej swobodnych elektronów. Proste smugi pokazują, że fotony dużo rzadziej zmieniają kierunek. To otwiera drogę promieniowaniu, które dziś znamy jako CMB.']],
  cmb:[['Przyglądamy się staremu światłu','Owal oznacza całą mapę nieba. Pokazujemy, jak można odczytywać CMB — to nie animacja powstawania dzisiejszych galaktyk.'],['Uwydatniamy drobne różnice','Cieplejsze i chłodniejsze kolory ujawniają małe różnice temperatury. Kolory są umowne, a kontrast zwiększony, żeby można było dostrzec ideę.'],['Mapa staje się czytelna','Plamki nie są gwiazdami. Pomagają badać nierówności w młodym kosmosie. To autorski schemat, nie prawdziwe dane z satelity.']],
  collapse:[['Gaz jest nierówno rozłożony','Niektóre obszary mają trochę więcej materii. Jasność kropek oznacza tu materiał, a nie świecenie gotowych gwiazd.'],['Grawitacja zbiera materiał','Gęstsze obszary przyciągają kolejną materię. Kropki przesuwają się ku zagęszczeniu, pokazując kurczenie obłoku.'],['Środek może się ogrzewać','Ściskany gaz gęstnieje, a jego centrum może być coraz gorętsze. To przygotowuje miejsce narodzin gwiazdy, mimo że kosmos średnio stygnie.']],
  'first-stars':[['Obłoki zaczynają się kurczyć','Grawitacja zbiera wodór i hel. Te dwa proste pierwiastki dominują w materiale pierwszych gwiazd.'],['Centrum robi się wystarczająco gorące','W środku rusza synteza jądrowa: lekkie jądra łączą się w cięższe, uwalniając energię. Obłok zaczyna świecić jak gwiazda.'],['Pojawiają się pierwsze gwiazdy','To populacja III, czyli nazwa pierwszego pokolenia gwiazd. Pokazane obiekty różnią się rozmiarami: nie zakładamy, że wszystkie były jednakowe.']],
  galaxies:[['Istnieją mniejsze skupiska','Gwiazdy i gaz tworzą początkowo niewielkie, często nieregularne układy. Nie wszystkie przypominają dzisiejsze spirale.'],['Grawitacja zbliża układy','Skupiska przyciągają materię i mogą się łączyć. Ruch pokazuje budowanie większych całości, a nie zderzenia pojedynczych gwiazd jak bilardowych kul.'],['Rosną galaktyki','Powstają większe układy związane grawitacją. Galaktyka obejmuje wiele gwiazd i gaz, więc nie jest kolejną nazwą jednej gwiazdy.']],
  solar:[['Młode Słońce otacza dysk','Spłaszczony, obracający się obszar zawiera gaz i pył. Został po formowaniu naszej gwiazdy.'],['Materiał zbiera się w skupiska','Drobiny zderzają się i łączą. Coraz większe ciała powoli przejmują część materiału dysku.'],['Pojawiają się planety','Widoczne ciała oznaczają przyszłe planety. Skróciliśmy ogromny czas ich formowania; rozmiary i odległości na rysunku są umowne.']],
  web:[['Nie wszędzie jest tyle samo materii','Rozproszone skupiska zajmują nierównomiernie przestrzeń. Niektóre obszary pozostają znacznie mniej wypełnione.'],['Powstają połączenia i skupiska','Grawitacja buduje większe struktury. Linie pokazują włókna materii między skupiskami galaktyk, a nie świecące przewody.'],['Odsłania się kosmiczna sieć','Jasne węzły symbolizują skupiska wielu galaktyk. To spojrzenie na ogromną skalę: pojedyncze planety i gwiazdy są tu zbyt małe do pokazania.']]
};
