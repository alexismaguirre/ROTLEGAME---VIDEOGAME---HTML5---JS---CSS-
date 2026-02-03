function playRol(egg) {
    var capitulo1 = [
        'Capítulo 1:<br><br>' +
        'Bienvenido viajero. Mi nombre es Alexis. Seguramente, no esperabas encontrarme, o tal vez sí, aunque eso lo volvería menos divertido. En fin, ¿estás listo para vivir una aventura?' +
        '<br><br>' +
        'Vuelve y escribe uno de estos códigos en la barra de respuestas:<br><br>' +
        'Código: cap2a.<br>' +
        'A - Sí.<br>' +
        'Código: cap2b.<br>' +
        'B - No.'
    ];



    var capitulo2 = [
        'Capítulo 2:<br><br>' +
        'Tu, el viajero, te preparas para la emocionante aventura que te espera. Empacas tu mochila con provisiones, asegurándote de llevar todo lo necesario para enfrentar los desafíos que te aguardan en el Bosque de las Sombras. Junto a Alexis, comienzas a adentrarte en el espeso bosque, donde la penumbra y los susurros misteriosos llenan el aire.' +
        '<br>' +
        'Después de un rato de caminata, Alexis se detiene en un claro y se vuelve hacia ti.' +
        '<br>' +
        '—Viajero valiente, hemos llegado a un punto crucial en nuestra búsqueda. Hay dos caminos que podemos tomar. Uno lleva a través de un antiguo templo abandonado, mientras que el otro atraviesa un oscuro pantano lleno de criaturas peligrosas. ¿Cuál eliges?' +
        '<br><br>' +
        'Vuelve y escribe uno de estos códigos en la barra de respuestas:<br><br>' +
        'Código: cap3a.<br>' +
        'A - Quiero explorar el antiguo templo abandonado.<br>' +
        'Código: cap3b.<br>' +
        'B - Prefiero atravesar el oscuro pantano lleno de criaturas peligrosas.'
    ];



    var capitulo3 = [
        'Capítulo 3:<br><br>' +
        'Impulsado por tu curiosidad y fascinación por los templos antiguos, decidides adentrarte en el misterioso templo abandonado. Alexis te sigue mientras atraviesas la imponente puerta de piedra y te adentras en las profundidades del edificio.' +
        '<br>' +
        'Dentro del templo reina un silencio sepulcral, solo interrumpido por el eco de los pasos. El aire esta cargado de un aura antigua y mística que te envuelve, aumentando tu sentido de intriga. Cada paso que das revela secretos ocultos y tesoros olvidados.' +
        '<br>' +
        'Mientras avanzan por los corredores oscuros, Alexis señala una bifurcación en el camino.' +
        '<br>' +
        '—Viajero valiente, hemos llegado a un cruce. Un camino conduce a una cripta profunda y sombría, mientras que el otro parece llevar a una sala de tesoros. ¿Cuál deseas explorar?' +
        '<br><br>' +
        'Vuelve y escribe uno de estos códigos la en barra de respuestas:<br><br>' +
        'Código: cap4a.<br>' +
        'A - Quiero adentrarme en la cripta profunda y sombría.<br>' +
        'Código: cap4b.<br>' +
        'B - Prefiero explorar la sala de tesoros.'
    ];



    var capitulo4 = [
        'Capítulo 4:<br><br>' +
        'Con la promesa de riquezas y brillantes en tu mente, decides dirigirte hacia la sala de tesoros. Avanzan por el corredor correspondiente y llegan a una amplia y majestuosa sala.' +
        '<br>' +
        'Ante tus ojos se despliega una vista deslumbrante: montones de monedas de oro, joyas centelleantes y artefactos antiguos estan dispuestos en pedestales y cofres adornados. Un tesoro que parece haber aguardado allí durante siglos.' +
        '<br>' +
        'Te acercas cautelosamente a un cofre dorado con inscripciones enigmáticas. Al abrirlo, una luz brillante y cegadora llena la sala, revelando un objeto único y poderoso. Es una reliquia antigua con un poder desconocido.' +
        '<br>' +
        'Alexis se acerca emocionado por el descubrimiento.' +
        '<br>' +
        '—Viajero valiente, has encontrado una reliquia misteriosa. Pero ten cuidado, que no te ciegue la codicia, puede estar maldita.' +
        '<br>' +
        'Miras la reliquia con asombro y luego a Alexis, consciente del desafío que te espera.' +
        '<br><br>' +
        'Vuelve y escribe uno de estos códigos en la barra de respuestas:<br><br>' +
        'Código: cap5a.<br>' +
        'A - Tomar la reliquia.<br>' +
        'Código: cap5b.<br>' +
        'B - Cerrar el cofre y salir del templo.'
    ];


    var egg_array = ['brendan', ' vader', ' konami', ' iamnotcj', ' historia', ' cap2a', ' cap2b', ' cap3a', ' cap3b', ' cap4a', ' cap4b', ' cap5a', ' cap5b']
    var capitulo5 = [
        'Capítulo 5:<br><br>' +
        'Una vez fuera del templo, se encuentran de pie en medio del bosque, bañados por la luz del sol filtrándose entre las copas de los árboles. Sin embargo, algo inesperado sucedece. Alexis, con una mirada complice se acerca a ti y traspasa la cuarta pared, rompiendo la barrera entre la ficción y la realidad.' +
        '<br>' +
        '—¡Felicidades, valiente viajero! Has probado tener un espíritu carente de toda codicia y has demostrado dedicación en esta aventura. Como recompensa por tu perseverancia, te concedo una información especial. Esta es la lista de todos los easter eggs de mi juego.' +
        '<br><br>' + egg_array +
        '<br><br>' +
        '¡Utilízala sabiamente!' +
        '<br>' +
        'Fin.'
    ];

    var historyContainer = document.getElementById('history');

    if (egg == 'historia') {
        historyContainer.innerHTML = capitulo1;
        console.log(capitulo1);
    }
    if (egg == 'cap2a') {
        historyContainer.innerHTML = capitulo2;
    }
    if (egg == 'cap2b') {
        historyContainer.innerHTML = 'Lamento decirte que tu negativa a embarcarte en esta aventura tendrá consecuencias trágicas. Al rechazar mi invitación, te pierdes la oportunidad de desvelar los misterios y peligros que aguardaban en este viaje.<br><br> Sin embargo, el destino no será amable contigo. Mientras regresas a tu vida cotidiana, una serie de eventos desafortunados se desencadenan. Te encuentras envuelto en un accidente terrible que resulta en lesiones graves e irreparables. Tu vida toma un giro oscuro y doloroso, lleno de sufrimiento y remordimientos por haber dejado pasar la oportunidad de la aventura.<br><br> Esta tragedia sirve como una advertencia de las consecuencias de las decisiones apresuradas y de rechazar las oportunidades que se nos presentan. La historia continúa sin ti, y el camino que no elegiste se pierde en la niebla de lo que pudo haber sido.<br><br>Fin.';
    }
    if (egg == 'cap3a') {
        historyContainer.innerHTML = capitulo3;
    }
    if (egg == 'cap3b') {
        historyContainer.innerHTML = 'Esta elección resulta ser fatal. A medida que se adentran en el pantano, son emboscados por las criaturas sedientas de sangre que acechaban en la oscuridad. Ante la imprudente decisión que has tomado, Alexis te deja a tu suerte, desapareciendo entre la oscuridad. No puedes hacer frente a la ferocidad y el abrumador número de bestias.<br><br> En medio de la desesperación y el caos, eres superado y gravemente herido. Las criaturas te arrancan la vida cruelmente, dejando tu cuerpo inerte en el fétido pantano.<br><br>Fin.';
    }
    if (egg == 'cap4a') {
        historyContainer.innerHTML = 'A medida que exploras las cámaras subterráneas, despiertas una antigua maldición que había estado dormida durante siglos. Las sombras cobran vida, las paredes crujen y los espíritus vengativos se manifiestan en busca de venganza. Te encuentra atrapado en un torbellino de horror y desesperación.<br><br> Sin salida y sin poder enfrentar las fuerzas sobrenaturales que te acechan, te ves envuelto en una lucha desigual. Finalmente, sucumbes ante la maldición y eres consumido por las tinieblas de la cripta, convirtiéndote en una víctima más de los secretos insondables del templo antiguo. Mientras, Alexis te observa con una mirada de complicidad desde el umbral.<br><br>Fin.';
    }
    if (egg == 'cap4b') {
        historyContainer.innerHTML = capitulo4;
    }
    if (egg == 'cap5a') {
        historyContainer.innerHTML = 'A pesar de las advertencias, te dejas llevar por la ambición y la seducción del poder. Al tomar la reliquia, una oscuridad ominosa se apodera de la sala. La energía maligna de la reliquia se desencadena, envolviendote en una vorágine de caos y destrucción. La reliquia, en su sed de poder y venganza, consume tu vida lentamente, llenándote de tormento.<br><br> Te conviertes en un prisionero eterno de la maldición de la reliquia, condenado a un limbo sin esperanza. Tu deseo de riqueza y poder se convierte en tu perdición definitiva, una lección trágica sobre la búsqueda desmedida de tesoros y la ambición desenfrenada. <br><br> El templo, ahora envuelto en tinieblas, permanece como un recordatorio sombrío de los peligros que acechan en los deseos insaciables y las elecciones imprudentes. <br><br> Recuerda que algunas riquezas y poderes pueden ser tentadores, pero también pueden llevarnos por caminos oscuros y desastrosos.<br><br>Fin.';
    }
    if (egg == 'cap5b') {
        historyContainer.innerHTML = capitulo5;
    }








    var chapter1 = [
        "Chapter 1:<br><br>" +
        "Welcome traveler. My name is Alexis. You probably didn't expect to find me, or maybe you did, but that would make it less fun. Anyway, are you ready to embark on an adventure?" +
        "<br><br>" +
        "Go ahead and enter one of these codes in the response bar:<br><br>" +
        "Code: chap2a.<br>" +
        "A - Yes.<br>" +
        "Code: chap2b.<br>" +
        "B - No."
    ];

    var chapter2 = [
        "Chapter 2:<br><br>" +
        "You, the traveler, prepare yourself for the exciting adventure that awaits you. You pack your backpack with provisions, making sure to bring everything necessary to face the challenges that await in the Forest of Shadows. Alongside Alexis, you begin to venture into the dense forest, where darkness and mysterious whispers fill the air." +
        "<br>" +
        "After a while of walking, Alexis stops in a clearing and turns to you." +
        "<br>" +
        "\"Brave traveler, we have reached a crucial point in our quest. There are two paths we can take. One leads through an ancient abandoned temple, while the other traverses a dark swamp filled with dangerous creatures. Which one do you choose?\"" +
        "<br><br>" +
        "Go ahead and enter one of these codes in the response bar:<br><br>" +
        "Code: chap3a.<br>" +
        "A - I want to explore the ancient abandoned temple.<br>" +
        "Code: chap3b.<br>" +
        "B - I prefer to cross the dark swamp filled with dangerous creatures."
    ];

    var chapter3 = [
        "Chapter 3:<br><br>" +
        "Driven by your curiosity and fascination with ancient temples, you decide to venture into the mysterious abandoned temple. Alexis follows you as you pass through the imposing stone door and delve into the depths of the building." +
        "<br>" +
        "Inside the temple, a sepulchral silence reigns, only interrupted by the echo of footsteps. The air is charged with an ancient and mystical aura that envelops you, increasing your sense of intrigue. Every step you take reveals hidden secrets and forgotten treasures." +
        "<br>" +
        "As you move through the dark corridors, Alexis points to a fork in the road." +
        "<br>" +
        "\"Brave traveler, we have reached a crossroads. One path leads to a deep and shadowy crypt, while the other seems to lead to a treasure room. Which one do you wish to explore?\"" +
        "<br><br>" +
        "Go ahead and enter one of these codes in the response bar:<br><br>" +
        "Code: chap4a.<br>" +
        "A - I want to venture into the deep and shadowy crypt.<br>" +
        "Code: chap4b.<br>" +
        "B - I prefer to explore the treasure room."
    ];

    var chapter4 = [
        "Chapter 4:<br><br>" +
        "With the promise of riches and treasures in your mind, you decide to head towards the treasure room. You advance along the corresponding corridor and arrive at a wide and majestic chamber." +
        "<br>" +
        "Before your eyes unfolds a dazzling sight: piles of gold coins, sparkling jewels, and ancient artifacts are arranged on pedestals and adorned chests. A treasure that seems to have awaited there for centuries." +
        "<br>" +
        "You cautiously approach a golden chest with enigmatic inscriptions. As you open it, a bright and blinding light fills the room, revealing a unique and powerful object. It is an ancient relic with an unknown power." +
        "<br>" +
        "Alexis approaches excitedly upon the discovery." +
        "<br>" +
        "\"Brave traveler, you have found a mysterious relic. But be careful, don't let greed blind you, it may be cursed.\"" +
        "<br>" +
        "You gaze at the relic in awe and then at Alexis, aware of the challenge that awaits you." +
        "<br><br>" +
        "Go ahead and enter one of these codes in the response bar:<br><br>" +
        "Code: chap5a.<br>" +
        "A - Take the relic.<br>" +
        "Code: chap5b.<br>" +
        "B - Close the chest and leave the temple."
    ];

    var egg_array = ['brendan', ' vader', ' konami', ' iamnotcj', ' history', ' chap2a', ' chap2b', ' chap3a', ' chap3b', ' chap4a', ' chap4b', ' chap5a', ' chap5b'];
    var chapter5 = [
        'Chapter 5:<br><br>' +
        'Once outside the temple, you find yourself standing in the middle of the forest, bathed in sunlight filtering through the treetops. However, something unexpected happens. Alexis, with a knowing look, approaches you and breaks the fourth wall, shattering the barrier between fiction and reality.' +
        '<br>' +
        '\"Congratulations, brave traveler! You have proven to have a spirit devoid of greed and have shown dedication in this adventure. As a reward for your perseverance, I will grant you special information. This is the list of all the easter eggs in my game.\"' +
        '<br><br>' + egg_array +
        '<br><br>' +
        'Use it wisely!' +
        '<br>' +
        'The End.'
    ];


    // ... previous code ...

    var historyContainer = document.getElementById('history');

    if (egg == 'history') {
        historyContainer.innerHTML = chapter1;
        console.log(chapter1);
    }
    if (egg == 'chap2a') {
        historyContainer.innerHTML = chapter2;
    }
    if (egg == 'chap2b') {
        historyContainer.innerHTML = "I'm sorry to say that your refusal to embark on this adventure will have tragic consequences.By rejecting my invitation, you miss the opportunity to uncover the mysteries and dangers that awaited on this journey.< br > <br> However, fate will not be kind to you. As you return to your everyday life, a series of unfortunate events unfold. You find yourself involved in a terrible accident that results in severe and irreparable injuries. Your life takes a dark and painful turn, filled with suffering and regrets for having let the adventure slip away.<br><br> This tragedy serves as a warning of the consequences of hasty decisions and rejecting the opportunities presented to us. The story continues without you, and the path you didn't choose is lost in the fog of what could have been.<br><br>Fin.";
    }
    if (egg == 'chap3a') {
        historyContainer.innerHTML = chapter3;
    }
    if (egg == 'chap3b') {
        historyContainer.innerHTML = "This choice proves to be fatal. As you venture into the swamp, you are ambushed by bloodthirsty creatures lurking in the darkness. Due to the reckless decision you have made, Alexis leaves you to your fate, disappearing into the shadows. You cannot withstand the ferocity and overwhelming number of beasts.<br><br> In the midst of desperation and chaos, you are overpowered and gravely wounded. The creatures ruthlessly take your life, leaving your body inert in the fetid swamp.<br><br>Fin.";
    }
    if (egg == 'chap4a') {
        historyContainer.innerHTML = "As you explore the underground chambers, you awaken an ancient curse that has been dormant for centuries. Shadows come to life, walls creak, and vengeful spirits manifest in search of revenge. You find yourself trapped in a whirlwind of horror and despair.<br><br> With no way out and unable to face the supernatural forces that haunt you, you are engulfed in an unequal struggle. Ultimately, you succumb to the curse and are consumed by the darkness of the crypt, becoming just another victim of the unfathomable secrets of the ancient temple. Meanwhile, Alexis watches you with a complicit gaze from the threshold.<br><br>Fin.";
    }
    if (egg == 'chap4b') {
        historyContainer.innerHTML = chapter4;
    }
    if (egg == 'chap5a') {
        historyContainer.innerHTML = "Despite the warnings, you let yourself be carried away by ambition and the seduction of power. As you take the relic, an ominous darkness seizes the room. The malevolent energy of the relic is unleashed, engulfing you in a whirlwind of chaos and destruction. The relic, in its thirst for power and revenge, slowly consumes your life, filling you with torment.<br><br>You become an eternal prisoner of the curse of the relic, condemned to a hopeless limbo. Your desire for wealth and power becomes your ultimate downfall, a tragic lesson about the reckless pursuit of treasures and unbridled ambition.<br><br>The temple, now shrouded in darkness, stands as a somber reminder of the dangers that lurk in insatiable desires and imprudent choices.<br><br>Remember that some riches and powers may be tempting, but they can also lead us down dark and disastrous paths.<br><br>The End.";
    }
    if (egg == 'chap5b') {
        historyContainer.innerHTML = chapter5;
    }
}