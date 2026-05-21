function calcularRectangulo() {
    let base = parseFloat(document.getElementById("baseRect").value);
    let altura = parseFloat(document.getElementById("alturaRect").value);
    let area = base * altura;
    document.getElementById("resultadoRect").innerText = "Área: " + area;
}

function calcularTriangulo() {
    let base = parseFloat(document.getElementById("baseTri").value);
    let altura = parseFloat(document.getElementById("alturaTri").value);
    let area = (base * altura) / 2;
    document.getElementById("resultadoTri").innerText = "Área: " + area;
}

function calcularCirculo() {
    let radio = parseFloat(document.getElementById("radioCir").value);
    let area = Math.PI * radio * radio;
    document.getElementById("resultadoCir").innerText = "Área: " + area.toFixed(2);
}