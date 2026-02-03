var horaInicio;

select();


var input = document.getElementById('guess-input');
input.select();

function obtenerHoraInicio() {
  setTimeout(function () {
    horaInicio = new Date();
    console.log('Hora de inicio obtenida: ' + horaInicio);
    // Aquí puedes realizar cualquier acción adicional que desees ejecutar después de esperar un segundo
  }, 1000); // Espera 1000 milisegundos (1 segundo)
}

function playAlarm() {
  var audio = new Audio('soundtruck/sound_alarm.m4a'); // Reemplaza 'ruta_del_sonido.mp3' con la ruta y nombre de archivo correctos del sonido
  audio.play();
}

function playVictorySong() {
  var audio = new Audio('soundtruck/sound_victory.mp3'); // Reemplaza 'ruta_del_sonido.mp3' con la ruta y nombre de archivo correctos del sonido

  setTimeout(function () {
    audio.play();
  }, 500); // Retraso de medio segundo (500 milisegundos)

  var confettiTimeout = 2300; // 1.8 segundos

  setTimeout(function () {
    var jsConfetti = new JSConfetti();
    jsConfetti.addConfetti();
  }, confettiTimeout);
}



function playDefeatSong() {
  var audio = new Audio('soundtruck/sound_defeat.mp3'); // Reemplaza 'ruta_del_sonido.mp3' con la ruta y nombre de archivo correctos del sonido
  audio.play();
}



// Definir la duración del cronómetro en segundos
var duracion;

var chronometer = document.getElementById('chronometer');


// Variable para almacenar el ID del intervalo
var intervalId;

// Contador de intentos
var attempts = 3;

// Función para actualizar el cronómetro
function actualizarChronometer() {
  // Verificar si el cronómetro ha llegado a cero
  if (duracion < 0) {
    clearInterval(intervalId); // Detener el cronómetro
    // Realizar alguna acción adicional cuando el cronómetro llegue a cero
  } else if (duracion >= -1) {
    var minutos = Math.floor(duracion / 60);
    var segundos = duracion % 60;

    // Agregar un cero inicial si los minutos/segundos son menores a 10
    minutos = minutos < 10 ? '0' + minutos : minutos;
    segundos = segundos < 10 ? '0' + segundos : segundos;

    // Mostrar el cronómetro
    chronometer.textContent = minutos + ':' + segundos;

    // Restar un segundo
    duracion--;
  }
  var esMenorATreinta = duracion < 30;
  if (esMenorATreinta) {
    chronometer.style.color = 'red';
  } else {
    chronometer.style.color = ''; // Restablecer el color por defecto
  }

  if (duracion == 29) {
    playAlarm();
  }
}

var flagTime;
function activateChronometer() {
  // Mostrar el elemento del cronómetro
  chronometer.textContent = '03:00';
  //chronometer.style.color = 'black';
  chronometer.style.display = "block";
  duracion = (3 * 60) - 1; // 3 minutos
  flagTime = false;
}



function comprobarCondicion() {
  if (duracion < 0 && attempts > 0 && flagTime == false) {
    console.log('Se cumple la condición');
    attempts = 0;
    checkGuess();
  } else {
    //console.log('no se cumple la condicion');
  }
}

// Verificar la condición cada segundo
setInterval(comprobarCondicion, 1000);

// Actualizar el cronómetro cada segundo
setInterval(actualizarChronometer, 1000);

obtenerHoraInicio();
parameters();

function getRandomRotation() {
  return Math.floor(Math.random() * 12) + 1;
}

