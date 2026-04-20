# Dokumentacja main.js - Linia Po Linii

## Część 1: Import Stylów i Pobieranie Elementów HTML

```javascript
import './style.css';
```
**Wyjaśnienie:** Importuje plik CSS (`style.css`) do naszego projektu JavaScript. Dzięki temu style z tego pliku będą dostępne dla całej aplikacji. Jest to funkcja nowoczesnego JavaScript'u (ES6 modules).

---

```javascript
// Elementy UI
const viewCalc = document.getElementById('view-calc');
```
**Step by step:**
- `document` = Cały dokument HTML (cała strona internetowa)
- `.getElementById()` = Metoda wyszukująca element HTML po jego `id`
- `'view-calc'` = ID szukanego elementu (to jest `<div id="view-calc">` z index.html)
- `const` = Tworzy stałą zmienną, którą nie można zmienić
- `viewCalc` = Nazwa zmiennej, w której przechowujemy odniesienie do tego elementu

**Co to robi:** Zapisuje w zmiennej `viewCalc` referencję do ekranu klasycznego kalkulatora, żeby później móc go pokazywać/ukrywać.

```javascript
const viewMenu = document.getElementById('view-menu');
```
**Analogicznie:** Szuka elementu o id `view-menu` (to jest menu aplikacji) i zapisuje go w zmiennej `viewMenu`.

```javascript
const viewApp = document.getElementById('view-app');
```
**Analogicznie:** Szuka elementu `view-app` (to jest iframe do uruchamiania aplikacji HTML) i zapisuje referencję.

```javascript
const menuList = document.getElementById('menu-list');
```
**Analogicznie:** Szuka elementu `menu-list` (to jest lista `<ul>` z aplikacjami).

```javascript
const buttons = document.querySelectorAll('button');
```
**Step by step:**
- `document.querySelectorAll()` = Metoda szukająca **wszystkich** elementów pasujących do danego selektora
- `'button'` = Selektor CSS - szukamy wszystkich tagów `<button>`
- Zwraca **kolekcję** (listę) ze wszystkimi przyciskami na stronie
- Ta kolekcja trafia do zmiennej `buttons`

**Co to robi:** Zbiera wszystkie przyciski za jednym zamachem, żeby później dodać im obsługę kliknięć.

---

## Część 2: Zmienne Stanu (Pamięć Aplikacji)

```javascript
// Stany Kalkulatora
let mode = 'calc'; // 'calc', 'menu', 'app'
```
**Step by step:**
- `let` = Tworzy zmienną, którą _można_ zmienić (w przeciwieństwie do `const`)
- `mode` = Nazwa zmiennej
- `= 'calc'` = Przypisuje początkową wartość: string `'calc'`
- Komentarz `// 'calc', 'menu', 'app'` = Informuje nas jakie mogą być wartości

**Co to robi:** Zmienna pamięta, w jakim "trybie" aktualnie jesteśmy. Może być: klasyczny kalkulator (`calc`), menu aplikacji (`menu`), albo uruchamiana aplikacja (`app`).

```javascript
let expression = '';
```
**Step by step:**
- `let expression` = Tworzy zmienną `expression`
- `= ''` = Przypisuje początkową wartość: pusty string (pusty tekst)

**Co to robi:** Tutaj będziemy przechowywać całe równanie wpisane przez użytkownika, np. `"2+3*5"`.

```javascript
let resetScreen = false;
```
**Step by step:**
- `let resetScreen` = Tworzy zmienną `resetScreen`
- `= false` = Przypisuje początkową wartość `false` (fałsz)

**Co to robi:** Flaga (oznaczenie true/false) mówiąca nam, czy ekran jest "zamrożony" po obliczeniu wyniku. Jeśli `true`, to następny wpisany numer powinien zacząć nowe równanie. Jeśli `false`, to liczby dopisują się do istniejącego.

---

## Część 3: Baza Aplikacji

