function gerarTabuleiro() {
  const TOTAL_CELULAS = 25;
  const TOTAL_BOMBAS = 5;

  const celulas = Array(TOTAL_CELULAS).fill('DIAMANTE');

  const indicesBomba = [];
  while (indicesBomba.length < TOTAL_BOMBAS) {
    const indice = Math.floor(Math.random() * TOTAL_CELULAS);
    if (!indicesBomba.includes(indice)) {
      indicesBomba.push(indice);
    }
  }

  indicesBomba.forEach((indice) => {
    celulas[indice] = 'BOMBA';
  });

  const tabuleiro = [];
  for (let linha = 0; linha < 5; linha++) {
    const linhaAtual = [];
    for (let coluna = 0; coluna < 5; coluna++) {
      linhaAtual.push(celulas[linha * 5 + coluna]);
    }
    tabuleiro.push(linhaAtual);
  }

  return tabuleiro;
}

function calcularPremio(valorAposta, quantidadeDiamantes) {
  return parseFloat((valorAposta * (1 + quantidadeDiamantes * 0.33)).toFixed(2));
}

module.exports = { gerarTabuleiro, calcularPremio };