function encryptWord(word, rotation) {
  var encryptedWord = "";
  var shift = rotation % 26;

  for (var i = 0; i < word.length; i++) {
    var charCode = word.charCodeAt(i);
    var isUppercase = false;

    if (charCode >= 65 && charCode <= 90) {
      isUppercase = true;
    } else if (charCode >= 97 && charCode <= 122) {
      isUppercase = false;
    } else {
      encryptedWord += word[i];
      continue;
    }

    var alphabetRange = isUppercase ? 26 : 26;
    var shiftAmount = alphabetRange - shift;
    charCode = ((charCode - (isUppercase ? 65 : 97) + shiftAmount + alphabetRange) % alphabetRange) + (isUppercase ? 65 : 97);
    encryptedWord += String.fromCharCode(charCode);
  }

  return encryptedWord;
}

var levelNumber = 1; // Número de nivel deseado
var levelElement = document.getElementById("lvl");

if (selectedValue != "wotd") {
  levelElement.textContent = levelNumber;
}
var rotation;
var word;
var encryptedWord;



var medal = 0;
// Muestra la rotacion cuando se presiona la moneda
function showRotationHint() {
  var rotationHintElement = document.getElementById("rotation-hint");
  rotationHintElement.textContent = rotation;
  medal = 1;
}

// Restaura la moneda cuando se reinicia el nivel
function outRotationHint() {
  var rotationHintElement = document.getElementById("rotation-hint");
  rotationHintElement.textContent = "?";
  medal = 0;
}



// Función para limpiar el campo de entrada de palabras
function clearInput() {
  document.getElementById("guess-input").value = "";
}

// Función para limpiar el campo de entrada de palabras
function clearLvl() {
  document.getElementById("lvl").value = "";
}


function wordError(levelNumber) {
  let maxAttempts = 3;
  let currentAttempt = 1;
  while (currentAttempt <= maxAttempts) {

    try {

      word = getRandomWord(language, selectedValue, flagLvl);
      console.log(flagLvl);
      break; // Salir del bucle si no se genera un error
    } catch (error) {
      console.error('Se produjo un error:', error);
      currentAttempt++;
    }
  }

  if (word === null) {
    console.error('No se pudo obtener una palabra después de varios intentos.');
  }
}

function parameters() {
  var Bottom = document.getElementById("help");
  Bottom.style.display = "none";

  rotation = getRandomRotation();
  wordError();
  encryptedWord = encryptWord(word, rotation);
  document.getElementById("code").textContent = encryptedWord.toUpperCase();
  console.log("La palabra es: " + word);
  console.log("Rotación: " + rotation);
  console.log("Palabra encriptada: " + encryptedWord.toUpperCase());
  flagTime = false;
  console.log(flagTime);
  attempts = 3;
  console.log(attempts);
  console.log(medal);

  // Crea un objeto MediaQueryList para verificar la condición
  var mediaQueryList = window.matchMedia('(max-width: 1000px)');
  // Agrega el event listener al objeto MediaQueryList
  mediaQueryList.addListener(handleMaxWidthChange);

  // Llama a la función una vez para verificar el estado inicial
  handleMaxWidthChange(mediaQueryList);

}

function clearResult() {
  document.getElementById("result").textContent = "";
}