```javascript
// Baza aplikacji do folderu publicznego /apps/
const apps = [
```
**Step by step:**
- `const apps` = Tworzy stałą zmienną `apps`
- `= [` = Przypisuje jej tablicę (listę) - otwieramy nawias `[`

**Co to robi:** Zaczyna listę aplikacji. Ta tablica będzie zawierać obiekty z danymi o każdej aplikacji.

```javascript
  { name: 'Uklad Rownan (Recznie)', url: '/apps/sys_eq.html' },
```
**Step by step:**
- `{ }` = Tworzy obiekt JavaScript (jak słownik danych)
- `name: 'Uklad Rownan (Recznie)'` = Klucz `name` ma wartość tekstu (nazwa aplikacji widoczna w menu)
- `url: '/apps/sys_eq.html'` = Klucz `url` ma ścieżkę do pliku HTML tej aplikacji
- Przecinek na końcu `},` = Oznacza, że będą jeszcze kolejne obiekty

**Co to robi:** Definiuje pierwszą aplikację - układ równań. Kiedy użytkownik wybierze ją z menu, zostanie wczytana z `/apps/sys_eq.html`.

```javascript
  { name: 'Rownanie kwadratowe', url: '/apps/quadratic.html' },
  { name: 'Podstaw Wzory', url: '/apps/formulas.html' }
];
```
**Analogicznie:** Definiuje dwie kolejne aplikacje. Ostatnia bez przecinka, bo to koniec listy. Zamykamy nawias `]`.

```javascript
let activeAppIndex = 0;
```
**Step by step:**
- `let activeAppIndex` = Tworzy zmienną `activeAppIndex`
- `= 0` = Przypisuje liczbę `0`

**Co to robi:** Pamięta _numer_ (indeks) aktualnie wybranej aplikacji z listy. `0` = pierwsza aplikacja, `1` = druga, itd.

---

## Część 4: Funkcje Wyświetlania

```javascript
// Aktualizuje główny ekran widoku klasycznego kalkulatora...
function updateCalcDisplay() {
  viewCalc.textContent = expression === '' ? '0' : expression;
}
```
**Step by step:**
- `function updateCalcDisplay()` = Definiuje funkcję o nazwie `updateCalcDisplay` (nie ma parametrów)
- `viewCalc.textContent` = Zmienia tekst wewnątrz elementu `viewCalc` (ekranu głównego)
- `expression === ''` = Pytanie: czy `expression` jest równy pustemu stringowi?
  - `===` = Operator porównania (sprawdza czy wartości są identyczne)
  - `''` = Pusty string
- `? '0' : expression` = Operator trójkowy (if bez if):
  - Jeśli pytanie wyżej jest `true` → zwróć `'0'`
  - Jeśli `false` → zwróć `expression`

**Co to robi:** Jeśli użytkownik nic nie wpisał (expression jest puste), pokazuje `0`. Jeśli coś wpisał, pokazuje to, co wpisał.

```javascript
// Renderuje (buduje od nowa) listę aplikacji w trybie menu...
function updateMenuDisplay() {
  menuList.innerHTML = '';
```
**Step by step:**
- `function updateMenuDisplay()` = Definiuje funkcję do rysowania menu
- `menuList.innerHTML = ''` = Czyści całą zawartość elementu `menuList` (ustawia na pusty string)
  - `innerHTML` = Cały HTML wewnątrz elementu
  - `''` = Pusty tekst

**Co to robi:** Czyści listę aplikacji (usuwamy stare pozycje), żeby za chwilę wstawić nowe).

```javascript
  apps.forEach((app, idx) => {
```
**Step by step:**
- `apps.forEach()` = Metoda pętli - przechodzi po każdym elemencie tablicy `apps`
- `(app, idx) => {` = Funkcja strzałkowa (arrow function):
  - `app` = Bieżący element (obiekt aplikacji)
  - `idx` = Bieżący indeks w tablicy (0, 1, 2...)
  - `=>` = Oznacza funkcję strzałkową

**Co to robi:** Dla każdej aplikacji w tablicy `apps` uruchamia kod w klamrach.

