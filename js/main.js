// Создание всех элементов через JavaScript
const calculator = document.createElement('div');
const display = document.createElement('div');
const buttonsContainer = document.createElement('div');

// Добавление элементов в body
document.body.appendChild(calculator);
calculator.appendChild(display);
calculator.appendChild(buttonsContainer);

// Установка всех стилей через JavaScript
document.body.style.margin = '0';
document.body.style.padding = '0';
document.body.style.display = 'flex';
document.body.style.justifyContent = 'center';
document.body.style.alignItems = 'center';
document.body.style.minHeight = '100vh';
document.body.style.backgroundColor = '#000';
document.body.style.fontFamily = 'Arial, sans-serif';

calculator.style.width = '320px';
calculator.style.backgroundColor = '#000';
calculator.style.borderRadius = '20px';
calculator.style.padding = '20px';
calculator.style.boxShadow = '0 0 20px rgba(255,255,255,0.1)';

display.style.width = '100%';
display.style.height = '100px';
display.style.color = '#fff';
display.style.borderRadius = '10px';
display.style.marginBottom = '20px';
display.style.padding = '0 20px';
display.style.fontSize = '48px';
display.style.display = 'flex';
display.style.alignItems = 'center';
display.style.justifyContent = 'flex-end';
display.style.overflow = 'hidden';
display.textContent = '0';

buttonsContainer.style.display = 'grid';
buttonsContainer.style.gridTemplateColumns = 'repeat(4, 1fr)';
buttonsContainer.style.gap = '12px';

// Массив кнопок калькулятора (точно как на картинке)
const buttons = [
    'AC', '✗', '%', '÷',
    '7', '8', '9', '×',
    '4', '5', '6', '−',
    '1', '2', '3', '+',
    '0', '.', '=', '⇌'
];

let currentInput = '0';
let previousInput = '';
let operator = '';
let shouldResetDisplay = false;

// Функция обновления дисплея
function updateDisplay() {
    display.textContent = currentInput;
}

// Функция вычисления
function calculate() {
    const prev = parseFloat(previousInput.replace(',', '.'));
    const current = parseFloat(currentInput.replace(',', '.'));
    let result = 0;

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '−':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            result = current !== 0 ? prev / current : 'Error';
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }

    // Форматирование числа с запятой
    currentInput = result.toString().replace('.', ',');
    operator = '';
    previousInput = '';
    shouldResetDisplay = true;
}

// Создание кнопок
buttons.forEach(buttonText => {
    const button = document.createElement('button');
    button.textContent = buttonText;
    
    // Базовые стили кнопок
    button.style.height = '70px';
    button.style.border = 'none';
    button.style.borderRadius = '35px';
    button.style.fontSize = '24px';
    button.style.fontWeight = 'normal';
    button.style.cursor = 'pointer';
    button.style.transition = 'all 0.2s';
    
    // Стили для разных типов кнопок
    if (buttonText === '0') {
        button.style.gridColumn = 'span 2';
        button.style.backgroundColor = '#333';
        button.style.color = '#fff';
    } else if (['AC', '✗', '%'].includes(buttonText)) {
        // Верхний ряд - серые кнопки
        button.style.backgroundColor = '#a5a5a5';
        button.style.color = '#000';
    } else if (['÷', '×', '−', '+', '='].includes(buttonText)) {
        // Правый ряд - оранжевые кнопки
        button.style.backgroundColor = '#fe9500';
        button.style.color = '#fff';
    } else if (buttonText === '⇌') {
        // Специальные кнопки
        button.style.backgroundColor = '#fe9500';
        button.style.color = '#fff';
    } else {
        // Цифры и точка - темные кнопки
        button.style.backgroundColor = '#333';
        button.style.color = '#fff';
    }
    
    // Эффекты при наведении
    button.addEventListener('mouseover', () => {
        if (buttonText === '0') {
            button.style.backgroundColor = '#555';
        } else if (['AC', '✗', '%'].includes(buttonText)) {
            button.style.backgroundColor = '#d4d4d4';
        } else if (['÷', '×', '−', '+', '=', '⇌'].includes(buttonText)) {
            button.style.backgroundColor = '#ffb143';
        } else {
            button.style.backgroundColor = '#555';
        }
    });
    
    button.addEventListener('mouseout', () => {
        if (buttonText === '0') {
            button.style.backgroundColor = '#333';
        } else if (['AC', '✗', '%'].includes(buttonText)) {
            button.style.backgroundColor = '#a5a5a5';
        } else if (['÷', '×', '−', '+', '=', '⇌'].includes(buttonText)) {
            button.style.backgroundColor = '#fe9500';
        } else {
            button.style.backgroundColor = '#333';
        }
    });
    
    // Обработчик клика
    button.addEventListener('click', () => {
        if (buttonText === 'AC') {
            // Очистка всего
            currentInput = '0';
            previousInput = '';
            operator = '';
            shouldResetDisplay = false;
        } else if (buttonText === '✗') {
            // Удаление последнего символа
            if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = '0';
            }
        } else if (buttonText === '=') {
            // Вычисление
            if (previousInput && operator && currentInput !== '') {
                calculate();
            }
        } else if (['+', '−', '×', '÷', '%'].includes(buttonText)) {
            // Операторы
            if (currentInput !== '' && currentInput !== 'Error') {
                if (previousInput && operator) {
                    calculate();
                }
                operator = buttonText;
                previousInput = currentInput;
                shouldResetDisplay = true;
            }
        } else if (buttonText === '⇌') {
            // Смена знака (плюс/минус)
            if (currentInput !== '0' && currentInput !== 'Error') {
                if (currentInput.startsWith('-')) {
                    currentInput = currentInput.slice(1);
                } else {
                    currentInput = '-' + currentInput;
                }
            }
        } else if (buttonText === '.') {
            // Десятичная точка (запятая)
            if (shouldResetDisplay) {
                currentInput = '0,';
                shouldResetDisplay = false;
            } else if (!currentInput.includes(',')) {
                currentInput += ',';
            }
        } else {
            // Цифры
            if (currentInput === '0' || currentInput === 'Error' || shouldResetDisplay) {
                currentInput = buttonText;
                shouldResetDisplay = false;
            } else {
                currentInput += buttonText;
            }
        }
        
        updateDisplay();
    });
    
    buttonsContainer.appendChild(button);
});

// Адаптивность для мобильных устройств
function handleResize() {
    const screenWidth = window.innerWidth;
    
    if (screenWidth <= 480) {
        calculator.style.width = '100%';
        calculator.style.borderRadius = '0';
        calculator.style.padding = '15px';
        display.style.height = '80px';
        display.style.fontSize = '36px';
        
        const allButtons = buttonsContainer.querySelectorAll('button');
        allButtons.forEach(btn => {
            btn.style.height = '60px';
            btn.style.fontSize = '20px';
            btn.style.borderRadius = '30px';
        });
        
        buttonsContainer.style.gap = '10px';
    } else {
        calculator.style.width = '320px';
        calculator.style.borderRadius = '20px';
        calculator.style.padding = '20px';
        display.style.height = '100px';
        display.style.fontSize = '48px';
        
        const allButtons = buttonsContainer.querySelectorAll('button');
        allButtons.forEach(btn => {
            btn.style.height = '70px';
            btn.style.fontSize = '24px';
            btn.style.borderRadius = '35px';
        });
        
        buttonsContainer.style.gap = '12px';
    }
}

// Инициализация
window.addEventListener('resize', handleResize);
handleResize();
updateDisplay();