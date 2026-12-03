// Aguarda todo o DOM (a estrutura HTML) carregar antes de buscar ou manipular elementos.
document.addEventListener("DOMContentLoaded", () => {
  // Seleciona o elemento <footer> da página onde o botão será inserido.
  const rodape = document.querySelector("footer");

  // Interrompe a execução com segurança caso a página não tenha um <footer>.
  if (!rodape) return;

  // Cria o botão "Ver minha conquista secreta" de forma dinâmica via JavaScript.
  const botaoConquista = document.createElement("button");
  // Define o tipo como "button" para evitar envio acidental de formulários.
  botaoConquista.type = "button";
  // Define o texto visível dentro do botão.
  botaoConquista.textContent = "Ver minha conquista secreta";
  // Melhora a acessibilidade informando que o botão abre uma janela modal/diálogo.
  botaoConquista.setAttribute("aria-haspopup", "dialog");

  // Aplica estilos visuais diretamente ao botão usando a paleta do projeto (#B83A2D e #F48FB1).
  Object.assign(botaoConquista.style, {
    display: "inline-block",
    marginBottom: "1rem",
    padding: "0.75rem 1.4rem",
    fontSize: "0.95rem",
    fontWeight: "700",
    color: "#1E1615",
    backgroundColor: "#F48FB1",
    border: "2px solid #B83A2D",
    borderRadius: "999px",
    cursor: "pointer",
    boxShadow: "3px 3px 0 #B83A2D",
    transition: "transform 0.2s ease, background-color 0.2s ease"
  });

  // Adiciona leve elevação ao passar o mouse sobre o botão.
  botaoConquista.addEventListener("mouseenter", () => {
    botaoConquista.style.transform = "translateY(-2px)";
  });

  // Retorna o botão à posição original quando o mouse sai.
  botaoConquista.addEventListener("mouseleave", () => {
    botaoConquista.style.transform = "translateY(0)";
  });

  // Insere o botão no início do <footer>, antes do texto de copyright.
  rodape.prepend(botaoConquista);

  // Cria a camada escura de fundo (backdrop) que cobrirá a tela quando o modal abrir.
  const backdrop = document.createElement("div");
  // Esconde o backdrop inicialmente com display "none".
  backdrop.style.display = "none";
  // Define o papel semântico de janela modal para tecnologias assistivas.
  backdrop.setAttribute("role", "dialog");
  // Marca o modal como ativo para leitores de tela.
  backdrop.setAttribute("aria-modal", "true");
  // Vincula o título do modal ao atributo aria-labelledby por acessibilidade.
  backdrop.setAttribute("aria-labelledby", "titulo-conquista-secreta");

  // Estiliza o backdrop para ocupar 100% da viewport e centralizar o conteúdo.
  Object.assign(backdrop.style, {
    position: "fixed",
    inset: "0",
    backgroundColor: "rgba(30, 22, 21, 0.72)",
    alignItems: "center",
    justifyContent: "center",
    padding: "1.25rem",
    zIndex: "9999"
  });

  // Cria a caixa interna do modal onde ficará a mensagem da conquista.
  const modal = document.createElement("div");
  // Estiliza o card do modal mantendo o estilo retrô/moderno com bordas e sombra.
  Object.assign(modal.style, {
    position: "relative",
    maxWidth: "460px",
    width: "100%",
    backgroundColor: "#FFF8F6",
    color: "#1E1615",
    border: "3px solid #B83A2D",
    borderRadius: "18px",
    padding: "2rem 1.5rem 1.5rem",
    boxShadow: "8px 8px 0 #F48FB1",
    textAlign: "center",
    overflow: "hidden"
  });

  // Cria o título da conquista secreta dentro do modal.
  const tituloModal = document.createElement("h2");
  // Define o ID usado pelo aria-labelledby do backdrop.
  tituloModal.id = "titulo-conquista-secreta";
  // Define o texto do título.
  tituloModal.textContent = "Conquista Desbloqueada!";
  // Estiliza o título com a cor principal (#B83A2D).
  Object.assign(tituloModal.style, {
    color: "#B83A2D",
    fontSize: "1.5rem",
    marginBottom: "0.75rem"
  });

  // Cria o parágrafo com a mensagem especial para a Rayane.
  const mensagemModal = document.createElement("p");
  // Define a mensagem celebrando a evolução no semestre.
  mensagemModal.textContent =
    "Rayane, você transformou curiosidade em código, superou desafios na Despertar e em Programação Web e construiu seu próprio repertório dev!";
  // Estiliza o parágrafo para boa leitura e espaçamento.
  Object.assign(mensagemModal.style, {
    color: "#1E1615",
    fontSize: "1rem",
    lineHeight: "1.6",
    marginBottom: "1.5rem"
  });

  // Cria o botão para fechar o modal.
  const botaoFechar = document.createElement("button");
  // Define o tipo como "button".
  botaoFechar.type = "button";
  // Define o texto do botão de fechamento.
  botaoFechar.textContent = "Fechar";
  // Estiliza o botão de fechar usando #B83A2D e texto branco.
  Object.assign(botaoFechar.style, {
    padding: "0.6rem 1.3rem",
    fontSize: "0.95rem",
    fontWeight: "700",
    color: "#FFFFFF",
    backgroundColor: "#B83A2D",
    border: "none",
    borderRadius: "999px",
    cursor: "pointer"
  });

  // Agrupa título, mensagem e botão de fechar dentro da caixa do modal.
  modal.append(tituloModal, mensagemModal, botaoFechar);
  // Coloca a caixa do modal dentro do backdrop escuro.
  backdrop.append(modal);
  // Adiciona o backdrop completo ao final do <body>.
  document.body.append(backdrop);

  // Cria uma camada fixa sobre a tela para exibir a animação simples de partículas/estrelas.
  const camadaAnimacao = document.createElement("div");
  // Impede que as partículas bloqueiem cliques em outros elementos e define camada superior.
  Object.assign(camadaAnimacao.style, {
    position: "fixed",
    inset: "0",
    pointerEvents: "none",
    overflow: "hidden",
    zIndex: "10000"
  });
  // Adiciona a camada de animação ao <body>.
  document.body.append(camadaAnimacao);

  // Função que dispara uma animação simples de partículas subindo e desaparecendo na tela.
  function dispararAnimacao() {
    // Define as cores e símbolos usados nas partículas da animação.
    const cores = ["#B83A2D", "#F48FB1", "#FFD1E1", "#FF7043"];
    const totalParticulas = 24;

    // Cria 24 pequenas partículas distribuídas horizontalmente.
    for (let i = 0; i < totalParticulas; i++) {
      // Cria um elemento <span> para cada partícula.
      const particula = document.createElement("span");
      // Sorteia uma posição horizontal entre 5% e 95% da largura da tela.
      const esquerdaPercentual = 5 + Math.random() * 90;
      // Sorteia uma cor da paleta definida acima.
      const cor = cores[i % cores.length];
      // Sorteia um tamanho entre 8px e 14px.
      const tamanho = 8 + Math.random() * 6;
      // Sorteia uma duração de animação entre 900ms e 1600ms.
      const duracao = 900 + Math.random() * 700;
      // Sorteia um deslocamento horizontal durante a subida.
      const desvioX = (Math.random() - 0.5) * 120;

      // Estiliza a partícula começando próxima à base da tela.
      Object.assign(particula.style, {
        position: "absolute",
        bottom: "-20px",
        left: `${esquerdaPercentual}%`,
        width: `${tamanho}px`,
        height: `${tamanho}px`,
        backgroundColor: cor,
        borderRadius: i % 2 === 0 ? "50%" : "3px",
        opacity: "1",
        transform: "translate(0, 0) rotate(0deg)",
        transition: `transform ${duracao}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${duracao}ms ease-out`
      });

      // Insere a partícula na camada de animação.
      camadaAnimacao.append(particula);

      // Usa requestAnimationFrame para disparar a transição CSS no próximo quadro de renderização.
      requestAnimationFrame(() => {
        particula.style.transform = `translate(${desvioX}px, -75vh) rotate(${i % 2 === 0 ? 180 : -180}deg)`;
        particula.style.opacity = "0";
      });

      // Remove a partícula do DOM após o término da animação para manter a página leve.
      setTimeout(() => {
        particula.remove();
      }, duracao + 100);
    }
  }

  // Função que abre o modal e ativa a animação.
  function abrirModal() {
    // Exibe o backdrop usando Flexbox para centralizar o modal.
    backdrop.style.display = "flex";
    // Move o foco do teclado para o botão de fechar por acessibilidade.
    botaoFechar.focus();
    // Executa a animação simples na tela.
    dispararAnimacao();
  }

  // Função que fecha o modal e devolve o foco ao botão original.
  function fecharModal() {
    // Oculta o backdrop novamente.
    backdrop.style.display = "none";
    // Retorna o foco ao botão que abriu o modal.
    botaoConquista.focus();
  }

  // Abre o modal ao clicar no botão "Ver minha conquista secreta".
  botaoConquista.addEventListener("click", abrirModal);

  // Fecha o modal ao clicar no botão "Fechar".
  botaoFechar.addEventListener("click", fecharModal);

  // Fecha o modal se o usuário clicar fora da caixa (diretamente no backdrop).
  backdrop.addEventListener("click", (evento) => {
    if (evento.target === backdrop) {
      fecharModal();
    }
  });

  // Fecha o modal ao pressionar a tecla "Escape" no teclado.
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && backdrop.style.display === "flex") {
      fecharModal();
    }
  });
});
