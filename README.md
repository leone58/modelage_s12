# 🗂️ Aula: Diferença entre DDL e DML (Semana 12)

Site interativo em **HTML, CSS e JavaScript puro** para você dar uma aula de **150 minutos** sobre a diferença entre os comandos **DDL** e **DML** em banco de dados.

## ▶️ Como abrir o site
Basta abrir o arquivo `index.html` no navegador (clique duas vezes nele). Não precisa instalar nada.

O site tem 8 telas: Capa → Analogia → DDL → DML → Comparação → Console interativo → Quiz → Encerramento. Você desce a página com o scroll ou clicando nos pontinhos do lado direito.

---

# 🎤 ROTEIRO DA AULA (o que VOCÊ vai falar)

> Este roteiro é o seu "colinha". Leia com calma, no seu ritmo. Você **não precisa decorar nada** — é só seguir a ordem das telas do site e falar o que está aqui. Onde tiver 🗣️ é fala sua, onde tiver ❓ é pergunta pra turma, e 👉 é uma ação (mudar de tela, clicar em algo).

## ⏱️ Como dividir os 150 minutos (sugestão)
| Momento | Tempo | Tela |
|---|---|---|
| Abertura e boas-vindas | 10 min | Capa |
| Analogia da estante | 20 min | Analogia |
| Explicando DDL | 25 min | DDL |
| Explicando DML | 25 min | DML |
| Comparação lado a lado | 15 min | Comparação |
| Console interativo (mão na massa) | 25 min | Console |
| Quiz com a turma | 25 min | Quiz |
| Encerramento e dúvidas | 5 min | Encerramento |

---

## 1️⃣ ABERTURA (Tela: Capa) — ~10 min

🗣️ *"Bom dia, pessoal! Tudo certo com vocês? Se acomodem aí que hoje a aula vai ser diferente — em vez de só slide, a gente vai mexer num site, testar comandos de verdade e ainda tem um quiz no final pra ver quem tava ligado."*

🗣️ *"Hoje o assunto é banco de dados. Mais especificamente, a diferença entre dois grupos de comandos: **DDL** e **DML**. Parece nome complicado, mas eu prometo que em 5 minutos vocês vão entender melhor que muita gente que já trabalha com isso."*

❓ Pergunta pra quebrar o gelo: *"Deixa eu perguntar uma coisa: alguém aqui já usou algum aplicativo hoje? Instagram, WhatsApp, jogo... qualquer um. Levanta a mão."*

🗣️ (depois que levantarem) *"Pois é. TODO aplicativo que vocês usam guarda informação em algum lugar: suas mensagens, seus posts, seus contatos. Esse 'lugar' é o **banco de dados**. E pra conversar com esse banco, a gente usa uma linguagem chamada **SQL**. É disso que a aula trata hoje."*

👉 Aponte pro terminal na tela e leia o exemplo em voz alta:
🗣️ *"Olha esse código aqui. A primeira parte CRIA uma tabela chamada 'alunos' — isso é DDL. A segunda parte COLOCA um dado dentro dela — isso é DML. Guardem essas duas palavrinhas: DDL cria, DML usa. Vamo entender isso direitinho."*

👉 Clique em **"Começar a aula"**.

---

## 2️⃣ A ANALOGIA DA ESTANTE (Tela: Analogia) — ~20 min

🗣️ *"Antes de ver qualquer comando, quero que vocês pensem numa estante de livros. Fecha o olho não, mas imagina aí."*

👉 Aponte para o card da esquerda (🏗️ Construir a estante):
🗣️ *"Situação 1: você vai MONTAR a estante. Definir o tamanho, quantas prateleiras vai ter, o formato. Você tá mexendo na **estrutura**, no 'esqueleto' da coisa. No banco de dados, mexer na estrutura é o que a gente chama de **DDL**."*

👉 Aponte para o card da direita (📚 Guardar os livros):
🗣️ *"Situação 2: a estante já tá pronta. Agora você só coloca livros, tira livros, troca de lugar. A estante continua a mesma — muda só o que tem DENTRO dela. Mexer no conteúdo é o que a gente chama de **DML**."*

❓ Pergunta pra turma: *"Então me responde: trocar um livro de lugar muda a estante em si? Não né? A estante é a mesma. Isso é DML. Agora, se eu SERRAR a estante e adicionar uma prateleira nova... aí eu mudei a estrutura. Isso é...?"* (espere responderem: **DDL**)

🗣️ *"Perfeito. Essa é a ideia central da aula inteira, tá na tela em azul: **DDL define a estrutura, DML mexe nos dados.** Se vocês saírem daqui só com isso, já valeu a aula."*

---

## 3️⃣ DDL — DATA DEFINITION LANGUAGE (Tela: DDL) — ~25 min

