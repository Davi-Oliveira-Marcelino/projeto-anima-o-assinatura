document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Lógica de Troca Dinâmica de Palavras (Hero)
    const words = ["radical", "divertida", "saudável"];
    let wordIndex = 0;
    const dynamicWordElement = document.getElementById("dynamic-word");

    setInterval(() => {
        // Inicia o fade out e um leve slide para baixo
        dynamicWordElement.style.opacity = "0";
        dynamicWordElement.style.transform = "translateY(10px)";

        setTimeout(() => {
            // Atualiza a palavra
            wordIndex = (wordIndex + 1) % words.length;
            dynamicWordElement.textContent = words[wordIndex];
            
            // Inicia o fade in e volta a posição original
            dynamicWordElement.style.opacity = "1";
            dynamicWordElement.style.transform = "translateY(0)";
        }, 400); // Este tempo deve bater com a transição do CSS (0.4s)
        
    }, 3000); // Troca a cada 3 segundos


    // 2. Animação de Entrada ao Rolar a Página (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Dispara quando 15% do elemento estiver visível
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Para de observar após aparecer
            }
        });
    }, observerOptions);

    // Adiciona o observador a todos os elementos com a classe scroll-fade-in
    document.querySelectorAll('.scroll-fade-in').forEach(element => {
        observer.observe(element);
    });
});