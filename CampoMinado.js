class CampoMinado {
  constructor(linhas, colunas, minas) {
    this.linhas = linhas;
    this.colunas = colunas;
    this.minasTotais = minas;

    this.tabuleiro = [];
    this.visivel = [];
    this.fimDeJogo = false;

    this.init();
  }

  // INICIAR JOGO
  init = () => {
    this.fimDeJogo = false;
    this.tabuleiro = Array.from({ length: this.linhas }, () =>
      Array(this.colunas).fill(0)
    );

    this.visivel = Array.from({ length: this.linhas }, () =>
      Array(this.colunas).fill(false)
    );

    this.colocarMinas();
    this.calcularNumeros();
    this.renderizar();
  };

  // MINAS
  colocarMinas = () => {
    let minas = 0;

    while (minas < this.minasTotais) {
      const l = Math.floor(Math.random() * this.linhas);
      const c = Math.floor(Math.random() * this.colunas);

      if (this.tabuleiro[l][c] !== "M") {
        this.tabuleiro[l][c] = "M";
        minas++;
      }
    }
  };

  // NÚMEROS
  calcularNumeros = () => {
    for (let l = 0; l < this.linhas; l++) {
      for (let c = 0; c < this.colunas; c++) {
        if (this.tabuleiro[l][c] === "M") continue;

        let count = 0;

        for (let i = -1; i <= 1; i++) {
          for (let j = -1; j <= 1; j++) {
            const nl = l + i;
            const nc = c + j;

            if (
              nl >= 0 && nl < this.linhas &&
              nc >= 0 && nc < this.colunas &&
              this.tabuleiro[nl][nc] === "M"
            ) {
              count++;
            }
          }
        }

        this.tabuleiro[l][c] = count;
      }
    }
  };

  // ABRIR
  abrir = (l, c) => {
    if (this.fimDeJogo || this.visivel[l][c]) return;

    this.visivel[l][c] = true;

    if (this.tabuleiro[l][c] === "M") {
      this.fimDeJogo = true;
      this.revelarMinas();
      alert("💥 Game Over!");
      return;
    }

    if (this.tabuleiro[l][c] === 0) {
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          const nl = l + i;
          const nc = c + j;

          if (
            nl >= 0 && nl < this.linhas &&
            nc >= 0 && nc < this.colunas
          ) {
            this.abrir(nl, nc);
          }
        }
      }
    }

    this.verificarVitoria();
    this.renderizar();
  };

  // REVELAR MINAS
  revelarMinas = () => {
    this.tabuleiro.forEach((linha, l) => {
      linha.forEach((cel, c) => {
        if (cel === "M") this.visivel[l][c] = true;
      });
    });
    this.renderizar();
  };

  // VITÓRIA
  verificarVitoria = () => {
    const abertas = this.visivel.flat().filter(v => v).length;

    if (abertas === this.linhas * this.colunas - this.minasTotais) {
      this.fimDeJogo = true;
      alert("🏆 Você venceu!");
    }
  };

  // RENDER
  renderizar = () => {
    const tab = document.getElementById("tabuleiro");
    tab.innerHTML = "";
    tab.style.gridTemplateColumns = `repeat(${this.colunas}, 40px)`;

    this.tabuleiro.forEach((linha, l) => {
      linha.forEach((_, c) => {
        const div = document.createElement("div");
        div.classList.add("celula");

        if (this.visivel[l][c]) {
          div.classList.add("aberta");

          if (this.tabuleiro[l][c] === "M") {
            div.classList.add("mina");
            div.innerText = "💣";
          } else if (this.tabuleiro[l][c] > 0) {
            div.innerText = this.tabuleiro[l][c];
          }
        }

        div.addEventListener("click", () => this.abrir(l, c));
        tab.appendChild(div);
      });
    });
  };
}

// INSTÂNCIA DO JOGO
const jogo = new CampoMinado(8, 8, 10);

// BOTÃO REINICIAR
const iniciarJogo = () => jogo.init();