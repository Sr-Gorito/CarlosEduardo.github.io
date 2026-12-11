// ======================================================
// DADOS DO CASAMENTO
// ======================================================

const CONFIG = {
  noivo: "Carlos", // Nome do noivo.
  noiva: "Larissa", // Nome da noiva.
  data: "2027-06-12T17:00:00-03:00", // Dia e horário do casamento.
  cidade: "Toledo - PR", // Cidade do casamento.
  traje: "Esporte fino", // Roupa sugerida aos convidados.
  prazoRSVP: "2027-07-29", // Último dia para confirmar presença.
  whatsapp: "4598149840", // Número que recebe as mensagens.
  cerimonia: {
    hora: "17h00",
    local: "Paroquia Menino Deus",
    endereco: "Rua Porto União, 901, Jardim Porto Alegre, Toledo",
    mapsPlaceId: "ChIJ7RUDKDq-85QRckzqEum8C8k"
  },
  recepcao: {
    hora: "18h30",
    local: "Filezão",
    endereco: "R. Santos Dumont, 1595, Centro, Toledo",
    mapsPlaceId: "ChIJ3SGuVomV85QRVkDMaWNAsZc"
  },
  pix: {
    chave: "103.518.059-66",
    titular: "Carlos",
    banco: "Inter"
  },
  // Esta lista guarda os presentes e seus valores. Tenho que alterar com links de produtos e etc (só dps do chá de panela/casa nova)
  presentes: [
    { categoria: "casa", nome: "Jogo de cama", descricao: "Lençóis para a cama.", valor: 300 },
    { categoria: "casa", nome: "Conjunto de Copos", descricao: "Para bebermos, totalmente necessário.", valor: 250 },
    { categoria: "casa", nome: "Cafeteira", descricao: "O café de todas as manhãs.", valor: 350 },
    { categoria: "casa", nome: "Jogo de panelas", descricao: "Para os primeiros jantares em casa.", valor: 780 },
    { categoria: "casa", nome: "Air fryer", descricao: "De lei.", valor: 1750 },
    { categoria: "casa", nome: "Robô aspirador", descricao: "Sonho de consumo do noivo.", valor: 6000 },
    { categoria: "casa", nome: "Lava-louças", descricao: "Sonho de consumo da noiva.", valor: 9000 }
  ]
};

// ======================================================
// FUNÇÕES E AÇÕES DO SITE
// ======================================================

// Atalho para encontrar um elemento pelo seu ID.
function pegar(id) {
  return document.getElementById(id);
}

