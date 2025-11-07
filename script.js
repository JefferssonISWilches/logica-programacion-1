const btn = document.getElementById("btnOrdenar");
const resultado = document.getElementById("resultado");

btn.addEventListener("click", function() {

  const num1 = Number(document.getElementById("num1").value);
  const num2 = Number(document.getElementById("num2").value);
  const num3 = Number(document.getElementById("num3").value);

  if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    resultado.innerHTML = "Por favor ingresa solo numeros validos.";
    return;
  }

  if (num1 === num2 && num2 === num3) {
    resultado.innerHTML = `Todos los numeros son iguales: ${num1}`;
    return;
  }

  const numeros = [num1, num2, num3];
  const mayorAMenor = [...numeros].sort((a, b) => b - a);
  const menorAMayor = [...numeros].sort((a, b) => a - b);

  resultado.innerHTML = `
    <strong>De mayor a menor:</strong> ${mayorAMenor.join(", ")} <br>
    <strong>De menor a mayor:</strong> ${menorAMayor.join(", ")}
  `;
});
