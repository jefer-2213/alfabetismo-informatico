let puntaje = 0;
let contestadas = {1: false, 2: false, 3: false};

function respuesta(num, correcto) {
    const salida = document.getElementById("resultado" + num);

    if (contestadas[num]) {
        salida.textContent = "⚠ Ya respondiste esta pregunta.";
        salida.style.color = "#b91c1c";
        return;
    }

    contestadas[num] = true;

    if (correcto) {
        salida.textContent = "✔ Correcto";
        salida.style.color = "#16a34a";
        puntaje++;
    } else {
        salida.textContent = "❌ Incorrecto";
        salida.style.color = "#b91c1c";
    }

    // Animación
    salida.style.transform = "scale(1.2)";
    setTimeout(() => {
        salida.style.transform = "scale(1)";
    }, 300);
}

function mostrarFinal() {
    const final = document.getElementById("final");
    final.style.display = "block";

    if (puntaje === 3) {
        final.innerHTML = "<h2>🎉 ¡Excelente!</h2><p>Respondiste todo correctamente.</p>";
    } else if (puntaje === 2) {
        final.innerHTML = "<h2>✨ Muy bien</h2><p>Solo fallaste una. ¡Sigue practicando!</p>";
    } else {
        final.innerHTML = "<h2>📘 Puedes mejorar</h2><p>Repasa un poco más y vuelve a intentarlo.</p>";
    }
}
