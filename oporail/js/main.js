// NAV MOBILE
function toggleMenu() {
  const m = document.getElementById('nav-mobile');
  if (m) m.classList.toggle('open');
}

// TEST DE MUESTRA
const sampleQuestions = [
  {
    q: "¿Qué significa la señal de vía libre en la circulación ferroviaria española?",
    opts: ["La vía está ocupada por otro tren", "El tren puede circular sin restricciones", "Reducir la velocidad a 30 km/h", "Parada obligatoria en la próxima estación"],
    correct: 1,
    exp: "La señal de vía libre (luz verde) indica que el tren puede circular sin restricciones de velocidad hasta la siguiente señal."
  },
  {
    q: "¿Cuál es la distancia mínima de seguridad entre trenes en vía única según la normativa española?",
    opts: ["El espacio de un bloque", "500 metros fijos", "1 kilómetro fijo", "La distancia de frenado más 200 metros"],
    correct: 0,
    exp: "En el sistema de bloqueo ferroviario español, la distancia mínima de seguridad equivale al espacio de un bloque, garantizando que solo un tren ocupe cada sección."
  },
  {
    q: "¿Qué acción debe tomar el maquinista al visualizar una señal de precaución?",
    opts: ["Detener el tren inmediatamente", "Continuar a velocidad normal", "Reducir la velocidad y estar preparado para detenerse", "Acelerar para superar la zona rápidamente"],
    correct: 2,
    exp: "Ante una señal de precaución el maquinista debe reducir la velocidad y quedar en disposición de detenerse antes de la siguiente señal."
  },
  {
    q: "¿Cuántos miembros componen la tripulación mínima obligatoria en un tren de viajeros de Renfe?",
    opts: ["Solo el maquinista", "Maquinista y un interventor", "Maquinista y dos agentes", "Al menos tres personas"],
    correct: 1,
    exp: "En los trenes de viajeros de Renfe la tripulación mínima obligatoria está formada por el maquinista y al menos un interventor o agente de tren."
  },
  {
    q: "¿Qué organismo en España gestiona la infraestructura ferroviaria de la red de alta velocidad?",
    opts: ["Renfe", "Adif", "Fomento", "Ministerio de Transportes directamente"],
    correct: 1,
    exp: "Adif (Administrador de Infraestructuras Ferroviarias) es el organismo público encargado de gestionar y mantener la infraestructura ferroviaria en España, incluida la red de alta velocidad."
  }
];

let currentQ = 0, testScore = 0;

function startTest() {
  currentQ = 0; testScore = 0;
  document.getElementById('test-start').style.display = 'none';
  document.getElementById('test-result').style.display = 'none';
  document.getElementById('test-body').style.display = 'block';
  renderQuestion();
}

function renderQuestion() {
  const q = sampleQuestions[currentQ];
  const letters = ['A','B','C','D'];
  const pct = (currentQ / sampleQuestions.length) * 100;
  document.getElementById('test-body').innerHTML = `
    <div class="test-progress-bar"><div class="test-progress-fill" style="width:${pct}%"></div></div>
    <div class="test-num">Pregunta ${currentQ + 1} de ${sampleQuestions.length}</div>
    <div class="test-question">${q.q}</div>
    <div class="test-options">
      ${q.opts.map((o,i) => `
        <button class="test-opt" onclick="selectOpt(this,${i},${q.correct})" data-idx="${i}">
          <span class="test-opt-letter">${letters[i]}</span>
          <span>${o}</span>
        </button>
      `).join('')}
    </div>
    <div class="test-explanation" id="exp">${q.exp}</div>
    <button class="btn-primary btn-test-next" id="btn-next" onclick="nextQ()">
      ${currentQ < sampleQuestions.length - 1 ? 'Siguiente →' : 'Ver resultado →'}
    </button>
  `;
}

function selectOpt(btn, idx, correct) {
  document.querySelectorAll('.test-opt').forEach(b => b.disabled = true);
  if (idx === correct) { btn.classList.add('correct'); testScore++; }
  else {
    btn.classList.add('wrong');
    document.querySelectorAll('.test-opt')[correct].classList.add('correct');
  }
  document.getElementById('exp').classList.add('show');
  document.getElementById('btn-next').classList.add('show');
}

function nextQ() {
  currentQ++;
  if (currentQ < sampleQuestions.length) { renderQuestion(); }
  else { showResult(); }
}

function showResult() {
  document.getElementById('test-body').style.display = 'none';
  const res = document.getElementById('test-result');
  res.style.display = 'block';
  const pct = Math.round((testScore / sampleQuestions.length) * 10);
  const msgs = [
    ['Sigue practicando', 'Repasa los conceptos básicos y vuelve a intentarlo.'],
    ['Vas mejorando', 'Buen esfuerzo, refuerza los temas que has fallado.'],
    ['Muy bien', 'Tienes buena base, sigue profundizando en el temario.'],
    ['Excelente', '¡Dominas el temario de muestra! Prueba los tests completos.']
  ];
  const tier = pct < 4 ? 0 : pct < 6 ? 1 : pct < 9 ? 2 : 3;
  res.innerHTML = `
    <div class="test-result">
      <div class="test-result-score">${pct}</div>
      <div class="test-result-label">sobre 10</div>
      <div class="test-result-title">${msgs[tier][0]}</div>
      <div class="test-result-sub">${msgs[tier][1]}</div>
      <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
        <button class="btn-primary" onclick="startTest()">Repetir test</button>
        <a href="oposiciones/index.html" class="btn-secondary" style="border-color:rgba(255,255,255,0.3);">Ver tests completos →</a>
      </div>
    </div>
  `;
}

// CTA FORM
function submitCTA() {
  const email = document.getElementById('cta-email')?.value.trim();
  const opo = document.getElementById('cta-opo')?.value;
  const msg = document.getElementById('cta-msg');
  if (!email || !email.includes('@')) { if(msg) msg.textContent = 'Introduce un correo válido.'; return; }
  if (!opo) { if(msg) msg.textContent = 'Selecciona una oposición.'; return; }
  if(msg) msg.textContent = '¡Gracias! Te enviamos la guía en breve.';
  if(document.getElementById('cta-email')) document.getElementById('cta-email').value = '';
}