```javascript
    const li = document.createElement('li');
```
**Step by step:**
- `document.createElement('li')` = Tworzy nowy element HTML typu `<li>` (item listy)
- `const li` = Zapisuje go w zmiennej `li`

**Co to robi:** Tworzy nową linijkę na liście.

```javascript
    li.textContent = (idx === activeAppIndex ? '> ' : '  ') + app.name;
```
**Step by step:**
- `li.textContent =` = Ustawia tekst wewnątrz elementu `li`
- `(idx === activeAppIndex ? '> ' : '  ')` = Pytanie: czy to aktualnie wybrana aplikacja?
  - Jeśli tak (`true`) → dodaj strzałkę `'> '`
  - Jeśli nie (`false`) → dodaj spacje `'  '`
- `+ app.name` = Dołącz do tego, na koniec nazwę aplikacji

**Co to robi:** Jeśli to aktualnie zaznaczona aplikacja, pokazuje strzałkę `>` przed nazwą. Jeśli nie, pokazuje spacje (żeby wyrównać).

```javascript
    li.className = idx === activeAppIndex ? 'text-black font-bold' : 'text-gray-600';
```
**Step by step:**
- `li.className =` = Zmienia klasy CSS elementu `li`
- `idx === activeAppIndex ?` = Jeśli to zaznaczona aplikacja
- `'text-black font-bold'` = Zastosuj czarny tekst i pogrubienie (Tailwind)
- `:` 
- `'text-gray-600'` = Wpp zastosuj szary tekst

**Co to robi:** Zaznaczona aplikacja jest pogrubiona i czarna, pozostałe są szare.

```javascript
    menuList.appendChild(li);
```
**Step by step:**
- `.appendChild()` = Metoda dodająca element jako dziecko
- `li` = Element `<li>` który utworzyliśmy wyżej

**Co to robi:** Dodaje nową linijkę do listy aplikacji na ekranie.

```javascript
  });
}
```
**Co to robi:** Zamyka pętlę `forEach` i zamyka funkcję `updateMenuDisplay`.

---

## Część 5: Główny Switch Trybów

```javascript
// Główny "dyżurny ruchu" dla ekranów...
function setMode(newMode) {
  mode = newMode;
```
**Step by step:**
- `function setMode(newMode)` = Definiuje funkcję, która otrzymuje parametr `newMode`
- `mode = newMode` = Przypisuje nowy tryb do zmiennej globalnej `mode`

**Co to robi:** Aktualizuje w pamięci, w jakim trybie teraz jesteśmy.

```javascript
  viewCalc.style.display = mode === 'calc' ? 'flex' : 'none';
```
**Step by step:**
- `viewCalc.style.display` = Zmienia styl CSS (właściwość `display`)
- `mode === 'calc' ?` = Jeśli tryb to kalkulator
- `'flex'` = Pokaż element (display: flex)
- `'none'` = Ukryj element (display: none)

**Co to robi:** Pokazuje ekran kalkulatora, jeśli jesteśmy w trybie `calc`. Ukrywa go w pozostałych trybach.

```javascript
  viewMenu.style.display = mode === 'menu' ? 'flex' : 'none';
  viewApp.style.display = mode === 'app' ? 'block' : 'none';
```
**Analogicznie:** Pokazuje menu, jeśli tryb to `menu`. Pokazuje aplikację, jeśli tryb to `app`. Ukrywa w pozostałych przypadkach.

```javascript
  if (mode === 'menu') {
    updateMenuDisplay();
```
**Step by step:**
- `if (mode === 'menu')` = Jeśli aktualny tryb to menu
- `updateMenuDisplay()` = Uruchom funkcję rysującą menu

**Co to robi:** Kiedy przechodzimy do menu, przebuduj listę aplikacji na ekranie.

```javascript
  } else if (mode === 'app') {
    viewApp.src = apps[activeAppIndex].url;
```
**Step by step:**
- `else if (mode === 'app')` = W innym przypadku, jeśli tryb to aplikacja
- `viewApp.src =` = Zmienia adres URL iframe'a
- `apps[activeAppIndex].url` = Bierz URL z aktualnie wybranej aplikacji:
  - `apps` = tablica aplikacji
  - `[activeAppIndex]` = weź aplikację o indeksie `activeAppIndex`
  - `.url` = weź jej właściwość `url`

