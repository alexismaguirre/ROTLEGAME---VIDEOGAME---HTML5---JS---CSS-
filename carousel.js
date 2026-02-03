var sections_es = [
    {
      image: "img/image1_es.jpg",
      title: "Objetivo del juego",
      content: "",
    },
    {
      image: "img/image2_es.jpg",
      title: "Moneda de rotación",
      content: "",
    },
    {
      image: "img/image3_es.jpg",
      title: "Rotación",
      content: "",
    },
    {
      image: "img/image4_es.jpg",
      title: "Conteo",
      content: "",
    },
    {
      image: "img/image5_es.jpg",
      title: "Ejemplo",
      content: "",
    }
  ];
  
  var sections_en = [
    {
      image: "img/image1_en.jpg",
      title: "Objective of the game",
      content: "",
    },
    {
      image: "img/image2_en.jpg",
      title: "Rotation coin",
      content: "",
    },
    {
      image: "img/image3_en.jpg",
      title: "Rotation",
      content: "",
    },
    {
      image: "img/image4_en.jpg",
      title: "Count",
      content: "",
    },
    {
      image: "img/image5_en.jpg",
      title: "Example",
      content: "",
    }
  ];
  

  function createCarousel() {
    var selectedValue = getUserLanguage(); // Llamada a la función para obtener el idioma del sistema
    console.log(selectedValue);
    var guide_es = "Guia basica";
    var guide_en = "Basic guide";
    var sections = selectedValue === "english" ? sections_en : sections_es;
    var guide = selectedValue === "english" ? guide_en : guide_es
    document.getElementById("difficulty-container").style.display = "none";
    var carouselSlide = $("#myCarousel");
    carouselSlide.css("display", "block"); // Mostrar el carrusel
  
    var Bottom = document.getElementById("help");
    Bottom.style.display = "none";
  
    var BottomReload = document.getElementById("help-reload");
    BottomReload.style.display = "block";
  
    sections.forEach(function (section) {
      var slide = $("<div>");
      slide.addClass("item");
      
      var image = $("<img>");
      image.attr("src", section.image);
      
      var caption = $("<div>");
      caption.addClass("carousel-caption");
      
      caption.append("<p class='dark-mode'>" + guide + "</p><br>");
      caption.append("<h3 class='dark-mode'>" + section.title + "</h3>");
      caption.append("<p class='dark-mode'>" + section.content + "</p>");
      
      slide.append(caption);
      slide.append(image);
      
      carouselSlide.append(slide);
    });
  
    carouselSlide.slick({
      dots: true,
      arrows: true,
      autoplay: false,
      //autoplaySpeed: 2000,
    });
  }
  
  function getUserLanguage() {
    // Obtener el idioma del navegador
    var selectElement = document.getElementById("language-select");

    // Obtener el valor seleccionado
    return selectedValue = selectElement.value;
  }
  function reloaded() {
    location.reload();
  }


  document.getElementById("help").addEventListener("click", createCarousel);