// Función para mostrar el contenedor de logro
var flag = false;
function showAchievementContainer(numero, currentLevel) {
  var keyboardContainer = document.querySelector(".keyboard-container");
  keyboardContainer.style.display = "none";

  var achievementContainer = document.getElementById("achievement-container");
  achievementContainer.style.display = "block";

  var titleMedal = document.getElementById("medal");
  titleMedal.textContent = numero.toString() + ".";

  if (selectedValue != 'wotd') {
    document.getElementById("difficulty").textContent = selectedLanguage;
    document.getElementById("lvl-logro").textContent = currentLevel;
    var menssage = document.getElementById("word");
    menssage.textContent = word + ".";

  } else {
    document.getElementById("difficulty").textContent = "";
    document.getElementById("lvl-logro").textContent = "";
    document.getElementById("level-title-logro").textContent = "";
    document.getElementById("result-word").style.display = "none";
    document.getElementById("result-wotd").style.display = "block";
    document.getElementById("submit-btn-lvl").style.display = "none";
    document.getElementById("submit-btn-reload").style.display = "block";
    document.getElementById("result-day").style.display = "block";
    document.getElementById("result-day-medal").style.display = "block";


    // Obtener la fecha actual
    var today = new Date();
    var currentDay = today.getDate();
    //var currentDateString = currentDay.toDateString(); 
    // Seed para el generador de números aleatorios basado en la fecha actual
    var seed = currentDay * 2021; // Puedes ajustar el valor multiplicador si deseas diferentes palabras para diferentes años
    localStorage.setItem("wordOfTheDaySeed", seed + 1);


    var savedSeed = localStorage.getItem("wordOfTheDaySeed");
    var menssage = document.getElementById("word-wotd");
    menssage.textContent = savedSeed + ".";

    var previousPoint = parseInt(localStorage.getItem("daypoint")) || 0; // Obtiene el valor anterior o establece 0 si no existe
    var newPoint = previousPoint + 1;

    localStorage.setItem("daypoint", newPoint);

    var message_day = document.getElementById("point");
    message_day.innerHTML += newPoint;

    console.log(newPoint);

    var previousPoint_medal = parseInt(localStorage.getItem("daypoint-medal")) || 0; // Obtiene el valor anterior o establece 0 si no existe
    var newPoint_medal = parseInt(titleMedal.textContent);
    var totalPoint_medal = previousPoint_medal + newPoint_medal;

    localStorage.setItem("daypoint-medal", totalPoint_medal);

    var message_medal = document.getElementById("point-medal");
    message_medal.innerHTML += totalPoint_medal;

    console.log(totalPoint_medal);

  }

  if (numero <= 0) {
    document.getElementById("title").textContent = changes(language) + "\u{1F622}";
    document.getElementById("submit-btn-lvl").style.display = "none";
    document.getElementById("submit-btn-sherescreen").style.display = "none";
    document.getElementById("submit-btn-downloadscreen").style.display = "none";
    document.getElementById("submit-btn-reload").style.display = "block";
    playDefeatSong();
  } else {
    playVictorySong();
  }

  if (numero <= 0 && selectedValue == 'wotd') {
    localStorage.removeItem("daypoint");
    localStorage.removeItem("daypoint-medal");
    var message_day = document.getElementById("point");
    message_day.innerHTML = 0;
    var message_medal = document.getElementById("point-medal");
    message_medal.innerHTML = 0;
  }

  flagTime = true;
  flag = true;
}



function showEggContainer(egg) {
  // Ocultar el contenedor de nivel
  var levelContainer = document.getElementById("level-container");
  levelContainer.style.display = "none";

  var achievementContainer = document.getElementById("egg-container");
  achievementContainer.style.display = "block";

  // Obtén una referencia al contenedor de la imagen
  const imageContainer = document.getElementById('image-container');
  imageContainer.innerHTML = "";


  // Crea un elemento de imagen
  const image = document.createElement('img');
  document.getElementById("submit-btn-back-egg-roleplay").style.display = "none";
  document.getElementById("submit-btn-back-egg").style.display = "block";

  var keyboardContainer = document.querySelector(".keyboard-container");
  keyboardContainer.style.display = "none";

  if (egg == "brendan") {
    // Asigna la ruta de la imagen al atributo 'src'
    image.src = 'egg/brendan.png'; // Reemplaza 'foto.jpg' con la cara de Brendan Fraser
  }
  if (egg == "vader") {
    // Asigna la ruta de la imagen al atributo 'src'
    image.src = 'egg/vader.png'; // Reemplaza 'foto.jpg' con la cara de Brendan Fraser
  }
  if (egg == "konami") {
    // Asigna la ruta de la imagen al atributo 'src'
    image.src = 'egg/konami.png'; // Reemplaza 'foto.jpg' con la cara de Brendan Fraser
  }
  if (egg == "iamnotcj") {
    // Asigna la ruta de la imagen al atributo 'src'
    image.src = 'egg/iamnotcj.png'; // Reemplaza 'foto.jpg' con la cara de Brendan Fraser
  }

  var eggs = ["cap2a", "cap2b", "cap3a", "cap3b", "cap4a", "cap4b", "cap5a", "cap5b", "chap2a", "chap2b", "chap3a", "chap3b", "chap4a", "chap4b", "chap5a", "chap5b"];
  if (egg == "historia" || egg == "history") {
    document.getElementById("submit-btn-back-egg").style.display = "none";
    document.getElementById("submit-btn-back-egg-roleplay").style.display = "block";
    playRol(egg);
  } else if (eggs.includes(egg)) {
    playRol(egg);
  }

  // Añade la imagen al contenedor
  imageContainer.appendChild(image);


}

