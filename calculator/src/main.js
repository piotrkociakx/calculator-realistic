import './style.css';

// Elementy UI
const viewCalc = document.getElementById('view-calc');
const viewMenu = document.getElementById('view-menu');
const viewApp = document.getElementById('view-app');
const menuList = document.getElementById('menu-list');
const buttons = document.querySelectorAll('button');

// Stany Kalkulatora
let mode = 'calc'; // 'calc', 'menu', 'app'
let expression = '';
let resetScreen = false;

// Baza aplikacji do folderu publicznego /apps/
const apps = [
  { name: 'Uklad Rownan (Recznie)', url: '/apps/sys_eq.html' },
  { name: 'Rownanie kwadratowe', url: '/apps/quadratic.html' },
  { name: 'Podstaw Wzory', url: '/apps/formulas.html' }
];
let activeAppIndex = 0;

// Aktualizuje główny ekran widoku klasycznego kalkulatora. 
// Jeśli użytkownik jeszcze nic nie wpisał (puste równanie), na ekranie domyślnie pokazuje zera ("0").
function updateCalcDisplay() {
  viewCalc.textContent = expression === '' ? '0' : expression;
}

// Renderuje (buduje od nowa) listę aplikacji w trybie menu. 
// Dodaje symbol strzałki ">" oraz pogrubia tekst przy aktualnie podświetlonej aplikacji, by ułatwić nawigację strzałkami.
function updateMenuDisplay() {
  menuList.innerHTML = '';
  apps.forEach((app, idx) => {
    const li = document.createElement('li');
    li.textContent = (idx === activeAppIndex ? '> ' : '  ') + app.name;
    li.className = idx === activeAppIndex ? 'text-black font-bold' : 'text-gray-600';
    menuList.appendChild(li);
  });
}

// Główny "dyżurny ruchu" dla ekranów.
// Zmienia aktualny tryb kalkulatora (wyświetlacz klasyczny, lista menu, okno aplikacji HTML) 
// wyświetlając odpowiednie warstwy (div-y) i chowając pozostałe w oparciu o argument 'newMode'.
function setMode(newMode) {
  mode = newMode;
  viewCalc.style.display = mode === 'calc' ? 'flex' : 'none';
  viewMenu.style.display = mode === 'menu' ? 'flex' : 'none';
  viewApp.style.display = mode === 'app' ? 'block' : 'none';
  
  if (mode === 'menu') {
    updateMenuDisplay();
  } else if (mode === 'app') {
    viewApp.src = apps[activeAppIndex].url;
  } else if (mode === 'calc') {
    updateCalcDisplay();
  }
}

// Czuwa nad tym jak działają strzałki kiedy mamy otwarte menu aplikacji na "telebimku".
// Jeśli ruszasz klawiszem góra/dół (▲▼) przewijamy listę, OK odpala app-kę twardą ramką (setMode('app')), 
// a BACK/ON ewakuuje z powrotem do zera kalkulatora klasycznego (setMode('calc')).
function handleMenuKey(key) {
  if (key === '▲') {
    activeAppIndex = (activeAppIndex - 1 + apps.length) % apps.length;
    updateMenuDisplay();
  } else if (key === '▼') {
    activeAppIndex = (activeAppIndex + 1) % apps.length;
    updateMenuDisplay();
  } else if (key === 'OK') {
    setMode('app');
  } else if (key === 'BACK' || key === 'ON') {
    setMode('calc');
  }
}

// Historyczna pozostałość układów równań na sztywno, z czasów sprzed dodania apek (wymagały np: {x+2=0}). 
// Jeśli kalkulator zobaczy klamrę, po prostu rzuci podpowiedź: użyj po to dedykowanego MENU.
function solveSystem(expr) {
  let eqs = expr.split('{}');
  if (eqs.length !== 2) return null;
  // ... Została utrzymana w razie gdyby użytkownik wpisał Ręcznie w klasycznym kalkulatorze ...
  return "Use APPS -> Uklad Rownan APKA"; // Nowe polecenie kierujące do inteligentnych apek ;)
}

