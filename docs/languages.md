# Języki aplikacji

Wersja 0.1.43 dodaje Polski / English w ustawieniach. Wybór jest zapisywany wraz z pozostałymi preferencjami. Przełączenie zachowuje rozdział i widoczne zagadnienie oraz kolejność pytań, odpowiedzi i wynik rozpoczętych testów. Rekordy mają wspólne klucze w obu językach, więc zmiana języka nie zeruje najlepszych wyników.

Angielski obejmuje interfejs, osiem rozdziałów, komiksy, słownik, podpisy autorskich animacji, kalkulatory, testy i opisy galerii. Nazwy własne autorów zdjęć, identyfikatory źródeł i pliki mediów pozostają oryginalne. Angielska wersja korzysta z tych samych modeli fizycznych i sterowania; nie ma osobnej kopii logiki do ręcznego rozwijania.

## Pliki i budowanie

- `locales/en.json`: edytowalny katalog tłumaczeń. Nazewnictwo fizyczne i krótkie etykiety są korygowane w tym pliku.
- `locales/term-patterns.en.json`: angielskie wyrażenia rozpoznające pojęcia, z aliasami generowanymi w `tools/prepare-english.mjs`.
- `locales/wiki.en.json`: angielskie odpowiedniki polskich haseł, ustalone z odnośników międzyjęzykowych Wikipedii. Gdy brak odpowiednika, otwierana jest wyszukiwarka angielskiej Wikipedii.
- `tools/localization.mjs`: analizuje składnię JavaScript, tłumaczy teksty i fragmenty HTML oraz buduje jeden angielski moduł. Zachowuje identyfikatory, selektory, adresy źródeł, wzory i nazwy plików. Parametry interpolacji są utrzymywane jako odwołania do tych samych wyrażeń.
- `app/src/main/assets/en.mjs`, `index-en.html`, `wiki-en.mjs`: gotowe zasoby potrzebne do działania offline. Nie wymagają serwera tłumaczeń ani połączenia z internetem.

`npm run locales:build` odtwarza zasoby z kodu i katalogów. Skrypt budowania Androida uruchamia ten sam proces przed Gradle. Brakujące tłumaczenia powodują błąd budowania zamiast niezauważalnego mieszania języków. Zwykłe budowanie nie łączy się z usługą tłumaczeń ani Wikipedią.

`tools/translate-catalog.mjs` jest pomocniczym narzędziem redakcyjnym do wstępnego tłumaczenia nowych, publicznych tekstów przez usługę Google Translate. Nie jest częścią aplikacji ani automatycznego budowania; zachowuje istniejące ręczne poprawki i sprawdza znaczniki interpolacji. Nowe tłumaczenia należy przejrzeć, szczególnie terminy astronomiczne i fizyczne. Opcjonalne `node tools/prepare-english.mjs --wiki` aktualizuje odnośniki Wikipedii.

## Sprawdzanie

Testy językowe obejmują działanie offline, kompletność ośmiu rozdziałów, angielskie odnośniki i powiązania słownika, niezmienność obliczeń i punktacji, zachowanie próby przy pytaniu ósmym, zapamiętanie preferencji oraz układ 320 px, pion, poziom i tekst 125%. Polskie testy pozostają testami oryginalnych treści.
