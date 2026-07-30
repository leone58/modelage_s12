/* ============================================================
   Aula DDL vs DML — lógica de navegação, console e quiz
   ============================================================ */

/* ---------- Navegação por pontos + barra de progresso ---------- */
const sections = Array.from(document.querySelectorAll(".slide"));
const dotsNav = document.getElementById("dotsNav");
const progressBar = document.getElementById("progressBar");

sections.forEach((sec, i) => {
  const btn = document.createElement("button");
  btn.setAttribute("aria-label", "Ir para: " + (sec.dataset.title || "seção " + (i + 1)));
  btn.title = sec.dataset.title || "";
  btn.addEventListener("click", () => sec.scrollIntoView({ behavior: "smooth" }));
  dotsNav.appendChild(btn);
});
const dots = Array.from(dotsNav.children);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const idx = sections.indexOf(entry.target);
        dots.forEach((d, i) => d.classList.toggle("active", i === idx));
        progressBar.style.width = ((idx + 1) / sections.length) * 100 + "%";
      }
    });
  },
  { threshold: 0.5 }
);
sections.forEach((s) => observer.observe(s));

// botões "ir para"
document.querySelectorAll("[data-goto]").forEach((b) => {
  b.addEventListener("click", () => {
    const target = document.getElementById("sec-" + b.dataset.goto);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

/* ============================================================
   CONSOLE SQL simulado
   ============================================================ */
let tabelaAlunos = [
  { id: 1, nome: "Ana", idade: 16 },
  { id: 2, nome: "Bruno", idade: 17 },
  { id: 3, nome: "Carla", idade: 16 },
];
let tabelasExtras = {}; // tabelas criadas via CREATE

const output = document.getElementById("consoleOutput");
const sqlInput = document.getElementById("sqlInput");
const runBtn = document.getElementById("runBtn");

function print(html, cls) {
  if (output.querySelector(".out-hint")) output.innerHTML = "";
  const div = document.createElement("div");
  div.className = "out-line " + (cls || "");
  div.innerHTML = html;
  output.appendChild(div);
  output.scrollTop = output.scrollHeight;
}

function renderTabela() {
  if (tabelaAlunos.length === 0) return '<span class="out-info">(tabela vazia)</span>';
  let t = '<table class="res-table"><thead><tr><th>id</th><th>nome</th><th>idade</th></tr></thead><tbody>';
  tabelaAlunos.forEach((r) => {
    t += `<tr><td>${r.id}</td><td>${r.nome}</td><td>${r.idade}</td></tr>`;
  });
  return t + "</tbody></table>";
}

function executar(raw) {
  const sql = raw.trim();
  if (!sql) return;
  print("sql&gt; " + escapeHtml(sql), "out-cmd");
  const lower = sql.toLowerCase();

  try {
    if (lower.startsWith("select")) {
      print('<span class="out-info">[DML] Consultando dados...</span>');
      print(renderTabela());
    } else if (lower.startsWith("insert")) {
      const m = sql.match(/values\s*\(([^)]+)\)/i);
      if (m) {
        const parts = m[1].split(",").map((p) => p.trim().replace(/^['"]|['"]$/g, ""));
        tabelaAlunos.push({
          id: parts[0] || tabelaAlunos.length + 1,
          nome: parts[1] || "Novo",
          idade: parts[2] || "-",
        });
        print('<span class="out-ok">[DML] ✔ 1 registro inserido.</span>');
        print(renderTabela());
      } else {
        print('<span class="out-err">Erro: use INSERT INTO alunos VALUES (id, \'nome\', idade);</span>');
      }
    } else if (lower.startsWith("update")) {
      const idMatch = sql.match(/where\s+id\s*=\s*(\d+)/i);
      const setMatch = sql.match(/set\s+(\w+)\s*=\s*'?([^'\s]+)'?/i);
      if (idMatch && setMatch) {
        const alvo = tabelaAlunos.find((r) => r.id == idMatch[1]);
        if (alvo) {
          alvo[setMatch[1]] = setMatch[2];
          print('<span class="out-ok">[DML] ✔ Registro atualizado.</span>');
        } else {
          print('<span class="out-info">Nenhum registro com esse id.</span>');
        }
        print(renderTabela());
      } else {
        print('<span class="out-err">Erro: use UPDATE alunos SET idade = 18 WHERE id = 1;</span>');
      }
    } else if (lower.startsWith("delete")) {
      const idMatch = sql.match(/where\s+id\s*=\s*(\d+)/i);
      if (idMatch) {
        const antes = tabelaAlunos.length;
        tabelaAlunos = tabelaAlunos.filter((r) => r.id != idMatch[1]);
        print(`<span class="out-ok">[DML] ✔ ${antes - tabelaAlunos.length} registro(s) removido(s).</span>`);
        print(renderTabela());
      } else {
        print('<span class="out-err">Erro: use DELETE FROM alunos WHERE id = 2; (cuidado sem WHERE apaga tudo!)</span>');
      }
    } else if (lower.startsWith("create table")) {
      const nome = (sql.match(/create table\s+(\w+)/i) || [])[1] || "nova";
      tabelasExtras[nome] = true;
      print(`<span class="out-info">[DDL] ✔ Tabela "${nome}" criada (a estrutura foi definida).</span>`);
    } else if (lower.startsWith("alter table")) {
      print('<span class="out-info">[DDL] ✔ Estrutura da tabela alterada.</span>');
    } else if (lower.startsWith("drop table")) {
      const nome = (sql.match(/drop table\s+(\w+)/i) || [])[1] || "";
      print(`<span class="out-info">[DDL] ✔ Tabela "${nome}" apagada por completo (estrutura + dados).</span>`);
    } else if (lower.startsWith("truncate")) {
      tabelaAlunos = [];
      print('<span class="out-info">[DDL] ✔ Tabela esvaziada — mas a estrutura continua existindo.</span>');
      print(renderTabela());
    } else {
      print('<span class="out-err">Comando não reconhecido. Tente SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, DROP ou TRUNCATE.</span>');
    }
  } catch (e) {
    print('<span class="out-err">Ops, algo deu errado na sintaxe. Revise o comando.</span>');
  }
}

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

runBtn.addEventListener("click", () => {
  executar(sqlInput.value);
  sqlInput.value = "";
  sqlInput.focus();
});
sqlInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.nativeEvent?.isComposing && e.keyCode !== 229) {
    executar(sqlInput.value);
    sqlInput.value = "";
  }
});
document.querySelectorAll(".pill").forEach((p) => {
  p.addEventListener("click", () => {
    sqlInput.value = p.dataset.sql;
    sqlInput.focus();
  });
});

/* ============================================================
   QUIZ
   ============================================================ */
const perguntas = [
  {
    tag: "Conceito",
    q: "Qual grupo de comandos serve para definir a ESTRUTURA do banco de dados?",
    code: null,
    opcoes: ["DML", "DDL", "DQL", "Nenhum dos dois"],
    correta: 1,
    exp: "DDL = Data Definition Language. É quem define a estrutura (tabelas, colunas, índices).",
  },
  {
    tag: "Comando",
    q: "O comando abaixo é DDL ou DML?",
    code: "CREATE TABLE clientes (id INT, nome VARCHAR(50));",
    opcoes: ["DDL", "DML"],
    correta: 0,
    exp: "CREATE cria a estrutura de uma tabela nova → é DDL.",
  },
  {
    tag: "Comando",
    q: "E este comando aqui, é DDL ou DML?",
    code: "INSERT INTO clientes VALUES (1, 'João');",
    opcoes: ["DDL", "DML"],
    correta: 1,
    exp: "INSERT coloca dados dentro da tabela → é DML.",
  },
  {
    tag: "Console",
    q: "Qual comando eu uso para APAGAR uma tabela inteira (estrutura + dados)?",
    code: null,
    opcoes: ["DELETE", "DROP", "REMOVE", "CLEAR"],
    correta: 1,
    exp: "DROP TABLE apaga a estrutura completa. DELETE só remove registros de dentro.",
  },
  {
    tag: "Pegadinha",
    q: "Qual a diferença entre DELETE e TRUNCATE?",
    code: null,
    opcoes: [
      "São exatamente iguais",
      "DELETE remove registros específicos; TRUNCATE esvazia tudo mas mantém a estrutura",
      "TRUNCATE apaga a tabela; DELETE cria a tabela",
      "Os dois apagam a estrutura da tabela",
    ],
    correta: 1,
    exp: "DELETE (DML) remove linhas escolhidas com WHERE. TRUNCATE (DDL) esvazia a tabela inteira, mas a estrutura fica de pé.",
  },
  {
    tag: "Comando",
    q: "Para MODIFICAR a estrutura de uma tabela já existente (ex: adicionar coluna), eu uso:",
    code: "____ TABLE clientes ADD email VARCHAR(80);",
    opcoes: ["UPDATE", "ALTER", "CHANGE", "MODIFY"],
    correta: 1,
    exp: "ALTER TABLE modifica a estrutura. UPDATE mexe nos DADOS, não na estrutura.",
  },
  {
    tag: "Aplicação",
    q: "Quero saber o nome de todos os alunos cadastrados. Qual comando uso?",
    code: null,
    opcoes: ["SELECT nome FROM alunos;", "CREATE nome FROM alunos;", "SHOW alunos;", "GET nome FROM alunos;"],
    correta: 0,
    exp: "SELECT (DML) é o comando de consulta/leitura de dados.",
  },
  {
    tag: "Fechamento",
    q: "Resumindo: se o comando muda O QUE TEM DENTRO da tabela, ele é...",
    code: null,
    opcoes: ["DDL", "DML"],
    correta: 1,
    exp: "Muda o conteúdo → DML. Muda a estrutura → DDL. Guarde essa!",
  },
];

let atual = 0;
let acertos = 0;
const quizCard = document.getElementById("quizCard");
const quizCount = document.getElementById("quizCount");
const quizScore = document.getElementById("quizScore");
const quizResult = document.getElementById("quizResult");
const quizEl = document.getElementById("quiz");

function mostrarPergunta() {
  const p = perguntas[atual];
  quizCount.textContent = `Pergunta ${atual + 1} de ${perguntas.length}`;
  quizScore.textContent = `Acertos: ${acertos}`;

  let html = `<span class="quiz-tag">${p.tag}</span>`;
  html += `<div class="quiz-question">${p.q}</div>`;
  if (p.code) html += `<div class="quiz-code">${escapeHtml(p.code)}</div>`;
  html += `<div class="quiz-options">`;
  p.opcoes.forEach((op, i) => {
    html += `<button class="quiz-opt" data-i="${i}">${op}</button>`;
  });
  html += `</div>`;
  html += `<div class="quiz-feedback" id="feedback"></div>`;
  quizCard.innerHTML = html;

  quizCard.querySelectorAll(".quiz-opt").forEach((btn) => {
    btn.addEventListener("click", () => responder(parseInt(btn.dataset.i), btn));
  });
}

function responder(escolha, btnEl) {
  const p = perguntas[atual];
  const botoes = quizCard.querySelectorAll(".quiz-opt");
  botoes.forEach((b) => (b.disabled = true));
  const feedback = document.getElementById("feedback");

  if (escolha === p.correta) {
    acertos++;
    btnEl.classList.add("correct");
    feedback.className = "quiz-feedback ok show";
    feedback.innerHTML = "✅ <strong>Isso aí!</strong> " + p.exp;
  } else {
    btnEl.classList.add("wrong");
    botoes[p.correta].classList.add("correct");
    feedback.className = "quiz-feedback no show";
    feedback.innerHTML = "❌ <strong>Quase!</strong> " + p.exp;
  }
  quizScore.textContent = `Acertos: ${acertos}`;

  const next = document.createElement("button");
  next.className = "btn-primary quiz-next";
  next.textContent = atual < perguntas.length - 1 ? "Próxima →" : "Ver resultado 🏁";
  next.addEventListener("click", proxima);
  feedback.appendChild(document.createElement("br"));
  quizCard.appendChild(next);
}

function proxima() {
  atual++;
  if (atual < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  quizEl.style.display = "none";
  quizResult.hidden = false;
  const pct = Math.round((acertos / perguntas.length) * 100);
  document.getElementById("resultScore").textContent = `${acertos}/${perguntas.length}`;
  let titulo, texto;
  if (pct === 100) {
    titulo = "Mandou muito bem! 🏆";
    texto = "Gabaritou! Você entendeu a diferença entre DDL e DML de verdade.";
  } else if (pct >= 60) {
    titulo = "Muito bom! 👏";
    texto = "Você pegou a ideia principal. Só revisar os detalhes das pegadinhas.";
  } else {
    titulo = "Bora revisar juntos 💪";
    texto = "Sem estresse — a gente volta nos exemplos e faz de novo.";
  }
  document.getElementById("resultTitle").textContent = titulo;
  document.getElementById("resultText").textContent = texto;
}

document.getElementById("restartBtn").addEventListener("click", () => {
  atual = 0;
  acertos = 0;
  quizResult.hidden = true;
  quizEl.style.display = "block";
  mostrarPergunta();
});

mostrarPergunta();