🗣️ *"Vamo destrinchar o primeiro grupo. DDL significa **Data Definition Language** — Linguagem de Definição de Dados. 'Definição' é a palavra-chave: ela DEFINE como o banco vai ser."*

👉 Aponte para os 4 comandos na tela, um por um:

🗣️ *"**CREATE** — 'criar'. É o comando pra criar coisas novas: uma tabela, um banco inteiro, um índice."*

🗣️ *"**ALTER** — 'alterar'. Serve pra mudar algo que já existe. Ex: minha tabela de alunos não tinha a coluna 'telefone', com ALTER eu adiciono."*

🗣️ *"**DROP** — 'derrubar/apagar'. Cuidado com esse! Ele apaga a estrutura INTEIRA. Se eu der DROP na tabela de alunos, ela some — estrutura e dados, tudo."*

🗣️ *"**TRUNCATE** — esse é meio traiçoeiro. Ele ESVAZIA a tabela (tira todos os dados), mas mantém a estrutura de pé. É como esvaziar a estante sem desmontá-la."*

👉 Leia o exemplo de código na tela:
🗣️ *"Olha aqui: CREATE TABLE produtos cria a tabela com as colunas id, nome e preço. Depois, ALTER TABLE adiciona a coluna 'estoque'. E o DROP TABLE lá embaixo apagaria tudo. Percebam: nenhum desses comandos coloca produto de verdade lá dentro — eles só mexem na estrutura."*

❓ Pergunta: *"Então, se eu quero criar uma tabela nova pra guardar as notas da turma, qual comando eu uso?"* (resposta esperada: **CREATE**)

---

## 4️⃣ DML — DATA MANIPULATION LANGUAGE (Tela: DML) — ~25 min

🗣️ *"Agora o outro grupo: DML, **Data Manipulation Language** — Linguagem de Manipulação de Dados. Repara na palavra 'Manipulação': aqui a gente mexe nos DADOS, não na estrutura. A tabela já existe; a gente só usa ela."*

👉 Aponte para os 4 comandos:

🗣️ *"**INSERT** — 'inserir'. Adiciona um registro novo. Ex: cadastrar um aluno novo na tabela."*

🗣️ *"**SELECT** — esse é o mais usado de todos! Serve pra CONSULTAR, pra ler os dados. Toda vez que você abre o Instagram e ele mostra seus posts, por trás rolou um SELECT buscando eles."*

🗣️ *"**UPDATE** — 'atualizar'. Muda um dado que já existe. Ex: o aluno fez aniversário, atualizo a idade dele."*

🗣️ *"**DELETE** — 'deletar'. Remove um registro específico. Diferente do DROP, aqui a tabela continua existindo — some só a linha que eu escolhi."*

👉 Leia o exemplo:
🗣️ *"Vejam: INSERT coloca um teclado na tabela. SELECT lê os nomes e preços. UPDATE muda o preço. DELETE tira o produto. A estrutura da tabela nunca mudou — só os dados de dentro. Isso é DML puro."*

⚠️ Alerta importante (fala isso com ênfase):
🗣️ *"Olho vivo naquele **WHERE**. Ele diz PARA QUAL registro o comando vale. Se você der um DELETE ou UPDATE SEM o WHERE, você mexe em TODOS os registros de uma vez. Já vi gente apagar um banco inteiro por esquecer o WHERE. Anotem isso."*

❓ Pergunta: *"Pra mostrar na tela a lista de todos os alunos, qual comando eu uso?"* (resposta: **SELECT**)

---

## 5️⃣ COMPARAÇÃO LADO A LADO (Tela: Comparação) — ~15 min

🗣️ *"Agora que vocês viram os dois, vamo botar lado a lado. Essa tabela aqui é o resumo que salva na hora da prova."*

👉 Percorra as linhas da tabela com o dedo/cursor:
🗣️ *"DDL mexe na estrutura, DML mexe nos dados. DDL são os comandos CREATE, ALTER, DROP, TRUNCATE. DML são INSERT, SELECT, UPDATE, DELETE. DDL é como montar a estante, DML é guardar os livros. E olha o detalhe da frequência: DDL a gente usa poucas vezes, geralmente quando o sistema tá sendo construído. DML a gente usa o tempo todo, no dia a dia."*

👉 Aponte para a dica de ouro no fim:
🗣️ *"Guardem esse truque pra nunca mais errar: se o comando muda COMO a tabela é, é DDL. Se muda O QUE TEM DENTRO dela, é DML. Simples assim."*

❓ Rodada rápida de perguntas (peça pra responderem em voz alta 'DDL ou DML'):
- *"CREATE?"* → DDL
- *"INSERT?"* → DML
- *"DROP?"* → DDL
- *"SELECT?"* → DML
- *"ALTER?"* → DDL
- *"UPDATE?"* → DML

🗣️ *"Isso! Tão ficando feras."*

---

