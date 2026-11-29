// Marca que o JS está ativo (as animações de entrada dependem disso)
document.documentElement.classList.add("js");

// Animação de entrada das seções ao rolar a página
const secoes = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  secoes.forEach((secao) => observador.observe(secao));
} else {
  // Navegadores antigos: mostra tudo direto
  secoes.forEach((secao) => secao.classList.add("is-visible"));
}
