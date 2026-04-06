// Número aleatório de 1 a 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Máximo de tentativas
let maxTentativas = 10;

// Contador
let tentativasRestantes = maxTentativas;

// Mostrar tentativas na tela
document.getElementById("tentativas").innerText =
  "Tentativas restantes: " + tentativasRestantes;

function chutar() {
  let input = document.getElementById("palpite");
  let palpite = parseInt(input.value);

  // Validação
  if (isNaN(palpite) || palpite < 1 || palpite > 100) {
    document.getElementById("mensagem").innerText =
      "Digite um número válido entre 1 e 100!";
    return;
  }

  // Diminuir tentativa
  tentativasRestantes--;

  // Comparação
  if (palpite === numeroSecreto) {
    document.getElementById("mensagem").innerText =
      "🎉 Você ACERTOU!!!";
  } else if (palpite < numeroSecreto) {
    document.getElementById("mensagem").innerText =
      "O número secreto é MAIOR";
  } else {
    document.getElementById("mensagem").innerText =
      "O número secreto é MENOR";
  }

  // Atualizar tentativas
  document.getElementById("tentativas").innerText =
    "Tentativas restantes: " + tentativasRestantes;

  // Se perder
  if (tentativasRestantes === 0 && palpite !== numeroSecreto) {
    document.getElementById("mensagem").innerText =
      "💀 GAME OVER! O número era " + numeroSecreto;
  }

  // Limpar input
  input.value = "";
}