## 6️⃣ CONSOLE INTERATIVO — MÃO NA MASSA (Tela: Console) — ~25 min

🗣️ *"Agora vem a parte legal. Isso aqui é um console de SQL que eu vou digitar comandos e vocês vão ver o resultado na hora. Já tem uma tabela de alunos com 3 pessoas cadastradas."*

👉 Clique no botão **"SELECT * FROM alunos;"** e depois em **Executar**:
🗣️ *"Comecei com um SELECT. Olha, ele mostrou a tabela com Ana, Bruno e Carla. Isso é DML — só consultei, não mudei nada."*

👉 Clique em **"INSERT novo aluno"** e Executar:
🗣️ *"Agora um INSERT. Apareceu a Maria na tabela! Adicionei um dado novo. DML de novo."*

👉 Clique em **"UPDATE idade"** e Executar:
🗣️ *"UPDATE: mudei a idade de um aluno. A tabela é a mesma, só o dado mudou."*

👉 Clique em **"DELETE aluno"** e Executar:
🗣️ *"DELETE: sumiu um aluno. Mas repara: a tabela CONTINUA existindo, com as colunas todas. Só a linha sumiu."*

👉 Clique em **"CREATE TABLE"** e Executar:
🗣️ *"Agora um DDL: CREATE TABLE. Olha a mensagem — 'estrutura foi definida'. Eu criei uma tabela nova. Isso é DDL."*

💡 Sugestão de dinâmica (se der tempo e a turma estiver animada):
🗣️ *"Quem quer vir aqui digitar um comando? Pode inventar. Vamo ver se dá certo."* — Deixe um ou dois alunos digitarem no campo de texto. Erros são ótimos, aproveite pra explicar por que deu erro.

---

## 7️⃣ QUIZ (Tela: Quiz) — ~25 min

🗣️ *"Chegou a hora da verdade! Quiz de 8 perguntas. Vou ler cada uma em voz alta e vocês respondem. Pode ser de brincadeira, dividir a turma em dois times, o que vocês preferirem."*

👉 Para cada pergunta:
1. Leia a pergunta (e o código, se tiver) em voz alta.
2. Deixe a turma pensar/responder ANTES de clicar.
3. Peça pra alguém dizer a resposta e o porquê.
4. Clique na alternativa que a turma escolheu.
5. Leia a explicação que aparece na tela.
6. Clique em "Próxima".

🗣️ Frases pra animar entre as perguntas:
- *"Essa é fácil, hein!"*
- *"Cuidado, essa é uma pegadinha..."*
- *"Quem acertou faz barulho!"*

👉 No final, aparece a pontuação. Comemore com a turma:
🗣️ *"Olha a nota da turma! Se gabaritaram, tão de parabéns. Se erraram alguma, sem problema — é pra isso que serve a aula. Quer refazer? É só clicar em 'Refazer o quiz'."*

---

## 8️⃣ ENCERRAMENTO (Tela: Encerramento) — ~5 min

🗣️ *"Pra fechar, o resumão que tá na tela: **DDL é estrutura** — CREATE, ALTER, DROP. **DML é dados** — INSERT, SELECT, UPDATE, DELETE. Se lembrarem disso, tão craques."*

❓ Última pergunta aberta: *"Alguém ficou com alguma dúvida? Pode perguntar qualquer coisa, sem vergonha."*

🗣️ *"Valeu demais pela participação de vocês, pessoal! Foi massa. Até a próxima aula! 👊"*

---

# 🆘 Perguntas que os alunos podem fazer (e respostas simples)

**"O que é SQL afinal?"**
> É a linguagem que a gente usa pra conversar com o banco de dados. DDL e DML são dois "sotaques" dentro dessa mesma língua.

**"O que é uma tabela?"**
> Pensa numa planilha do Excel: tem colunas (nome, idade...) e linhas (cada aluno). No banco de dados é a mesma ideia. Uma tabela guarda um tipo de informação.

**"O que é um índice?" (aparece no material da semana)**
> É um atalho que o banco cria pra achar dados mais rápido, tipo o índice no fim de um livro. Criar índice é DDL, porque mexe na estrutura.

**"Qual a diferença de DROP, DELETE e TRUNCATE?"**
> DELETE (DML) apaga linhas específicas. TRUNCATE (DDL) esvazia a tabela toda mas mantém a estrutura. DROP (DDL) apaga a tabela inteira, estrutura e tudo.

**"E o SELECT, é DDL ou DML?"**
> DML. Alguns livros chamam de DQL (linguagem de consulta), mas pra essa aula pode tratar como DML — o importante é que ele mexe/lê os DADOS, não a estrutura.

---

## 📁 Arquivos do projeto
- `index.html` — a apresentação/site que você mostra pros alunos
- `styles.css` — a aparência (cores, layout)
- `script.js` — o console SQL e o quiz funcionando
- `README.md` — este roteiro
