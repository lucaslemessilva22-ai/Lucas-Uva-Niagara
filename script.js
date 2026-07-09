// Aguarda o HTML carregar completamente antes de rodar o script
document.addEventListener("DOMContentLoaded", () => {
    console.log("🍇 O vinhedo digital da Uva Niágara está pronto!");

    // 1. Contador de Uvas Esmagadas (Mini-game/Interação)
    inicializarContadorUvas();

    // 2. Efeito de Animação na Logo do Menu
    configurarEfeitoLogo();
});

/**
 * Função para criar uma brincadeira de esmagar uvas na página
 */
function inicializarContadorUvas() {
    let Cliques = 0;
    const botaoHero = document.querySelector(".btn");

    if (botaoHero) {
        botaoHero.addEventListener("click", (e) => {
            // Se você quiser que o botão mude de comportamento e vire um contador:
            // e.preventDefault(); // Descomente esta linha se não quiser que o botão role a página
            
            Cliques++;
            console.log(`Você colheu/esmagou ${Cliques} uvas Niágara! 🍇`);
            
            // Cria um efeito visual temporário de emoji subindo
            criarEmojiFlutuante("🍇", e.clientX, e.clientY);
        });
    }
}

/**
 * Faz um emoji flutuar na tela onde o usuário clicou
 */
function criarEmojiFlutuante(emoji, x, y) {
    const elemento = document.createElement("span");
    elemento.innerText = emoji;
    elemento.style.position = "fixed";
    elemento.style.left = `${x}px`;
    elemento.style.top = `${y}px`;
    elemento.style.fontSize = "2rem";
    elemento.style.pointerEvents = "none";
    elemento.style.transition = "transform 1s ease-out, opacity 1s ease-out";
    elemento.style.zIndex = "9999";

    document.body.appendChild(elemento);

    // Pequena animação de subida e sumiço
    setTimeout(() => {
        elemento.style.transform = "translateY(-50px)