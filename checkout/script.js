
const produtos = [
    { nome: "DECORAÇÃO PARA QUARTO MINIMALISTA", preco: 65, quantidade: 1 },
    { nome: "PEÇA INDUSTRIAL PARA LIGAS HIDRÁULICAS", preco: 85, quantidade: 3 }
];

const subtotalElement = document.getElementById("subtotal");
const discountElement = document.getElementById("discount");
const totalElement = document.getElementById("total");

const couponInput = document.getElementById("coupon-input");
const applyCouponButton = document.getElementById("apply-coupon");
const couponMessage = document.getElementById("coupon-message");

let subtotal = 0;
let desconto = 0;

for (let i = 0; i < produtos.length; i++) {
    subtotal += produtos[i].preco * produtos[i].quantidade;
}

const cupons = {
    "ADS2026": 10,
    "GALINHADOJULIO2027": 90,
    "BEMVINDO": 5
};

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function atualizarValores() {
    subtotalElement.textContent = formatarMoeda(subtotal);
    discountElement.textContent = formatarMoeda(desconto);
    totalElement.textContent = formatarMoeda(Math.max(0, subtotal - desconto));
}

applyCouponButton.addEventListener("click", function() {
    const codigo = couponInput.value.trim().toUpperCase();

    if (codigo === "") {
        desconto = 0;
        couponMessage.textContent = "Digite um cupom de desconto.";
    } else if (cupons[codigo] !== undefined) {
        desconto = subtotal * cupons[codigo] / 100;
        couponMessage.textContent = "Cupom aplicado! Você recebeu " + cupons[codigo] + "% de desconto.";
    } else {
        desconto = 0;
        couponMessage.textContent = "Cupom inválido ou inexistente.";
    }

    atualizarValores();
});

const opcoesPagamento = document.querySelectorAll(".payment-option");

for (let i = 0; i < opcoesPagamento.length; i++) {
    const opcao = opcoesPagamento[i];
    const radio = opcao.querySelector("input");

    radio.addEventListener("change", function() {
        for (let j = 0; j < opcoesPagamento.length; j++) {
            opcoesPagamento[j].classList.remove("selected");
        }

        if (radio.checked) {
            opcao.classList.add("selected");
        }
    });
}

atualizarValores();
