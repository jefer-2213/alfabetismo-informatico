function mostrarInfo(parte) {
    const info = {
        monitor: {
            titulo: "Monitor",
            texto: "El monitor es la pantalla donde podemos ver toda la información que muestra la computadora. Es como los ojos del usuario en el mundo digital."
        },
        cpu: {
            titulo: "CPU (Torre)",
            texto: "La CPU es el corazón y cerebro de la computadora. Aquí se ejecutan los programas, se procesan datos y se manejan todas las operaciones."
        },
        teclado: {
            titulo: "Teclado",
            texto: "El teclado sirve para escribir y ejecutar comandos. Es uno de los principales dispositivos de entrada para interactuar con la computadora."
        },
        mouse: {
            titulo: "Mouse",
            texto: "El mouse nos permite mover el cursor, seleccionar opciones, arrastrar objetos y navegar por la computadora de forma rápida y precisa."
        }
    };

    document.getElementById("infoTitulo").textContent = info[parte].titulo;
    document.getElementById("infoTexto").textContent = info[parte].texto;
    document.getElementById("infoBox").classList.remove("oculto");
}