function back() {
  clearInput();

  const imageContainer = document.getElementById('image-container');
  imageContainer.innerHTML = "";

  const historyContainer = document.getElementById('history');
  historyContainer.innerHTML = '';

  var levelContainer = document.getElementById("level-container");
  levelContainer.style.display = "block";

  var achievementContainer = document.getElementById("egg-container");
  achievementContainer.style.display = "none";

  // Crea un objeto MediaQueryList para verificar la condición
  var mediaQueryList = window.matchMedia('(max-width: 1000px)');
  // Agrega el event listener al objeto MediaQueryList
  mediaQueryList.addListener(handleMaxWidthChange);

  // Llama a la función una vez para verificar el estado inicial
  handleMaxWidthChange(mediaQueryList);
}


function reload() {
  location.reload();
}

// Función para animar las estrellas para llenarse una a una después de un retraso de 1.5 segundos
function animateMedal(numero) {
  var medals = document.querySelectorAll("#medal-container .medal");
  calcularTiempoTranscurrido()
  if (numero >= 0) {
    // Eliminar medallas
    medals.forEach(function (medal) {
      medal.classList.remove("filled");
    });
  }

  medals.forEach(function (medal, index) {
    setTimeout(function () {
      if (index < numero) {
        medal.classList.add("filled");
      } else {
        medal.classList.remove("filled");
      }
    }, 500 * (index + 1));
  });
}



// Función para comprobar si la palabra ingresada es correcta
function checkGuess() {
  var guess = document.getElementById("guess-input").value;


  //console.log(duracion);

  if (guess !== "" || (selectedValue === 'time trial')) {
    egg = ['brendan', 'vader', 'konami', 'iamnotcj', 'historia', 'cap2a', 'cap2b', 'cap3a', 'cap3b', 'cap4a', 'cap4b', 'cap5a', 'cap5b', 'history', 'chap2a', 'chap2b', 'chap3a', 'chap3b', 'chap4a', 'chap4b', 'chap5a', 'chap5b']

    if (egg.includes(guess.toLowerCase())) {
      // egg
      setTimeout(showEggContainer(guess.toLowerCase()));

    } else if (guess.toLowerCase() !== word.toLowerCase() && attempts > 1) {
      // La palabra es incorrecta
      attempts--;
      document.getElementById("result").textContent = changesAttempts(language) + attempts;
    } else {


      if (attempts === 0) {
        attempts--;
        medal = attempts - medal
      }

      if (attempts === 1) {
        attempts--;
        medal = attempts - medal
      }

      if (attempts === 2) {
        medal = attempts - medal
      }

      if (attempts === 3) {
        medal = attempts - medal
      }

      if (attempts == 0 && guess.toLowerCase() == word.toLowerCase()) {
        medal = 1;
      }

      if (medal < 0) {
        medal = 0;
      }

      setTimeout(showAchievementContainer(medal, levelNumber), 0);
      setTimeout(animateMedal(medal), 1500);

      // Después de mostrar el mensaje de éxito, agregar lo siguiente:

      // Ocultar el contenedor de nivel
      var levelContainer = document.getElementById("level-container");
      levelContainer.style.display = "none";


    }
  } else {
    console.log("El campo de entrada está vacío");
  }

}




