const display = document.getElementById("display");
const aiSuggestion = document.getElementById("aiSuggestion");

let history = [];

function add(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        const expression = display.value;
        const result = eval(expression);

        display.value = result;
        history.push(expression);

        generateAISuggestion();
    } catch {
        display.value = "Error";
    }
}

function generateAISuggestion() {
    let suggestion = "¡Sigue jugando con los números! 🍄";

    const additions = history.filter(h => h.includes("+")).length;
    const multiplications = history.filter(h => h.includes("*")).length;
    const divisions = history.filter(h => h.includes("/")).length;
    const largeNumbers = history.some(h => /\d{3,}/.test(h));

    if (additions > 3 && multiplications > 2) {
        suggestion = "¡Nivel avanzado! Prueba algo como: (8+4)*5 ⭐";
    } 
    else if (divisions > 2) {
        suggestion = "Mucho dividir… intenta porcentajes: 250*20/100 🍄";
    } 
    else if (largeNumbers) {
        suggestion = "¡Números grandes! Calcula promedios o combinaciones 🔥";
    } 
    else if (history.length > 5) {
        suggestion = "¡Buen progreso! Usa paréntesis para combos más fuertes 🕹";
    }

    aiSuggestion.innerText = suggestion;
}
