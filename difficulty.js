
// Mostrar el level-container cuando se selecciona la dificultad


// Variable global para almacenar el valor seleccionado
var selectedValue = '';
var flagLvl = "primera vez";
// Event listener para los botones
document.getElementById('difficulty-btn-easy').addEventListener('click', function () {
    document.getElementById('level-container').style.display = 'block';
    document.getElementById('difficulty-container').style.display = 'none';
    selectedValue = 'easy';
    loadGame();
});

document.getElementById('difficulty-btn-normal').addEventListener('click', function () {
    document.getElementById('level-container').style.display = 'block';
    document.getElementById('difficulty-container').style.display = 'none';
    selectedValue = 'normal';
    loadGame();
});

document.getElementById('difficulty-btn-hard').addEventListener('click', function () {
    document.getElementById('level-container').style.display = 'block';
    document.getElementById('difficulty-container').style.display = 'none';
    selectedValue = 'hard';
    loadGame();
});

document.getElementById('difficulty-btn-wotd').addEventListener('click', function () {
    document.getElementById('level-container').style.display = 'block';
    document.getElementById('difficulty-container').style.display = 'none';
    selectedValue = 'wotd';
    loadGame();
});

document.getElementById('difficulty-btn-time-trial').addEventListener('click', function () {
    document.getElementById('level-container').style.display = 'block';
    document.getElementById('difficulty-container').style.display = 'none';
    selectedValue = 'time trial';
    loadGame();
});

// Ejemplo de uso posterior del valor seleccionado
function doSomethingWithSelectedValue() {
    console.log('Selected value:', selectedValue);
}

function loadGame() {
    var script = document.createElement('script');
    script.src = 'game.js';
    document.body.appendChild(script);
}







function handleWordOfTheDayButton() {
    // Obtener la fecha actual
    var today = new Date();
    var currentDay = today.getDate();
    //var currentDateString = currentDay.toDateString(); 
    // Seed para el generador de números aleatorios basado en la fecha actual
    var seed = (currentDay * 2021) + 1; // Puedes ajustar el valor multiplicador si deseas diferentes palabras para diferentes años
    var savedSeed = localStorage.getItem("wordOfTheDaySeed");

    console.log(seed);
    console.log(savedSeed);
    var button = document.getElementById("difficulty-btn-wotd");

    // Verificar si el seed guardado coincide con el seed actual
    if (parseInt(savedSeed) === seed) {
        // Deshabilitar el botón
        button.disabled = true;

        //Funcion que muestra cuanto tiempo falta para el siguiente dia y se muestre en difficulty-btn-wotd
        showTimeRemaining();
        updateTimer();
        // No se necesita contar el tiempo porque la palabra ya está disponible para el día actual
    } else {
        // Elimina la seed actual en el almacenamiento local
        localStorage.removeItem("wordOfTheDay");
        localStorage.removeItem("wordOfTheDaySeed");

        // Habilitar el botón
        button.disabled = false;
    }
}

var calls = 0;
function showTimeRemaining() {
    // Obtener la fecha actual y la próxima fecha
    var today = new Date();
    var tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

    // Calcular la diferencia en milisegundos entre las dos fechas
    var timeRemaining = tomorrow - today;

    // Convertir los milisegundos a horas, minutos y segundos
    var hours = Math.floor(timeRemaining / (1000 * 60 * 60));
    var minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

    // Mostrar el tiempo restante en el elemento "difficulty-btn-wotd"



    calls++;

    if (calls % 5 === 1) {
        // Primera parte del ciclo
        if (language == "spanish") {
            var button = document.getElementById("difficulty-btn-wotd");
            button.innerText = "Sig. palabra";
        } else if (language == "english") {
            var button = document.getElementById("difficulty-btn-wotd");
            button.innerText = "Next word";
        }
    } else {
        // Segunda parte del ciclo
        var button = document.getElementById("difficulty-btn-wotd");
        button.innerText = hours + "h " + minutes + "m " + seconds + "s";
    }

    /*if (hours == 0 && minutes == 0 && seconds == 0) {
        location.reload();
    }*/

}

function updateTimer() {
    // Actualizar el tiempo restante cada segundo
    setInterval(showTimeRemaining, 1000);
}

// Llamar a la función para iniciar la lógica del botón
document.addEventListener("DOMContentLoaded", function () {
    handleWordOfTheDayButton();
});