function select() {
    var input = document.getElementById('guess-input');
    input.select();

    input.addEventListener('input', function (event) {
        var texto = event.target.value;
        var textoMayusculas = texto.toUpperCase();
        event.target.value = textoMayusculas;
    });

    input.addEventListener('keyup', function (event) {
        if (event.keyCode === 13) {
            checkGuess();
        }
    });
}


function createKeyboard() {
    var gameContainer = document.getElementById("game-container");
    var keyboardContainer = document.createElement("div");
    keyboardContainer.className = "keyboard-container";
    keyboardContainer.style.display = "none";

    var keyboardRow1 = createKeyboardRow(["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"]);
    var keyboardRow2 = createKeyboardRow(["A", "S", "D", "F", "G", "H", "J", "K", "L"]);
    var keyboardRow3 = createKeyboardRow(["Enter", "Z", "X", "C", "V", "B", "N", "M", "&#9003;"]);

    keyboardContainer.appendChild(keyboardRow1);
    keyboardContainer.appendChild(keyboardRow2);
    keyboardContainer.appendChild(keyboardRow3);

    /*var selectedLettersInput = document.createElement("input");
    selectedLettersInput.type = "text";
    selectedLettersInput.id = "selectedLetters";
    document.body.appendChild(selectedLettersInput);*/

    document.body.appendChild(document.createElement("center")).appendChild(keyboardContainer);


    function createKeyboardRow(letters, submitBtnId) {
        var row = document.createElement("div");
        row.className = "keyboard-row";

        for (var i = 0; i < letters.length; i++) {
            var button = document.createElement("button");
            button.id = "keyboard-button";
            button.innerHTML = letters[i];
            button.addEventListener("click", selectLetter);

            if (submitBtnId && i === 0) {
                button.id = submitBtnId;
                button.setAttribute("data-value", "");
            } else {
                button.setAttribute("data-value", letters[i]);
            }

            row.appendChild(button);
        }

        return row;
    }

    function selectLetter() {
        select();
        var selectedLetters = document.getElementById("guess-input");
        var value = this.getAttribute("data-value");

        if (value === "Enter") {
            checkGuess();
        } else if (value === "&#9003;") {
            // Eliminar el último carácter del valor actual
            selectedLetters.value = selectedLetters.value.slice(0, -1);
        } else if (value !== "") {
            selectedLetters.value += value;
        }
    }

    gameContainer.appendChild(keyboardContainer);


}


createKeyboard();