**Co to robi:** Wczytuje HTML wybranej aplikacji w iframe.

```javascript
  } else if (mode === 'calc') {
    updateCalcDisplay();
  }
}
```
**Co to robi:** Jeśli tryb to kalkulator, odśwież ekran kalkulatora. Zamyka funkcję.

---

## Część 6: Obsługa Menu

```javascript
// Czuwa nad tym jak działają strzałki kiedy mamy otwarte menu...
function handleMenuKey(key) {
  if (key === '▲') {
    activeAppIndex = (activeAppIndex - 1 + apps.length) % apps.length;
```
**Step by step:**
- `function handleMenuKey(key)` = Funkcja otrzymuje wciśnięty klawisz
- `if (key === '▲')` = Jeśli wciśnięto strzałkę do góry
- `activeAppIndex - 1` = Zmniejsz indeks o 1 (idziemy do aplikacji wyżej)
- `+ apps.length` = Dodaj liczbę aplikacji (w razie czego, żeby liczba nie była ujemna)
- `% apps.length` = Modulo - reszta z dzielenia, żeby "zawinąć" się na koniec listy jeśli jesteśmy na początku
- `updateMenuDisplay()` = Przebuduj wyświetlanie menu

**Co to robi:** Naciskając strzałkę w górę, przesuwamy się do poprzedniej aplikacji na liście. Jeśli jesteśmy na pierwszej, przesuwamy się na ostatnią (zapętlenie).

```javascript
  } else if (key === '▼') {
    activeAppIndex = (activeAppIndex + 1) % apps.length;
    updateMenuDisplay();
```
**Analogicznie:** Strzałka w dół przesyła nas do następnej aplikacji. Jeśli jesteśmy na ostatniej, przesuwamy się na pierwszą.

```javascript
  } else if (key === 'OK') {
    setMode('app');
  } else if (key === 'BACK' || key === 'ON') {
    setMode('calc');
  }
}
```
**Co to robi:** Jeśli OK, uruchamiamy wybraną aplikację (przełączamy tryb na `'app'`). Jeśli BACK lub ON, wracamy do kalkulatora (tryb `'calc'`).

---

## Część 7: Funkcja Układu Równań (Historyka)

```javascript
// Historyczna pozostałość...
function solveSystem(expr) {
  let eqs = expr.split('{}');
  if (eqs.length !== 2) return null;
  return "Use APPS -> Uklad Rownan APKA";
}
```
**Step by step:**
- `function solveSystem(expr)` = Funkcja do rozwiązywania równań (już nieużywana)
- `expr.split('{}')` = Dzieli tekst po znaku `{}`
- `eqs.length !== 2` = Jeśli nie ma dokładnie 2 równań, zwróć `null`
- Wpp zwróć wskazówkę do użycia dedykowanej aplikacji

**Co to robi:** Historyczna funkcja z czasów sprzed aplikacji. Teraz po prostu podpowiada, żeby użytkownik poszedł do specjalnej aplikacji.

---

## Część 8: Magiczna Funkcja Kalkulatora

```javascript
// Twórca wyrażeń...
function handleCalcKey(value) {
  if (value === 'ON') {
    expression = '';
    resetScreen = false;
  }
```
**Co to robi:** Jeśli wciśnięto ON (włącznik), wyczyść równanie i resetuj flagę.

```javascript
  } else if (value === 'BACK') {
    if (expression === '') {
      setMode('menu');
      return;
    }
    expression = '';
    resetScreen = false;
```
**Co to robi:** Jeśli BACK i ekran jest pusty, przejdź do menu. Otherwise wyczyść wszystko.

