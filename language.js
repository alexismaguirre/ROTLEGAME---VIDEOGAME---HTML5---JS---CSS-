var selectedLanguage;
function getSelectedLanguage() {
  var select = document.getElementById("language-select");
  selectedLanguage = select.options[select.selectedIndex].value;
  return selectedLanguage;
}


function redirectToLanguage() {
  var selectedLanguage = getSelectedLanguage();

  if (selectedLanguage === "english") {
    window.location.href = "index-en.html";
  } else if (selectedLanguage === "spanish") {
    window.location.href = "index-es.html";
  } else if (selectedLanguage === "chinese") {
    window.location.href = "index-ch.html";
  }
}