// Twórca wyrażeń; to tutaj bije puls logiki wpisywania zwykłego działania (np. 15 × 5 + 3) na klasycznym kalkulatorze w czasie gdy tryb == 'calc'.
// Tłumaczy kliknięte nazwy przycisków na cyfry, blokuje skrajności, przesuwa znaki procentów i liczy ostateczny wynik za pomocą silnika new Function() JavaScript.
// Gdy ktoś kliknie cofanie na "0" (nic nie ma na ekranie) - odpala MENU aplikacji!
function handleCalcKey(value) {
  if (value === 'ON') {
    expression = '';
    resetScreen = false;
  } else if (value === 'BACK') {
    if (expression === '') {
      setMode('menu'); // PRZEJŚCIE DO MENU GDY PUSTY EKRAN!
      return;
    }
    // Cofanie całego zapisu
    expression = '';
    resetScreen = false;
  } else if (value === '➔') {
    if (resetScreen) {
      expression = '';
      resetScreen = false;
    } else if (expression.length > 0 && expression !== 'Error') {
      expression = expression.slice(0, -1);
    }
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
        const result = new Function('return ' + calcExpression)();
        expression = String(parseFloat(result.toPrecision(12))); 
      }
    } catch (e) {
      expression = 'Error';
    }
    resetScreen = true;
  } else if (value === '=') {
    // Mały klawisz "=" do pisania równania
    if (resetScreen) { expression = '='; resetScreen = false; }
    else { expression += '='; }
  } else if (value === '√') {
    try {
      let calcExpression = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**');
      const val = new Function('return ' + calcExpression)();
      expression = val < 0 ? 'Error' : String(Math.sqrt(val));
    } catch (e) {
      expression = 'Error';
    }
    resetScreen = true;
  } else if (value === '%') {
    try {
      let calcExpression = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**');
      const val = new Function('return ' + calcExpression)();
      expression = String(val / 100);
    } catch (e) {
      expression = 'Error';
    }
    resetScreen = true;
  } else if (!['▲', '▼', '◀', '▶', 'OK'].includes(value)) {
    if (resetScreen && /[0-9xy{}]/.test(value)) {
      expression = value;
      resetScreen = false;
    } else {
      if (resetScreen) resetScreen = false;
      expression += value;
    }
  }
  
  if (expression.length > 50) expression = expression.slice(0, 50);
  updateCalcDisplay();
}

// "Centrala kierowania ruchem przycisków". To pierwsza funkcja wywoływana na całym świecie przez po kliknięciu elementu interfejsu (lub wciśnięciu myszką).
// Dostaje z eventListeners jeden napis np: klawisz "." albo "OK" a następnie przekierowuje akcje do 'calc', 'menu' (strzałki do aplikacji) 
// albo iframe'a aplikacji przez postMessage (dzięki czemu apka sama sobie zinterpretuje sygnał np. "-" bez brudzenia głównego kontrolera).
function handleInput(key) {
  if (mode === 'calc') {
    handleCalcKey(key);
  } else if (mode === 'menu') {
    handleMenuKey(key);
  } else if (mode === 'app') {
    // Escape hatch: klawisz ON wraca do twardego menu startowego "calc"
    if (key === 'ON') {
      setMode('calc');
      return;
    }
    // Hard BACK do root menu gdy użyto klawisza BACK globalnie
    if (key === 'BACK' && viewApp.contentWindow) {
        // Jeśli chcemy by aplikacja zarządzała BACK zostawiamy wysłanie eventu,
        // jednak najprościej po prostu pozwolić jej reagować albo pozwolić wracać
        // viewApp.contentWindow.postMessage({ key: 'BACK' }, '*');
        setMode('menu');  // W razie czego back wraca do meny aplikacji
        return;
    }
    
    // Jeśli to klawisz w trybie aplikacji:
    let keySend = key === 'ACTION=' ? 'OK' : key;
    if (keySend === '−') keySend = '-'; // Normalize minus sign
    
    viewApp.contentWindow.postMessage({ key: keySend }, '*');
  }
}

// Inicjalizacja zdarzeń
buttons.forEach(button => {
  button.addEventListener('click', (e) => {
    // Odczyt po zdefiniowanym customowym data-key
    const key = button.getAttribute('data-key') || button.textContent.trim();
    handleInput(key);
    
    // Add a simple "click" visual effect
    button.classList.add('opacity-75', 'scale-95', 'transition-transform');
    setTimeout(() => button.classList.remove('opacity-75', 'scale-95'), 100);
  });
});

// Setup domyślny
setMode('calc');