// Coloca os dados do casamento nos lugares certos do HTML.
function preencherDados() {
  const casal = CONFIG.noivo + " & " + CONFIG.noiva;
  const data = new Date(CONFIG.data);
  const dataLonga = data.toLocaleDateString("pt-BR", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
  const dataCurta = data.toLocaleDateString("pt-BR");

  // Cada nome que corresponde a um espaço do HTML.
  const dados = {
    noivo: CONFIG.noivo,
    noiva: CONFIG.noiva,
    casal: casal,
    inicialNoivo: CONFIG.noivo.charAt(0),
    inicialNoiva: CONFIG.noiva.charAt(0),
    dataLonga: dataLonga,
    dataCurta: dataCurta,
    cidade: CONFIG.cidade,
    traje: CONFIG.traje,
    prazo: new Date(CONFIG.prazoRSVP + "T12:00:00").toLocaleDateString("pt-BR"),
    whatsapp: CONFIG.whatsapp,
    "cerimonia.hora": CONFIG.cerimonia.hora,
    "cerimonia.local": CONFIG.cerimonia.local,
    "cerimonia.endereco": CONFIG.cerimonia.endereco,
    "recepcao.hora": CONFIG.recepcao.hora,
    "recepcao.local": CONFIG.recepcao.local,
    "recepcao.endereco": CONFIG.recepcao.endereco,
    pixChave: CONFIG.pix.chave,
    pixTitular: CONFIG.pix.titular,
    pixBanco: CONFIG.pix.banco
  };

  // Procura no HTML os locais que precisam receber cada informação.
  document.querySelectorAll("[data-bind]").forEach(function(elemento) {
    const nomeDoDado = elemento.getAttribute("data-bind");
    elemento.textContent = dados[nomeDoDado] || "";
  });

  // Monta os links que abrem os locais no Google Maps.
  pegar("map-cerimonia").href = criarLinkMapa(CONFIG.cerimonia);
  pegar("map-recepcao").href = criarLinkMapa(CONFIG.recepcao);
}

// Cria um endereço de pesquisa do Google Maps para cada local. (Feito/Ajuda com IA)
function criarLinkMapa(local) {
  const endereco = encodeURIComponent(local.local + ", " + local.endereco);
  return "https://www.google.com/maps/search/?api=1&query=" + endereco +
    "&query_place_id=" + local.mapsPlaceId;
}

// Atualiza os números que mostram quanto falta para o casamento. (Feito/Ajuda com IA)
function atualizarContagem() {
  const agora = new Date().getTime();
  const dataCasamento = new Date(CONFIG.data).getTime();
  const falta = dataCasamento - agora;

  if (falta <= 0) {
    pegar("countdown").hidden = true;
    pegar("cd-done").hidden = false;
    return;
  }

  const segundos = Math.floor(falta / 1000);
  pegar("cd-d").textContent = Math.floor(segundos / 86400);
  pegar("cd-h").textContent = String(Math.floor((segundos % 86400) / 3600)).padStart(2, "0");
  pegar("cd-m").textContent = String(Math.floor((segundos % 3600) / 60)).padStart(2, "0");
  pegar("cd-s").textContent = String(segundos % 60).padStart(2, "0");
}

// Mostra a lista de presentes que está guardada no começo deste arquivo.
function mostrarPresentes() {
  const lista = pegar("gifts");

  CONFIG.presentes.forEach(function(presente, indice) {
    const item = document.createElement("li");
    item.className = "gift";
    item.setAttribute("data-cat", presente.categoria);

    // Copia o cartão que está montado no HTML.
    const modelo = pegar("gift-template").content.cloneNode(true);
    const cartao = modelo.querySelector(".gift");
    cartao.setAttribute("data-cat", presente.categoria);
    cartao.querySelector(".gift-name").textContent = presente.nome;
    cartao.querySelector(".gift-desc").textContent = presente.descricao;
    cartao.querySelector(".price").textContent = formatarDinheiro(presente.valor);
    cartao.querySelector("[data-gift]").setAttribute("data-gift", indice);
    lista.appendChild(modelo);
  });
}

// Mostra um valor no formato usado no Brasil.  (Feito/Ajuda com IA)
function formatarDinheiro(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Abre a janela com os detalhes do presente escolhido. (Mudar com os links)
function abrirPresente(presente) {
  presenteAtual = presente;
  pegar("dlg-cat").textContent = presente ? "Casa nova" : "Valor livre";
  pegar("dlg-title").textContent = presente ? presente.nome : "Um presente do seu jeito";
  pegar("dlg-amount").hidden = !presente;
  pegar("dlg-amount-free").hidden = !!presente;

  if (presente) {
    pegar("dlg-amount").textContent = formatarDinheiro(presente.valor);
  }

  pegar("dlg-nome-err").hidden = true;
  atualizarPix();
  atualizarMensagemPresente();

  // Abre a janela de presente.
  pegar("gift-dlg").showModal();
}

// Guarda qual presente foi escolhido.
let presenteAtual = null;

// Transforma o valor digitado em um número.
function pegarValorPresente() {
  if (presenteAtual) return presenteAtual.valor;

  let valor = pegar("dlg-valor").value.replace(",", ".");
  valor = Number(valor);
  return valor > 0 ? valor : 0;
}

// Atualiza o texto que será enviado aos noivos pelo WhatsApp (Feito/Ajuda com IA).
function atualizarMensagemPresente() {
  const valor = pegarValorPresente();
  const nomePresente = presenteAtual ? presenteAtual.nome : "um presente";
  const nomePessoa = pegar("dlg-nome").value;
  const recado = pegar("dlg-msg").value;

  let mensagem = "Olá, " + CONFIG.noivo + " e " + CONFIG.noiva +
    "! Enviei pelo Pix: " + nomePresente + " (" + formatarDinheiro(valor) + ").";

  if (recado) mensagem += "\n\n" + recado;
  mensagem += "\n\nCom carinho, " + (nomePessoa || "convidado");

  pegar("dlg-wa").href = linkWhatsApp(mensagem);
}

// Cria o link para abrir o WhatsApp com uma mensagem pronta (Site: https://api.chatpro.com.br/gerador-de-links) (Feito/Ajuda com IA).
function linkWhatsApp(mensagem) {
  const numero = CONFIG.whatsapp.replace(/\D/g, "");
  return "https://wa.me/55" + numero + "?text=" + encodeURIComponent(mensagem);
}

// Copia um texto para que a pessoa possa colá-lo em outro lugar (Feito/Ajuda com IA).
function copiarTexto(texto, botao) {
  navigator.clipboard.writeText(texto).then(function() {
    const textoAntigo = botao.textContent;
    botao.textContent = "Copiado!";
    setTimeout(function() {
      botao.textContent = textoAntigo;
    }, 1500);
  }).catch(function() {
    alert("Não foi possível copiar. Selecione e copie o texto manualmente.");
  });
}

// ======================================================
// PIX E QR CODE
// ======================================================

// Feito 100% por IA: esta função monta partes do código Pix seguindo o padrão
// usado pelos bancos. Ela recebe um número e um texto e junta os dois
// com o tamanho correto para que o aplicativo do banco consiga ler.
function campoPix(numero, texto) {
  return numero + String(texto.length).padStart(2, "0") + texto;
}

// Feito por IA: esta função calcula um código de conferência (CRC16).
// Ele ajuda o banco a perceber se o código Pix foi alterado ou está errado.
function calcularCRC(texto) {
  let resultado = 0xFFFF;

  for (let i = 0; i < texto.length; i++) {
    resultado = resultado ^ (texto.charCodeAt(i) << 8);

    for (let j = 0; j < 8; j++) {
      if (resultado & 0x8000) {
        resultado = (resultado << 1) ^ 0x1021;
      } else {
        resultado = resultado << 1;
      }
      resultado = resultado & 0xFFFF;
    }
  }

  return resultado.toString(16).toUpperCase().padStart(4, "0");
}

// Feito 100% por IA: junta os dados no formato BR Code, que é o padrão
// utilizado para gerar um Pix copia e cola.
function criarCodigoPix(valor) {
  const chave = campoPix("01", CONFIG.pix.chave.trim());
  const conta = campoPix("00", "br.gov.bcb.pix") + chave;
  let codigo = campoPix("00", "01") + campoPix("26", conta) +
    campoPix("52", "0000") + campoPix("53", "986");

  if (valor > 0) {
    codigo += campoPix("54", valor.toFixed(2));
  }

  codigo += campoPix("58", "BR") +
    campoPix("59", CONFIG.pix.titular.toUpperCase().slice(0, 25)) +
    campoPix("60", "BRASIL") +
    campoPix("62", campoPix("05", "***")) + "6304";

  return codigo + calcularCRC(codigo);
}

// Feito 100% por IA: Atualiza o QR Code e o código Pix quando o valor muda.
function atualizarPix() {
  const codigo = criarCodigoPix(pegarValorPresente());
  const caixaQR = pegar("dlg-qr");

  // Feito 100% por IA: usamos uma biblioteca pronta para transformar o código
  // Pix em uma imagem QR Code, que pode ser lida pela câmera do celular.
  if (typeof window.qrcode === "function") {
    const qr = window.qrcode(0, "M");
    qr.addData(codigo);
    qr.make();
    caixaQR.innerHTML = qr.createSvgTag();
    caixaQR.hidden = false;
  }

  pegar("dlg-copia-cola").onclick = function() {
    copiarTexto(codigo, this);
  };
}

// ======================================================
// CONFIRMAÇÃO DE PRESENÇA
// ======================================================

// Confere se o nome e a resposta foram preenchidos e prepara a mensagem.
function confirmarPresenca(evento) {
  evento.preventDefault();

  const nome = pegar("r-nome").value.trim();
  const escolha = document.querySelector('input[name="presenca"]:checked');
  const recado = pegar("r-msg").value.trim();

  pegar("r-nome-err").hidden = nome !== "";
  pegar("r-pres-err").hidden = escolha !== null;

  if (!nome || !escolha) return;

  let mensagem = "Olá, " + CONFIG.noivo + " e " + CONFIG.noiva +
    "! Aqui é " + nome + ". ";

  if (escolha.value === "sim") {
    mensagem += "Confirmo minha presença no casamento!";
  } else {
    mensagem += "Infelizmente não poderei comparecer. Desejo muitas felicidades!";
  }

  if (recado) mensagem += "\nRecado: " + recado;

  pegar("rsvp-preview").textContent = mensagem;
  pegar("rsvp-wa").href = linkWhatsApp(mensagem);
  pegar("done-title").textContent = "Agora envie sua resposta pelo WhatsApp";
  pegar("rsvp").hidden = true;
  pegar("rsvp-done").hidden = false;
}

// ======================================================
// INICIALIZAÇÃO: liga as funções aos botões da página.
// ======================================================

preencherDados();
mostrarPresentes();
atualizarContagem();
setInterval(atualizarContagem, 1000);

// Quando clicar em um presente, abre a janela dele.
pegar("gifts").addEventListener("click", function(evento) {
  const botao = evento.target.closest("[data-gift]");
  if (botao) abrirPresente(CONFIG.presentes[Number(botao.dataset.gift)]);
});

// Botão para presentear com qualquer valor.
pegar("free-btn").addEventListener("click", function() {
  abrirPresente(null);
});

// Fecha a janela de presentes.
pegar("dlg-close").addEventListener("click", function() {
  pegar("gift-dlg").close();
});

// Atualiza o Pix e a mensagem quando o valor ou os textos mudarem.
pegar("dlg-valor").addEventListener("input", function() {
  atualizarPix();
  atualizarMensagemPresente();
});
pegar("dlg-nome").addEventListener("input", atualizarMensagemPresente);
pegar("dlg-msg").addEventListener("input", atualizarMensagemPresente);

// Só abre o WhatsApp se o nome da pessoa estiver preenchido.
pegar("dlg-wa").addEventListener("click", function(evento) {
  if (!pegar("dlg-nome").value.trim()) {
    evento.preventDefault();
    pegar("dlg-nome-err").hidden = false;
  }
});

// Copia a chave Pix. (Feito/Ajuda com IA)
document.querySelectorAll('[data-copy="chave"]').forEach(function(botao) {
  botao.addEventListener("click", function() {
    copiarTexto(CONFIG.pix.chave, botao);
  });
});

// Filtra os presentes por categoria.
document.querySelectorAll(".chip").forEach(function(botao) {
  botao.addEventListener("click", function() {
    const filtro = botao.dataset.filter;
    document.querySelectorAll(".chip").forEach(function(outro) {
      outro.setAttribute("aria-pressed", outro === botao);
    });
    document.querySelectorAll(".gift").forEach(function(item) {
      item.hidden = filtro !== "todos" && item.dataset.cat !== filtro;
    });
  });
});

// Liga o formulário de confirmação.
pegar("rsvp").addEventListener("submit", confirmarPresenca);

// Copia a mensagem de confirmação.
pegar("rsvp-copy").addEventListener("click", function() {
  copiarTexto(pegar("rsvp-preview").textContent, this);
});

// Permite voltar e corrigir a confirmação. (Feito/Ajuda com IA. NÃO ALTERAR, A IA BUGOU MUITO PARA FAZER FUNCIONAR)
pegar("rsvp-edit").addEventListener("click", function() {
  pegar("rsvp-done").hidden = true;
  pegar("rsvp").hidden = false;
});
