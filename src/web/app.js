const REGRAS = [
    {
        nome: "Urgência",
        palavras: ["agora", "urgente", "minutos", "imediato", "hoje"],
        peso: 2,
        explicacao: "Cria pressa para impedir reflexão."
    },
    {
        nome: "Pedido de código",
        palavras: ["codigo", "senha", "token", "sms"],
        peso: 3,
        explicacao: "Bancos não pedem senha ou token por mensagem."
    },
    {
        nome: "Link estranho",
        palavras: ["http", "https", "bit.ly", "clique aqui"],
        peso: 2,
        explicacao: "Links em mensagens podem levar a phishing."
    },
    {
        nome: "Pix para terceiro",
        palavras: ["pix", "chave aleatoria", "transferencia", "estorno"],
        peso: 3,
        explicacao: "Estornos ou taxas via Pix são tática comum."
    },
    {
        nome: "Ameaça ou bloqueio",
        palavras: ["bloqueada", "cancelada", "conta suspensa", "multa", "processo", "negativado"],
        peso: 3,
        explicacao: "Medo de bloqueio força decisão rápida."
    },
    {
        nome: "Pedido de segredo",
        palavras: ["nao conte", "sigilo", "segredo", "nao desligue", "nao avise"],
        peso: 3,
        explicacao: "Isola você de familiares e canais oficiais."
    },
    {
        nome: "Acesso remoto",
        palavras: ["anydesk", "teamviewer", "acesso remoto", "instale o app", "aplicativo de suporte"],
        peso: 4,
        explicacao: "Apps de acesso remoto entregam o aparelho."
    },
    {
        nome: "Prêmio fácil",
        palavras: ["ganhou", "premio", "sorteio", "resgate", "dinheiro facil", "pix premiado"],
        peso: 2,
        explicacao: "Ganhos inesperados costumam cobrar taxa."
    },
    {
        nome: "Troca de número",
        palavras: ["numero novo", "troquei de numero", "mudei de numero", "salva esse numero"],
        peso: 2,
        explicacao: "Confirme por ligação no número antigo."
    },
    {
        nome: "Falsa central",
        palavras: ["central de seguranca", "setor de fraude", "compra nao reconhecida", "protocolo", "gerente"],
        peso: 3,
        explicacao: "Ligue para o número oficial no verso do cartão."
    }
];

const EXEMPLOS = {
    legitima: "Oi! Vamos almoçar amanhã às 12h perto do parque?",
    leve: "Oi, troquei de numero. Salva esse numero aqui na sua agenda.",
    golpe: "Central de segurança: sua conta será bloqueada hoje. Não conte para ninguém e instale o AnyDesk para o estorno via Pix."
};

const CENARIOS_TREINO = [
    {
        mensagem: "Urgente: conta cancelada em 30 min. Acesse http://bit.ly/validar e informe o código SMS.",
        ehGolpe: true,
        motivo: "Combina urgência, ameaça, link e pedido de código."
    },
    {
        mensagem: "Bom dia! Confirmado o churrasco de domingo às 13h na casa da avó.",
        ehGolpe: false,
        motivo: "Conversa cotidiana sem pressão, links ou dados sensíveis."
    },
    {
        mensagem: "Você ganhou um Pix premiado! Faça uma transferência de taxa para liberar.",
        ehGolpe: true,
        motivo: "Promessa de prêmio com cobrança antecipada."
    },
    {
        mensagem: "Setor de fraude: compra não reconhecida. Não desligue e instale o AnyDesk.",
        ehGolpe: true,
        motivo: "Falsa central, sigilo e acesso remoto."
    }
];

// Navegação em abas
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".tab-panel");

function abrirTab(nome) {
    tabs.forEach((t) => {
        const ativa = t.dataset.tab === nome;
        t.classList.toggle("active", ativa);
        t.setAttribute("aria-selected", ativa);
    });
    panels.forEach((p) => p.classList.toggle("active", p.id === `tab-${nome}`));
}

