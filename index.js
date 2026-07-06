// Calculator JS

function getDisplay() {
    return document.getElementById('display');
}

function appendtoDisplay(input) {
    const display = getDisplay();
    if (!display) return;
    display.value += input;
}

function clearDisplay() {
    const display = getDisplay();
    if (!display) return;
    display.value = '';
}

function calculate() {
    const display = getDisplay();
    if (!display) return;
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}
