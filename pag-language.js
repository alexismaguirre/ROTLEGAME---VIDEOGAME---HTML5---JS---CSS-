
// Obtener el elemento del campo de selección
function seletedLanguage(){
    var selectElement = document.getElementById("language-select");

    // Obtener el valor seleccionado
    return selectedValue = selectElement.value;
}

var language = seletedLanguage();
var menssagelose; 

console.log(language);

function changes(language){
    if (language === "english") {
        return menssagelose = "I'm sorry ";
      } else if (language === "spanish") {
        return menssagelose = "Lo siento ";
      } else if (language === "chinese") {
        return menssagelose = "对不起 ";
      }
}

function changesAttempts(language){

    if (language === "english") {
        return menssagelose = "Incorrect word. Attempts Remaining: ";
      } else if (language === "spanish") {
        return menssagelose = "Palabra incorrecta. Intentos restantes:  ";
      } else if (language === "chinese") {
        return menssagelose = "不正确的词。 其余的尝试：";
      }
}



function changesHelp(language){
  console.log(language);
  return language

}
