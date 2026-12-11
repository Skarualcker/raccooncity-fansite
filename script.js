// Futchê Manager — site

// ---------- cabeçalho muda ao rolar ----------
const topo = document.getElementById("topo");
const marcarTopo = () => topo.classList.toggle("rolou", window.scrollY > 40);
window.addEventListener("scroll", marcarTopo, { passive: true });
marcarTopo();

// ---------- placar com narração (frases do narrador gaúcho do jogo) ----------
const lances = [
  { min: 0,  txt: "Rola a bola na cancha do Estrela D'Alva! Começa a peleia, tchê!" },
  { min: 9,  txt: "O camisa 10 dá um drible desmoralizante, mas se enrola na hora do cruzamento. Bah!" },
  { min: 17, txt: "Bah, que frio de renguear cusco aqui no Estrela D'Alva!" },
  { min: 23, txt: "Sai na cara do gol... mas a bandeira sobe. Bah, impedido!" },
  { min: 31, txt: "Capaz! Na trave! O centroavante quase faz!" },
  { min: 38, txt: "BAH, É GOOOOL! Do Xavante! Limpou o zagueiro e bateu cruzado!", gol: "fora" },
  { min: 45, txt: "Fim do primeiro tempo. Os times vão pro vestiário." },
  { min: 52, txt: "Bah, segundo tempo autorizado! Agora é tudo ou nada." },
  { min: 61, txt: "Jogo pegado, tchê! Ninguém dá moleza." },
  { min: 70, txt: "Barbaridade! Soltou uma bomba de fora da área! É do Guarany!", gol: "casa" },
  { min: 78, txt: "A torcida pede raça! \"Vamo, tchê!\"" },
  { min: 86, txt: "Bah, que nervoso nesses minutos finais!" },
  { min: 90, txt: "Apita o árbitro! Tudo igual em Bagé. Um ponto pra cada lado." },
];
const elNarr = document.getElementById("narracao");
const elRel = document.getElementById("relogio");
const elCasa = document.getElementById("golsCasa");
const elFora = document.getElementById("golsFora");
let iLance = 0, gCasa = 0, gFora = 0, digitando = null;

function digitar(texto, gol) {
  clearInterval(digitando);
  elNarr.textContent = "";
  elNarr.classList.toggle("gol", !!gol);
  let i = 0;
  digitando = setInterval(() => {
    elNarr.textContent = texto.slice(0, ++i);
    if (i >= texto.length) clearInterval(digitando);
  }, 28);
}
function proximoLance() {
  const l = lances[iLance];
  elRel.textContent = l.min === 90 ? "Fim" : l.min + "'";
  if (l.gol) {
    const el = l.gol === "casa" ? elCasa : elFora;
    if (l.gol === "casa") gCasa++; else gFora++;
    el.textContent = l.gol === "casa" ? gCasa : gFora;
    el.classList.remove("marcou"); void el.offsetWidth; el.classList.add("marcou");
  }
  digitar(l.txt, l.gol);
  iLance++;
  if (iLance >= lances.length) {
    setTimeout(() => { iLance = 0; gCasa = gFora = 0; elCasa.textContent = elFora.textContent = "0"; proximoLance(); }, 6000);
  } else setTimeout(proximoLance, 4200);
}
proximoLance();

// ---------- rádio: frases do narrador ----------
const frases = [
  "Bah, tá valendo! Te aprochega que o jogo vai começar!",
  "Barbaridade! Foi um baile!",
  "Bah, que falta! Botou a bola onde a coruja dorme!",
  "Que defesa, tchê! Tirou com a ponta dos dedos!",
  "Bah, no travessão! O chute tirou tinta do poste!",
  "O guri pede a bola e organiza o time. O guri é cuera!",
  "Tentou o lençol e a bola sobrou pro adversário. Capaz que ia dar certo!",
  "Reclama de falta, mas o árbitro manda seguir. \"Levanta, tchê!\"",
  "Balançou a rede... mas o VAR chama. Bah, anulado! A indiada não acredita.",
  "Suada, mas é nossa, tchê!",
];
const elFrase = document.getElementById("fraseRadio");
const elPontos = document.getElementById("pontosRadio");
let iFrase = 0, timerFrase;
frases.forEach((_, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", "Frase " + (i + 1));
  b.addEventListener("click", () => mostrarFrase(i));
  elPontos.appendChild(b);
});
function mostrarFrase(i) {
  iFrase = i;
  elFrase.classList.add("troca");
  setTimeout(() => { elFrase.textContent = "“" + frases[i] + "”"; elFrase.classList.remove("troca"); }, 350);
  [...elPontos.children].forEach((b, k) => b.classList.toggle("ativo", k === i));
  clearTimeout(timerFrase);
  timerFrase = setTimeout(() => mostrarFrase((iFrase + 1) % frases.length), 5000);
}
mostrarFrase(0);

// ---------- elementos surgem ao rolar ----------
const surgir = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visivel"); surgir.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".clube, .recurso, .galeria figure, .radio, .baixar-caixa").forEach((el, i) => {
  el.classList.add("surge");
  el.style.transitionDelay = (i % 4) * 80 + "ms";
  surgir.observe(el);
});

// ---------- galeria com lightbox ----------
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
const lbLeg = lb.querySelector(".legenda");
document.querySelectorAll(".galeria figure").forEach((f) => {
  f.addEventListener("click", () => {
    lbImg.src = f.dataset.img;
    lbImg.alt = f.querySelector("img").alt;
    lbLeg.textContent = f.querySelector("figcaption").textContent;
    lb.classList.add("aberta");
    lb.setAttribute("aria-hidden", "false");
  });
});
function fecharLb() { lb.classList.remove("aberta"); lb.setAttribute("aria-hidden", "true"); }
lb.addEventListener("click", (e) => { if (e.target !== lbImg) fecharLb(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharLb(); });
