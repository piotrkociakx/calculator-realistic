import './style.css';
import { solve, evaluate } from 'mathjs';

// ui z html
const viewCalc = document.getElementById('view-calc');
const viewMenu = document.getElementById('view-menu');
const viewApp = document.getElementById('view-app');
const menuList = document.getElementById('menu-list');
const buttons = document.querySelectorAll('button');

// tryby i stany
let mode = 'calc'; // opcje calc menu app
let expression = ''; // całe równanie
let resetScreen = false; // czy ekran zresetowany

// apki kalkulatora
const apps = [
  { name: 'Układy Równań', url: '/apps/sys_eq.html' },
  { name: 'Równanie kwadratowe', url: '/apps/quadratic.html' },
  { name: 'Wzory', url: '/apps/formulas.html' }
];
let activeAppIndex = 0;

// updatuje główny ekran
function updateCalcDisplay() {
  viewCalc.textContent = expression === '' ? '0' : expression;
}

// renderuje menu główne
function updateMenuDisplay() {
  menuList.innerHTML = '';
  apps.forEach((app, idx) => { // dla każej aplikacji i idx
    const li = document.createElement('li'); // tworzymy li
    li.textContent = (idx === activeAppIndex ? '> ' : '  ') + app.name; // dajemu mu w srodku strzałke jeżeli idx jest na tym trybie i zawsze nazwe
    li.className = idx === activeAppIndex ? 'text-black font-bold' : 'text-gray-600'; // ustawiamy tekst na czarnego bolda w klasie
    menuList.appendChild(li); // zastosujemy
  });
}

// aktualizuje i przełącza ekran miedzy widokami bo tak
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

// akcje dla przyciskow menu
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


// liczy obliczenia w trybie clac
function handleCalcKey(value) {
  if (value === 'ON') {
    expression = '';
    resetScreen = false;
  } else if (value === 'BACK') {
    if (expression === '') {
      setMode('menu'); // jak ekran pusty cofa do menu
      return;
    }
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
        expression = 'Error';
      } else if (expression.includes('=') && (expression.includes('x') || expression.includes('y'))) {
        // Rozwiąż równanie z x lub y
        const variable = expression.includes('x') ? 'x' : 'y';
        const normalized = expression
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/−/g, '-')
          .replace(/\^/g, '**');
        const solution = solve(normalized, variable);
        expression = solution.length > 0 ? String(solution[0]) : 'Error';
      } else {
        let calcExpression = expression // zmienia znaki na te js owe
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
  } else if (value === '=') { // = ale to do równań
    if (resetScreen) { expression = '='; resetScreen = false; }
    else { expression += '='; }
  } else if (value === '√') { // pierwiastek
    try {
      let calcExpression = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**');
      const val = new Function('return ' + calcExpression)();
      expression = val < 0 ? 'Error' : String(Math.sqrt(val));
    } catch (e) {
      expression = 'Error';
    }
    resetScreen = true;
  } else if (value === '%') { // procent
    try {
      let calcExpression = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**');
      const val = new Function('return ' + calcExpression)();
      expression = String(val / 100);
    } catch (e) {
      expression = 'Error';
    }
    resetScreen = true;
  } else if (!['▲', '▼', '◀', '▶', 'OK'].includes(value)) { // klikanie d pada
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

function handleInput(key) {
  if (mode === 'calc') {
    handleCalcKey(key);
  } else if (mode === 'menu') {
    handleMenuKey(key);
  } else if (mode === 'app') {
    if (key === 'ON') {
      setMode('calc');
      return;
    }
    if (key === 'BACK' && viewApp.contentWindow) {
        setMode('menu');
        return;
    }
  
    let keySend = key === 'ACTION=' ? 'OK' : key;
    if (keySend === '−') keySend = '-'; // Normalize minus sign
    
    viewApp.contentWindow.postMessage({ key: keySend }, '*');
  }
}

// init
buttons.forEach(button => {
  button.addEventListener('click', (e) => {
    const key = button.getAttribute('data-key') || button.textContent.trim();
    handleInput(key);
    
    // fajny efekt kliku
    button.classList.add('opacity-75', 'scale-95', 'transition-transform');
    setTimeout(() => button.classList.remove('opacity-75', 'scale-95'), 100);
  });
});

// nowe okno przycisk
const newWindowBtn = document.getElementById('new-window-btn');
if (newWindowBtn) {
  newWindowBtn.addEventListener('click', () => {
    window.open(window.location.href, 'calculator-new', 'width=480,height=680,resizable=yes,scrollbars=no');
  });
}

// setup
setMode('calc');
