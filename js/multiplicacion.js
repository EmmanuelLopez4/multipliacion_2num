function multiplicar() {
	let n1 = document.getElementById("num1").value;
	let n2 = document.getElementById("num2").value;

	// el operador * convierte automáticamente los strings a número
	let resultado = n1 * n2;

	document.getElementById("resultado").innerHTML = "El resultado es: " + resultado;
}
