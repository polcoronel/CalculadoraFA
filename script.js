function calcularFrecuenciaAngular() {
    const f = parseFloat(document.getElementById("frecuencia").value);
    const resultado = document.getElementById("resultado");

    if (isNaN(f) || f < 0) {
        resultado.textContent = "Por favor, ingresa un número válido";
        return;
    }

    const w= f * 2 * Math.PI;
    resultado.textContent = `Frecuencia angular: ${w.toFixed(4)} rad/s`;
}