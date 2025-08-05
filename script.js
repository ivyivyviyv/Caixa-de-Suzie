function verificarSenha() {
  const simbolo1 = document.getElementById('disk1').value;
  const simbolo2 = document.getElementById('disk2').value;
  const simbolo3 = document.getElementById('disk3').value;

  if (simbolo1 === '✧' && simbolo2 === '⚘' && simbolo3 === '♔') {
    document.getElementById('resultado').textContent = 'ENIGMA RESOLVIDO';
    document.getElementById('resultado').style.color = '#00ff88';
  } else {
    document.getElementById('resultado').textContent = 'Combinação incorreta.';
    document.getElementById('resultado').style.color = '#ff5555';
  }
}