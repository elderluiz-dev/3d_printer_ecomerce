
const produtos = document.querySelectorAll(".produto");
const carrinhoVazio = document.querySelector(".carrinho-vazio");
const checkout = document.querySelector(".checkout");

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function atualizarTotal() {
    let total = 0;

    produtos.forEach(produto => {
        if (!produto.isConnected) return;

        const quantidade = Number(
            produto.querySelector(".quantidade span").textContent
        );

        const preco = Number(
            produto.querySelector(".preco").textContent.replace(/\D/g, "")
        ) / 100;

        const subtotal = preco * quantidade;

        const resumo = document.querySelector(
            `.resumo-produto[data-id="${produto.dataset.id}"]`
        );

        if (resumo) {
            resumo.querySelector(".valor-produto").textContent =
                formatarPreco(subtotal);
        }

        total += subtotal;
    });

    document.querySelector(".valor-total").textContent =
        formatarPreco(total);
    const vazio = [...produtos].every(produto => !produto.isConnected);

    carrinhoVazio.hidden = !vazio;
    checkout.classList.toggle("desabilitado", vazio);
    if (vazio) {
        checkout.removeAttribute("href");
    } else {
        checkout.setAttribute("href", "../checkout/index.html");
    }
}

produtos.forEach(produto => {
    const botoes = produto.querySelectorAll(".quantidade button");
    const quantidade = produto.querySelector(".quantidade span");

    botoes[0].addEventListener("click", () => {
        let valor = Number(quantidade.textContent);

        if (valor > 1) {
            quantidade.textContent = valor - 1;
            atualizarTotal();
        }
    });

    botoes[1].addEventListener("click", () => {
        quantidade.textContent = Number(quantidade.textContent) + 1;
        atualizarTotal();
    });

    produto.querySelector(".remover").addEventListener("click", () => {
        document.querySelector(
            `.resumo-produto[data-id="${produto.dataset.id}"]`
        )?.remove();

        produto.remove();
        atualizarTotal();
    });
});

atualizarTotal();
