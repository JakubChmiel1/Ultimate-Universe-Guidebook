import * as history from './history-data.mjs';
import * as structure from './structure-data.mjs';

export const guideChapters={
  history:{...history,id:'history',number:1,title:'Historia',titleEnd:'wszechświata.',intro:'Od gorącej kosmicznej zupy do świata, z którego patrzysz w gwiazdy.',cardId:'historia-wszechswiata',quizTitle:'Test · historia wszechświata',menuLabel:'Epoki rozdziału',menuTitle:'Wybierz epokę',storageKey:'universe-history-best-v1',sourceNote:'Wyjaśnienia, rysunki i animacje powstały dla tej aplikacji. Podstawą historii są opracowania NASA, ESA i CERN. Quasi-gwiazdy pokazujemy jako model teoretyczny.'},
  structure:{...structure,id:'structure',number:2,title:'Struktura',titleEnd:'wszechświata.',intro:'Od Księżyca przy Ziemi do największej mapy, jaką możemy obserwować.',cardId:'struktura-wszechswiata',quizTitle:'Test · struktura wszechświata',menuLabel:'Skale rozdziału',menuTitle:'Wybierz skalę',storageKey:'universe-structure-best-v1',sourceNote:'Wyjaśnienia i animacje są autorskie. Podstawą rozdziału są materiały NASA oraz prace o mapowaniu Laniakei. Obserwowalny wszechświat nie oznacza całego kosmosu, a granice obszarów przepływów zależą od danych.'}
};