tabs.forEach((t) => t.addEventListener("click", () => abrirTab(t.dataset.tab)));
document.getElementById("btn-ir-pausa").addEventListener("click", () => abrirTab("pausa"));

// Motor de análise (espelho do Java)
const normalizar = (txt) => txt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function analisar(mensagem) {
    const texto = normalizar(mensagem);
    return REGRAS.filter((regra) => regra.palavras.some((p) => texto.includes(normalizar(p))));
}

function classificarRisco(pts) {
    if (pts >= 5) return {label: "ALTO", classe: "alto", cor: "var(--bad-bar)"};
    if (pts >= 2) return {label: "MÉDIO", classe: "medio", cor: "var(--mid-bar)"};
    return {label: "BAIXO", classe: "baixo", cor: "var(--ok-bar)"};
}

const inputMsg = document.getElementById("mensagem-input");
const estadoVazio = document.getElementById("estado-vazio");
const diagConteudo = document.getElementById("diagnostico-conteudo");
const badgeRisco = document.getElementById("badge-risco");
const resumoRisco = document.getElementById("resumo-risco");
const pontuacaoTexto = document.getElementById("pontuacao-texto");
const barraRisco = document.getElementById("barra-risco");
const listaSinais = document.getElementById("lista-sinais");
const textoAlerta = document.getElementById("texto-alerta");
const feedbackCopiar = document.getElementById("feedback-copiar");

function executarAnalise() {
    const msg = inputMsg.value.trim();
    if (!msg) {
        inputMsg.focus();
        return;
    }

    const sinais = analisar(msg);
    const pts = sinais.reduce((acc, r) => acc + r.peso, 0);
    const risco = classificarRisco(pts);

    estadoVazio.classList.add("oculto");
    diagConteudo.classList.remove("oculto");

    badgeRisco.textContent = `Risco ${risco.label}`;
    badgeRisco.className = `badge ${risco.classe}`;
    pontuacaoTexto.textContent = `${pts} pts`;
    resumoRisco.textContent = sinais.length ? `${sinais.length} sinal(is) identificado(s)` : "Nenhum sinal pelas regras atuais";

    barraRisco.style.width = `${Math.min(100, Math.max(8, (pts / 12) * 100))}%`;
    barraRisco.style.background = risco.cor;

    listaSinais.innerHTML = sinais.length
        ? sinais.map((s) => `<div class="signal-item"><div class="signal-top"><span>${s.nome}</span><span>+${s.peso} pts</span></div><p class="muted">${s.explicacao}</p></div>`).join("")
        : `<div class="signal-item"><div class="signal-top"><span>Sem gatilhos óbvios</span><span>0 pts</span></div><p class="muted">Ainda assim, confirme em canal oficial se houver pedido de Pix.</p></div>`;

    textoAlerta.textContent = `Alerta Escudo Digital: Recebi mensagem com risco ${risco.label} (${sinais.length} sinal(is)). Não cliquei em nada e vou confirmar no app oficial antes de qualquer Pix.`;
    feedbackCopiar.textContent = "";
}

document.getElementById("btn-analisar").addEventListener("click", executarAnalise);
document.getElementById("btn-limpar").addEventListener("click", () => {
    inputMsg.value = "";
    diagConteudo.classList.add("oculto");
    estadoVazio.classList.remove("oculto");
    badgeRisco.textContent = "Aguardando";
    badgeRisco.className = "badge neutral";
});

document.querySelectorAll(".chip-example").forEach((btn) => {
    btn.addEventListener("click", () => {
        inputMsg.value = EXEMPLOS[btn.dataset.exemplo];
        executarAnalise();
    });
});

document.getElementById("btn-copiar").addEventListener("click", () => {
    navigator.clipboard.writeText(textoAlerta.textContent).then(() => {
        feedbackCopiar.textContent = "Copiado para a área de transferência.";
    });
});