```javascript
  } else if (value === '➔') {
    if (resetScreen) {
      expression = '';
      resetScreen = false;
    } else if (expression.length > 0 && expression !== 'Error') {
      expression = expression.slice(0, -1);
```
**Step by step:**
- `value === '➔'` = Jeśli wciśnięto cofnięcie (backspace)
- `resetScreen ?` = Jeśli ekran jest zamrożony, wyczyść całość
- `expression.slice(0, -1)` = Usuń ostatni znak ze stringa:
  - `.slice(0, -1)` = Weź od znaku 0 do przedostatniego znaku

**Co to robi:** Cofnięcie usuwa ostatni wpisany znak. Lub jeśli ekran zamrożony - czyszczy wszystko.

```javascript
  } else if (value === 'ACTION=') {
    try {
      if (expression.includes('{}')) {
        let res = solveSystem(expression);
        expression = res !== null ? String(res) : 'Error';
      } else {
        let calcExpression = expression
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/−/g, '-')
          .replace(/\^/g, '**');
```
**Step by step:**
- `value === 'ACTION='` = Jeśli wciśnięto główny guzik równości
- `try { ... }` = Spróbuj wykonać kod wewnątrz. Jeśli błąd, przeskocz do `catch`
- `.includes('{}')` = Sprawdź czy wyrażenie zawiera `{}`
- `.replace(/×/g, '*')` = Zamień _wszystkie_ (`g` = global) znaki `×` na `*`
  - `/×/g` = Wyrażenie regularne szukające znaku mnożenia
- Podobnie zamieniamy `/`, `-`, `^` na znaki zrozumiałe dla JavaScriptu

**Co to robi:** Przygotowuje równanie do obliczenia zamieniając znaki specjalne na znaki JavaScript.

```javascript
        const result = new Function('return ' + calcExpression)();
        expression = String(parseFloat(result.toPrecision(12)));
```
**Step by step:**
- `new Function('return ' + calcExpression)` = Tworzy nową funkcję JavaScript z naszym wyrażeniem
- `()` = Natychmiast ją wykonuje
- `parseFloat()` = Konwertuje wynik na liczbę zmiennoprzecinkową
- `.toPrecision(12)` = Zaokrągla do 12 znaczących cyfr (żeby nie było zbyt wiele przylgów)
- `String()` = Konwertuje wynik z powrotem na tekst

**Co to robi:** Oblicza całe wyrażenie za pomocą silnika JavaScript i pokazuje wynik.

```javascript
    } catch (e) {
      expression = 'Error';
    }
    resetScreen = true;
```
**Co to robi:** Jeśli coś poszło nie tak, pokazuje `Error`. Potem zamraża ekran (następne число zacznie nowe równanie).

---

## Część 9: Obsługa Specjalnych Funkcji

```javascript
  } else if (value === '=') {
    if (resetScreen) { expression = '='; resetScreen = false; }
    else { expression += '='; }
  }
```
**Co to robi:** Mały guzik równości (z górnego rzędu) dodaje `=` do tekstu. Używany do pisania równań w aplikacjach.

```javascript
  } else if (value === '√') {
    try {
      let calcExpression = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**');
      const val = new Function('return ' + calcExpression)();
      expression = val < 0 ? 'Error' : String(Math.sqrt(val));
```
**Co to robi:** Oblicza pierwiastek z bieżącego wyrażenia. Jeśli liczba ujemna - błąd. Wpp pokazuje pierwiastek.

```javascript
  } else if (value === '%') {
    try {
      let calcExpression = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**');
      const val = new Function('return ' + calcExpression)();
      expression = String(val / 100);
```
**Co to robi:** Dzieli wyrażenie przez 100 (procent).

```javascript
  } else if (!['▲', '▼', '◀', '▶', 'OK'].includes(value)) {
    if (resetScreen && /[0-9xy{}]/.test(value)) {
      expression = value;
      resetScreen = false;
    } else {
      if (resetScreen) resetScreen = false;
      expression += value;
    }
  }
```
**Step by step:**
- `!['...'].includes(value)` = Jeśli wciśnięty klawisz _nie jest_ strzałką ani OK
- `resetScreen && /[0-9xy{}]/.test(value)` = i ekran zamrożony i to jest cyfra/litera
- `expression = value` = Zacznij nowe równanie
- `else expression += value` = Wpp dopisz do istniejącego równania