function downloadscreenshot() {
  // Obtener el contenedor
  var container = document.getElementById('game-container');

  // Guardar el fondo original
  var originalBackgroundColor = container.style.backgroundColor;

  // Establecer el fondo blanco
  container.style.backgroundColor = '#ffffff';

  // Obtener los elementos dentro del contenedor
  var elements = container.getElementsByTagName('*');

  // Guardar los estilos originales
  var originalStyles = [];
  for (var i = 0; i < elements.length; i++) {
    var element = elements[i];
    originalStyles.push({
      backgroundColor: element.style.backgroundColor,
      color: element.style.color
    });

    // Establecer el fondo blanco y el color del texto negro
    element.style.backgroundColor = '#ffffff';
    element.style.color = '#000000';
  }

  // Obtener los botones que deseas excluir
  var excludedButtons = [
    document.getElementById('language-select'),
    document.getElementById('submit-btn-lvl'),
    document.getElementById('submit-btn-reload'),
    document.getElementById('submit-btn-sherescreen'),
    document.getElementById('submit-btn-downloadscreen')
  ];

  // Configurar opciones para html2canvas, excluyendo los botones
  var options = {
    ignoreElements: function (element) {
      return excludedButtons.includes(element);
    }
  };

  // Capturar el contenido del contenedor como una imagen utilizando html2canvas con las opciones personalizadas
  html2canvas(container, options).then(function (canvas) {
    // Restaurar los estilos originales
    container.style.backgroundColor = originalBackgroundColor;
    for (var i = 0; i < elements.length; i++) {
      var element = elements[i];
      var originalStyle = originalStyles[i];
      element.style.backgroundColor = originalStyle.backgroundColor;
      element.style.color = originalStyle.color;
    }

    // Convertir el lienzo a una imagen codificada en base64
    var imageData = canvas.toDataURL();

    // Crear un elemento de enlace para descargar la captura de pantalla
    var link = document.createElement('a');
    link.href = imageData;
    link.download = 'RotGames.png'; // Nombre del archivo a descargar
    link.target = '_blank';

    // Agregar el enlace a la página y hacer clic en él para iniciar la descarga
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

function shareScreenshot() {
  // Obtén una referencia al contenedor HTML que deseas capturar
  const contenedor = document.getElementById('game-container');

  // Captura una imagen del contenedor utilizando html2canvas
  html2canvas(contenedor).then(function (canvas) {

    // Obtiene la imagen en formato base64
    const imagenBase64 = canvas.toDataURL('image/png');

    // Generar el contenido del tweet
    var difficulty;
    var level;
    var word;
    var time;
    var medalCount;
    var medallas;
    var tweetContent;
    var medal;


    if (selectedValue != 'wotd') {
      difficulty = document.getElementById('difficulty').textContent.trim();
      level = document.getElementById('level-title-logro').textContent.trim();
      tile = document.getElementById('title').textContent.trim();
      word = document.getElementById('result-word').textContent.trim();
      time = document.getElementById('result-time').textContent.trim();
      medalCount = document.getElementById('title_medal').textContent.trim();

      var medal = document.getElementById('medal').textContent.trim();


      medallas = '🏅'.repeat(parseInt(medal));


      tweetContent = `${difficulty} ${level} ${tile} ${word}
${time}
${medallas}
${medalCount}`;
    } else {
      tile = document.getElementById('title').textContent.trim();
      word = document.getElementById('result-wotd').textContent.trim();
      time = document.getElementById('result-time').textContent.trim();
      medalCount = document.getElementById('result-day').textContent.trim();
      medaltitle = document.getElementById('title_medal').textContent.trim();
      medalday = document.getElementById('result-day-medal').textContent.trim();


      var medal = document.getElementById('medal').textContent.trim();


      medallas = '🏅'.repeat(parseInt(medal));

      // Generar el contenido del tweet
      tweetContent = `${tile} ${word}
${time}
${medallas}
${medalCount}
${medaltitle}
${medalday}`;
    }





    // Comparte la imagen y el contenido del tweet en Twitter
    const tweetText = encodeURIComponent(tweetContent);
    const tweetUrl = encodeURIComponent(window.location.href);
    const tweetHashtags = encodeURIComponent('RotGames,twitter');
    const shareUrl = `https://twitter.com/intent/tweet?text=${tweetText}&url=${tweetUrl}&hashtags=${tweetHashtags}`;

    window.open(shareUrl, '_blank');
  });
}

function nextLevel() {
  if (flag == true) {
    // Reiniciar el contador de intentos
    flagLvl = "otra";

    // Actualizar el nivel
    var levelTitle = document.getElementById("lvl");
    levelNumber++;
    levelTitle.textContent = levelNumber;

    // Generar una nueva palabra y rotación para el siguiente nivel
    outRotationHint();

    // Limpiar el campo de entrada de palabras
    clearInput();
    clearResult();
    var levelContainer = document.getElementById("achievement-container");
    levelContainer.style.display = "none";

    var levelContainer = document.getElementById("level-container");
    levelContainer.style.display = "block";
    parameters();

    var input = document.getElementById('guess-input');
    input.select();

  }
}

function calcularTiempoTranscurrido() {
  // Obtener la hora actual
  var horaActual = new Date();

  // Calcular la diferencia en milisegundos
  var tiempoTranscurrido = horaActual.getTime() - horaInicio.getTime();

  // Convertir el tiempo a horas, minutos y segundos
  var horas = Math.floor(tiempoTranscurrido / 3600000);
  var minutos = Math.floor((tiempoTranscurrido % 3600000) / 60000);
  var segundos = Math.floor((tiempoTranscurrido % 60000) / 1000);

  // Mostrar el resultado en el elemento HTML correspondiente
  var resultadoElemento = document.getElementById('time');
  resultadoElemento.textContent = horas + 'h ' + minutos + 'm ' + segundos + 's.';
}

function backHistory() {
  clearLvl();
  clearInput();
  clearResult();
  //loadGame();

  var historyContainer = document.getElementById('history');
  historyContainer.innerHTML = '';

  var achievementContainer = document.getElementById("egg-container");
  achievementContainer.style.display = "none";

  var levelContainer = document.getElementById("level-container");
  levelContainer.style.display = "block";
  parameters();
}


var mediaQueryList = window.matchMedia('(max-width: 1000px)');


function handleMaxWidthChange(event) {
  var keyboardContainer = document.querySelector(".keyboard-container");
  var levelContainer = document.getElementById('level-container');
  var levelContainerStyle = getComputedStyle(levelContainer);
  var displayValue = levelContainerStyle.getPropertyValue('display');

  if (displayValue === 'block') {
    if (event.matches) {
      console.log('Ancho minimo de 1000px alcanzado');
      keyboardContainer.style.display = "none";
      console.log(displayValue);
    } else {
      keyboardContainer.style.display = "block";
      console.log(displayValue);
    }
  } else {
    keyboardContainer.style.display = "none";
    console.log(displayValue);
  }
}

mediaQueryList.addListener(handleMaxWidthChange);

handleMaxWidthChange(mediaQueryList);

// Manejar el evento click del botón de enviar
//document.getElementById("submit-btn").addEventListener("click", checkGuess);

document.getElementById("submit-btn-sherescreen").addEventListener("click", shareScreenshot);;

document.getElementById("submit-btn-downloadscreen").addEventListener("click", downloadscreenshot);;

document.getElementById("submit-btn-reload").addEventListener("click", reload);

document.getElementById("submit-btn-lvl").addEventListener("click", nextLevel);

document.getElementById("submit-btn-back-egg").addEventListener("click", back);

document.getElementById("submit-btn-back-egg-roleplay").addEventListener("click", backHistory);


//}