// Timer circular 60s
const raio = 68;
const circ = 2 * Math.PI * raio;
const ringFg = document.getElementById("timer-progresso");
const timerDisplay = document.getElementById("timer-display");
const btnTimer = document.getElementById("btn-timer");
ringFg.style.strokeDasharray = circ;
ringFg.style.strokeDashoffset = 0;

let restante = 60;
let timerId = null;

function renderTimer() {
    timerDisplay.textContent = restante > 0 ? `${restante}s` : "Pronto";
    ringFg.style.strokeDashoffset = circ * ((60 - restante) / 60);
}

btnTimer.addEventListener("click", () => {
    if (timerId) {
        clearInterval(timerId);
        timerId = null;
        btnTimer.textContent = "Continuar";
        return;
    }
    if (restante <= 0) restante = 60;
    btnTimer.textContent = "Pausar";
    timerId = setInterval(() => {
        restante--;
        renderTimer();
        if (restante <= 0) {
            clearInterval(timerId);
            timerId = null;
            btnTimer.textContent = "Repetir";
        }
    }, 1000);
});

document.getElementById("btn-timer-reset").addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
    restante = 60;
    btnTimer.textContent = "Iniciar pausa";
    renderTimer();
});

// Progresso do checklist
const checks = document.querySelectorAll(".check-pausa");
const checklistStatus = document.getElementById("checklist-status");
const checklistBarra = document.getElementById("checklist-barra");

function atualizarChecklist() {
    const feitos = [...checks].filter((c) => c.checked).length;
    checklistStatus.textContent = `${feitos} de ${checks.length} concluídos`;
    checklistBarra.style.width = `${(feitos / checks.length) * 100}%`;
}

checks.forEach((c) => c.addEventListener("change", atualizarChecklist));

// Acessibilidade
const btnFonte = document.getElementById("btn-fonte");
const btnContraste = document.getElementById("btn-contraste");

btnFonte.addEventListener("click", () => {
    const ativo = document.body.classList.toggle("fonte-grande");
    btnFonte.setAttribute("aria-pressed", ativo);
});

btnContraste.addEventListener("click", () => {
    const ativo = document.body.classList.toggle("alto-contraste");
    btnContraste.setAttribute("aria-pressed", ativo);
});

// Modo treino
let idxTreino = 0;
let acertos = 0;
let totalResp = 0;

const treinoMsg = document.getElementById("treino-mensagem");
const treinoEtapa = document.getElementById("treino-etapa");
const treinoPlacar = document.getElementById("treino-placar");
const treinoFeedback = document.getElementById("treino-feedback");
const btnGolpe = document.getElementById("btn-treino-golpe");
const btnSegura = document.getElementById("btn-treino-segura");
const btnProx = document.getElementById("btn-treino-proxima");

function carregarTreino() {
    const c = CENARIOS_TREINO[idxTreino];
    treinoMsg.textContent = `“${c.mensagem}”`;
    treinoEtapa.textContent = `${idxTreino + 1} / ${CENARIOS_TREINO.length}`;
    treinoFeedback.className = "feedback-box oculto";
    btnGolpe.disabled = false;
    btnSegura.disabled = false;
    btnProx.classList.add("oculto");
}

function responderTreino(palpite) {
    const c = CENARIOS_TREINO[idxTreino];
    totalResp++;
    const ok = palpite === c.ehGolpe;
    if (ok) acertos++;
    treinoPlacar.textContent = `${acertos} acertos`;
    treinoFeedback.textContent = `${ok ? "Mandou bem!" : "Quase!"} ${c.motivo}`;
    treinoFeedback.className = `feedback-box ${ok ? "ok" : "err"}`;
    btnGolpe.disabled = true;
    btnSegura.disabled = true;
    btnProx.classList.remove("oculto");
}

btnGolpe.addEventListener("click", () => responderTreino(true));
btnSegura.addEventListener("click", () => responderTreino(false));
btnProx.addEventListener("click", () => {
    idxTreino = (idxTreino + 1) % CENARIOS_TREINO.length;
    carregarTreino();
});

renderTimer();
atualizarChecklist();
carregarTreino();