**Co to robi:** Obsługuje zwykłe wciśnięcia cyfr i operatorów - dopisuje je do równania.

```javascript
  if (expression.length > 50) expression = expression.slice(0, 50);
  updateCalcDisplay();
}
```
**Co to robi:** Limit długości równania (maks 50 znaków). Potem odświeży ekran.

---

## Część 10: Główny Kontroler

```javascript
// "Centrala kierowania ruchem przycisków"...
function handleInput(key) {
  if (mode === 'calc') {
    handleCalcKey(key);
  } else if (mode === 'menu') {
    handleMenuKey(key);
```
**Co to robi:** Główny przełącznik - w zależności od trybu, kieruje klawisz do odpowiedniej funkcji.

```javascript
  } else if (mode === 'app') {
    if (key === 'ON') {
      setMode('calc');
      return;
    }
    if (key === 'BACK' && viewApp.contentWindow) {
      setMode('menu');
      return;
    }
```
**Co to robi:** Jeśli jesteśmy w aplikacji, ON wraca do kalkulatora, BACK wraca do menu.

```javascript
    let keySend = key === 'ACTION=' ? 'OK' : key;
    if (keySend === '−') keySend = '-';
    viewApp.contentWindow.postMessage({ key: keySend }, '*');
```
**Co to robi:** Wysyła wciśnięty klawisz do aplikacji wewnątrz iframe za pomocą `postMessage`.

---

## Część 11: Event Listenery (Obsługa Kliknięć)

```javascript
// Inicjalizacja zdarzeń
buttons.forEach(button => {
  button.addEventListener('click', (e) => {
```
**Step by step:**
- `.addEventListener('click', ...)` = Dodaj obsługę na kliknięcie
- `(e) => { ... }` = Funkcja strzałkowa, która uruchamia się po kliknięciu
- `e` = Obiekt zdarzenia (informacje o kliknięciu)

**Co to robi:** Dla każdego przycisku dodajemy "słuchacza" - gdy ktoś na niego kliknie, uruchomi się funkcja.

```javascript
    const key = button.getAttribute('data-key') || button.textContent.trim();
    handleInput(key);
```
**Step by step:**
- `.getAttribute('data-key')` = Odczytaj atrybut `data-key` z przycisku HTML
- `|| button.textContent.trim()` = Jeśli go nie ma, użyj tekstu przycisku (bez spacji)
- `.trim()` = Usuń spacje z początku i końca

**Co to robi:** Odczytuje jaki klawisz został wciśnięty i przekazuje do głównego kontrolera.

```javascript
    button.classList.add('opacity-75', 'scale-95', 'transition-transform');
    setTimeout(() => button.classList.remove('opacity-75', 'scale-95'), 100);
```
**Co to robi:** Dodaje efekt wizualny - przycisk blednie i zmniejsza się na 100ms (0.1 sekundy).

```javascript
  });
});

// Setup domyślny
setMode('calc');
```
**Co to robi:** Zamyka pętlę. Na koniec ustawiamy domyślny tryb na `'calc'` (kalkulator).

---

## Podsumowanie Przepływu

1. Użytkownik **klika przycisk**
2. Event listener **odczytuje, który to klawisz** 
3. **`handleInput(key)`** - główny kontroler decyduje, do której funkcji to skierować
4. Odpowiednia funkcja (**`handleCalcKey`**, **`handleMenuKey`**, lub **postMessage**) obsługuje akcję
5. Zmienne stanu (`expression`, `mode`, `activeAppIndex`) się aktualizują
6. **`updateCalcDisplay()`** lub **`updateMenuDisplay()`** odświeża ekran
7. **HTML zmienia się na żywo** dzięki zmianom w `textContent` i `style.display`

To jest klasyczne podejście: **Zdarzenie → Logika → Stan → Wyświetlanie**
