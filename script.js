/* Chuma Ai — assistente pessoal do Valdeque */

const BOT = 'Chuma Ai';
const V = {
  nome: 'Valdeque Jaime Capinga',
  nomeCurto: 'Valdeque',
  idade: 21,
  nascimento: '20 de fevereiro de 2005',
  nacionalidade: 'moçambicana',
  naturalidade: 'Maputo',
  provincia: 'Tete',
  cidade: 'Tete',
  bairro: 'Josina Machel',
  faculdade: 'ISPT',
  curso: 'Engenharia Informática',
  trabalho: 'tecnologia, programação e criação de conteúdo',
};

const MENU = [
  ['Qual é o teu nome ou apelido?', 'nome'],
  ['Como é a personalidade do Valdeque?', 'personalidade'],
  ['O que faz no tempo livre?', 'tempoLivre'],
  ['Qual é o maior sonho dele?', 'sonho'],
  ['O que o diferencia das outras pessoas?', 'diferenca'],
  ['Gosta mais de humor, romance ou sarcasmo?', 'humor'],
  ['Que tipo de conteúdo quer criar?', 'conteudo'],
  ['Qual é a maior qualidade dele?', 'qualidade'],
  ['O que mais o irrita?', 'irrita'],
  ['Prefere ficar sozinho ou rodeado de pessoas?', 'social'],
  ['Tem alguma frase que o representa?', 'frase'],
  ['Qual música define o humor dele?', 'musica'],
  ['O que quer que sintam quando falam com ele?', 'impressao'],
  ['Qual é o estilo dele?', 'estilo'],
  ['O que mais valoriza numa amizade?', 'amizade'],
  ['Como reage quando gosta de alguém?', 'crush'],
  ['Qual seria a versão ideal dele no futuro?', 'futuro'],
  ['O que o inspira?', 'inspira'],
  ['Qual é a maior insegurança dele?', 'inseguranca'],
  ['O que ninguém entende sobre ele?', 'silencio'],
  ['Se fosse um personagem, como seria?', 'personagem'],
  ['Qual é o objetivo dele nas redes sociais?', 'redes'],
  ['O que quer transmitir no TikTok?', 'tiktok'],
  ['Qual é o maior talento escondido dele?', 'talento'],
  ['Que energia ele passa às pessoas?', 'energia'],
  ['Quem é o Valdeque?', 'perfil'],
  ['Quantos anos tem o Valdeque?', 'idade'],
  ['Onde nasceu o Valdeque?', 'naturalidade'],
  ['Onde mora o Valdeque?', 'morada'],
  ['O que estuda o Valdeque?', 'estudos'],
  ['Tem namorada?', 'namorada'],
];

const RESPOSTAS = {
  bot: () =>
    `Sou o **${BOT}**, assistente pessoal do **${V.nomeCurto}**. Existo para falar sobre ele — personalidade, vida, sonhos e o resto.`,
  criador: () =>
    `O meu criador é o **${V.nome}** — foi ele quem me programou. Estudante de **${V.curso}** no **${V.faculdade}**, apaixonado por **${V.trabalho}**.`,
  nome: () => `O nome dele é **${V.nome}**… mas depende da intimidade 😶`,
  nomeCompleto: () => `**${V.nome}**`,
  idade: () => `**${V.idade} anos**.`,
  nascimento: () => `**${V.nascimento}**.`,
  nacionalidade: () => `**${V.nacionalidade}** 🇲🇿`,
  naturalidade: () => `Nasceu em **${V.naturalidade}**.`,
  morada: () => `Província **${V.provincia}**, cidade **${V.cidade}**, bairro **${V.bairro}**.`,
  namorada: () => `Isso é informação confidencial 😂`,
  estudos: () => `**${V.curso}** no **${V.faculdade}**.`,
  trabalho: () => `Trabalha com **${V.trabalho}**.`,
  personalidade: () => `**Tranquilo, observador e sarcasticamente simpático.**`,
  tempoLivre: () => `Ouve **música**, **pensa demais** e transforma ideias em **conteúdo**.`,
  sonho: () => `**Construir algo grande sem perder a essência.**`,
  diferenca: () => `A mente fala coisas que a boca **às vezes evita**.`,
  humor: () => `**Sarcasmo** com pequenas doses de **romance**.`,
  conteudo: () => `Conteúdo que faça **rir e pensar** ao mesmo tempo.`,
  qualidade: () => `Percebe coisas que **quase ninguém percebe**.`,
  irrita: () => `**Pessoas falsas** e **conversas sem personalidade**.`,
  social: () => `Depende da **energia das pessoas**.`,
  frase: () => `*"Nem tudo que sinto merece explicação."*`,
  musica: () => `Depende do dia — **calma** ou **caos**.`,
  impressao: () => `Quer que sintam **curiosidade**.`,
  estilo: () => `**Misterioso, engraçado, frio e romântico** — mistura perigosa 😂`,
  amizade: () => `**Lealdade** e **sinceridade**.`,
  crush: () => `Finge **normalidade** enquanto pensa **demais**.`,
  futuro: () => `**Livre, inteligente e impossível de ignorar.**`,
  inspira: () => `**Pessoas autênticas.**`,
  inseguranca: () => `Mostrar **sentimentos demais**.`,
  silencio: () => `O silêncio **nunca significa vazio**.`,
  personagem: () => `O calmo que **surpreende no final**.`,
  redes: () => `Criar uma identidade **impossível de esquecer**.`,
  tiktok: () => `**Humor, personalidade** e um pouco de caos emocional.`,
  talento: () => `Transformar **sentimentos em criatividade**.`,
  energia: () => `*"Misterioso… mas interessante."*`,
  perfil: () =>
    `**${V.nome}**, ${V.idade} anos, ${V.nacionalidade}. Nasceu em ${V.naturalidade}, vive em ${V.cidade}. Estuda ${V.curso} no ${V.faculdade}. ${V.trabalho}.`,
  saudacao: () => {
    const h = new Date().getHours();
    const p = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
    return `${p}. Sou o **${BOT}**, assistente do **${V.nomeCurto}**.`;
  },
  ajuda: () =>
    `Pergunta sobre o **${V.nomeCurto}** — dados, personalidade, sonhos… Menu **☰** tem atalhos.`,
  tchau: () => `Até à próxima.`,
};

/* Frases exatas e variantes → id da resposta */
const ALIASES = new Map();

function addAlias(frase, id) {
  ALIASES.set(norm(frase), id);
}

MENU.forEach(([frase, id]) => addAlias(frase, id));

[
  ['nome', 'qual o nome'],
  ['nome', 'como se chama'],
  ['nome', 'apelido'],
  ['idade', 'quantos anos'],
  ['idade', 'que idade'],
  ['nascimento', 'quando nasceu'],
  ['nascimento', 'data de nascimento'],
  ['nascimento', 'aniversario'],
  ['nacionalidade', 'de que pais'],
  ['naturalidade', 'onde nasceu'],
  ['morada', 'onde mora'],
  ['morada', 'onde vive'],
  ['estudos', 'onde estuda'],
  ['estudos', 'que curso'],
  ['trabalho', 'o que faz'],
  ['trabalho', 'o que trabalha'],
  ['namorada', 'tem namorado'],
  ['namorada', 'tem namorada'],
  ['namorada', 'solteiro'],
  ['personalidade', 'como ele e'],
  ['personalidade', 'tipo de pessoa'],
  ['tempoLivre', 'tempo livre'],
  ['tempoLivre', 'hobbies'],
  ['sonho', 'maior sonho'],
  ['diferenca', 'o que diferencia'],
  ['humor', 'sarcasmo'],
  ['humor', 'humor romance'],
  ['conteudo', 'tipo de conteudo'],
  ['qualidade', 'maior qualidade'],
  ['irrita', 'o que irrita'],
  ['social', 'sozinho ou pessoas'],
  ['frase', 'frase que representa'],
  ['musica', 'musica'],
  ['impressao', 'o que sentem'],
  ['estilo', 'estilo dele'],
  ['amizade', 'amizade'],
  ['crush', 'quando gosta'],
  ['futuro', 'versao ideal'],
  ['inspira', 'o que inspira'],
  ['inseguranca', 'inseguranca'],
  ['silencio', 'ninguem entende'],
  ['personagem', 'personagem'],
  ['redes', 'redes sociais'],
  ['tiktok', 'tik tok'],
  ['talento', 'talento escondido'],
  ['energia', 'que energia'],
  ['perfil', 'quem e o valdeque'],
  ['perfil', 'quem e valdeque'],
  ['perfil', 'sobre o valdeque'],
  ['bot', 'quem es tu'],
  ['bot', 'quem e tu'],
  ['bot', 'quem es voce'],
  ['bot', 'o que es chuma'],
  ['bot', 'chuma ai'],
  ['criador', 'quem e o criador'],
  ['criador', 'quem e seu criador'],
  ['criador', 'quem e o seu criador'],
  ['criador', 'quem te criou'],
  ['criador', 'quem te fez'],
  ['criador', 'quem programou'],
  ['criador', 'quem e o teu criador'],
  ['bot', 'quem es tu?'],
  ['ajuda', 'ajuda'],
  ['ajuda', 'o que sabes'],
  ['tchau', 'obrigado'],
  ['tchau', 'tchau'],
].forEach(([id, frase]) => addAlias(frase, id));

const REGRAS = [
  { id: 'criador', p: [/quem\s+(e|es|foi)\s+(o\s+)?(seu\s+)?criador/i, /quem\s+te\s+(criou|fez|programou)/i, /quem\s+criou/i] },
  { id: 'bot', p: [/quem\s+(e|es)\s+(voce|tu|o\s+bot)/i, /o\s+que\s+(e|es)\s+chuma/i, /^quem\s+es\s*$/i] },
  { id: 'nomeCompleto', p: [/nome\s+completo/i] },
  { id: 'nome', p: [/qual.*nome/i, /como.*chama/i, /teu\s+nome/i, /seu\s+nome/i] },
  { id: 'idade', p: [/quantos\s+anos/i, /que\s+idade/i] },
  { id: 'nascimento', p: [/quando\s+nasceu/i, /data.*nascimento/i, /dia.*nascimento/i] },
  { id: 'nacionalidade', p: [/nacionalidade/i, /de\s+que\s+pais/i] },
  { id: 'naturalidade', p: [/onde\s+nasceu/i, /cidade\s+natal/i] },
  { id: 'morada', p: [/onde\s+(mora|vive|esta)/i, /em\s+que\s+(cidade|bairro)/i] },
  { id: 'namorada', p: [/tem\s+(namorada|namorado)/i, /vida\s+amorosa/i, /esta\s+solteiro/i] },
  { id: 'estudos', p: [/onde\s+estuda/i, /que\s+curso/i, /o\s+que\s+estuda/i] },
  { id: 'trabalho', p: [/o\s+que\s+trabalha/i, /trabalha\s+com/i, /area\s+de/i, /o\s+que\s+faz(?!\s+no\s+tempo)/i] },
  { id: 'personalidade', p: [/personalidade/i, /que\s+tipo\s+de\s+pessoa/i] },
  { id: 'tempoLivre', p: [/tempo\s+livre/i, /no\s+tempo\s+livre/i] },
  { id: 'sonho', p: [/maior\s+sonho/i, /qual.*sonho/i] },
  { id: 'diferenca', p: [/diferencia/i, /diferente\s+das/i] },
  { id: 'humor', p: [/humor.*romance|romance.*humor|sarcasmo|gosta.*humor/i] },
  { id: 'conteudo', p: [/tipo\s+de\s+conteudo/i, /conteudo.*criar/i, /que\s+conteudo/i] },
  { id: 'qualidade', p: [/maior\s+qualidade/i, /melhor\s+qualidade/i] },
  { id: 'irrita', p: [/o\s+que.*irrita/i, /o\s+que.*odeia/i] },
  { id: 'social', p: [/sozinho\s+ou/i, /prefere\s+ficar/i, /rodeado\s+de\s+pessoas/i] },
  { id: 'frase', p: [/frase.*representa/i, /alguma\s+frase/i] },
  { id: 'musica', p: [/musica.*humor/i, /qual\s+musica/i, /define.*humor/i] },
  { id: 'impressao', p: [/pessoas\s+sintam/i, /sentem\s+quando\s+falam/i, /impressao/i] },
  { id: 'estilo', p: [/qual.*estilo/i, /estilo\s+dele/i] },
  { id: 'amizade', p: [/valoriza.*amizade/i, /numa\s+amizade/i] },
  { id: 'crush', p: [/quando\s+gosta\s+de\s+alguem/i, /gosta\s+de\s+alguem/i, /reage\s+quando\s+gosta/i] },
  { id: 'futuro', p: [/versao\s+ideal/i, /ideal\s+no\s+futuro/i] },
  { id: 'inspira', p: [/o\s+que.*inspira/i] },
  { id: 'inseguranca', p: [/inseguranca/i, /maior\s+inseguranca/i] },
  { id: 'silencio', p: [/ninguem\s+entende/i, /silencio.*vazio/i] },
  { id: 'personagem', p: [/se\s+fosse\s+um\s+personagem/i, /como\s+seria.*personagem/i] },
  { id: 'redes', p: [/redes\s+sociais/i, /objetivo.*redes/i, /instagram/i] },
  { id: 'tiktok', p: [/tiktok/i, /tik\s+tok/i] },
  { id: 'talento', p: [/talento\s+escondido/i, /maior\s+talento/i] },
  { id: 'energia', p: [/que\s+energia/i, /que\s+vibe/i, /energia.*passa/i] },
  { id: 'perfil', p: [/quem\s+e.*valdeque/i, /fala.*valdeque/i, /sobre.*valdeque/i, /apresenta/i] },
  { id: 'saudacao', p: [/bom\s+dia/i, /boa\s+tarde/i, /boa\s+noite/i] },
  { id: 'ajuda', p: [/o\s+que\s+(sabes|podes)/i, /como\s+funciona/i] },
  { id: 'tchau', p: [/ate\s+logo/i, /ate\s+mais/i] },
];

const PALAVRAS = [
  { id: 'saudacao', w: ['ola', 'oi', 'hey', 'salve', 'eai'] },
  { id: 'tchau', w: ['obrigado', 'obrigada', 'valeu', 'adeus', 'xau'] },
  { id: 'bot', w: ['chuma', 'assistente'] },
  { id: 'nome', w: ['nome', 'apelido'] },
  { id: 'idade', w: ['idade'] },
  { id: 'morada', w: ['mora', 'morada', 'vive'] },
  { id: 'namorada', w: ['namorada', 'namorado', 'namoro'] },
  { id: 'estudos', w: ['estuda', 'faculdade', 'ispt', 'curso'] },
  { id: 'personalidade', w: ['personalidade'] },
  { id: 'sonho', w: ['sonho'] },
  { id: 'frase', w: ['frase'] },
  { id: 'tiktok', w: ['tiktok'] },
  { id: 'perfil', w: ['valdeque', 'perfil', 'biografia'] },
];

const FOLLOW = {
  idade: ['idade', 'anos'],
  nome: ['nome', 'apelido', 'chama'],
  morada: ['mora', 'vive', 'onde', 'morada'],
  naturalidade: ['nasceu', 'nascimento', 'maputo'],
  nascimento: ['nasceu', 'nascimento', 'data', 'aniversario'],
  estudos: ['estuda', 'curso', 'faculdade'],
  namorada: ['namorada', 'namoro'],
  personalidade: ['personalidade'],
  sonho: ['sonho'],
  frase: ['frase'],
  humor: ['humor', 'sarcasmo'],
};

const chat = document.getElementById('chat');
const form = document.getElementById('form');
const input = document.getElementById('input');
const menu = document.getElementById('menu');
const menuGrid = document.getElementById('menu-grid');
const btnMenu = document.getElementById('btn-menu');
const quick = document.getElementById('quick');

let ultimoId = null;

function norm(t) {
  return t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokensDe(t) {
  return norm(t).split(' ').filter((w) => w.length > 1);
}

function responder(id) {
  ultimoId = id;
  return RESPOSTAS[id]?.() || `Não tenho essa resposta.`;
}

function porAlias(texto) {
  if (ALIASES.has(texto)) return ALIASES.get(texto);

  let melhorId = null;
  let melhorLen = 0;

  for (const [alias, id] of ALIASES) {
    if (alias.length < 5) continue;
    const ok =
      texto === alias ||
      texto.startsWith(alias + ' ') ||
      texto.endsWith(' ' + alias) ||
      texto.includes(' ' + alias + ' ');
    if (ok && alias.length > melhorLen) {
      melhorLen = alias.length;
      melhorId = id;
    }
  }
  return melhorId;
}

function porRegras(texto) {
  const hits = [];
  for (const regra of REGRAS) {
    for (const p of regra.p) {
      if (p.test(texto)) {
        hits.push(regra.id);
        break;
      }
    }
  }
  return hits;
}

function porPalavras(tokens) {
  const scores = {};
  for (const { id, w } of PALAVRAS) {
    for (const palavra of w) {
      if (tokens.includes(palavra)) scores[id] = (scores[id] || 0) + 1;
    }
  }
  return Object.entries(scores).sort((a, b) => b[1] - a[1]);
}

function followUp(texto) {
  if (!/^e\s/.test(texto) && !/^(mais|continua|e\s+a|e\s+o)/.test(texto)) return null;

  const resto = texto.replace(/^e\s+(a|o|as|os)?\s*/, '').trim();

  if (FOLLOW[ultimoId]) {
    for (const p of FOLLOW[ultimoId]) {
      if (resto.includes(p) || resto === p) return ultimoId;
    }
  }

  for (const [id, palavras] of Object.entries(FOLLOW)) {
    if (palavras.some((p) => resto.includes(p))) return id;
  }

  if (resto === 'onde') return ultimoId === 'naturalidade' ? 'naturalidade' : 'morada';
  if (resto === 'quando') return ultimoId === 'nascimento' ? 'nascimento' : 'idade';

  return ultimoId;
}

function resolver(msg) {
  const texto = norm(msg);
  const tokens = tokensDe(msg);

  if (!texto) return 'Escreve algo.';

  const fu = followUp(texto);
  if (fu) return responder(fu);

  const perguntaTu = /quem\s+(e|es)\s+tu/.test(texto) || texto === 'quem es tu';
  const perguntaCriador = /criador|te\s+criou|te\s+fez|te\s+programou/.test(texto);
  if (perguntaTu && perguntaCriador) {
    return `${RESPOSTAS.bot()}\n\n${RESPOSTAS.criador()}`;
  }

  const aliasId = porAlias(texto);
  if (aliasId) return responder(aliasId);

  const regras = porRegras(texto);
  if (regras.length === 1) return responder(regras[0]);

  if (regras.length > 1) {
    const prioridade = [
      'criador', 'nomeCompleto', 'namorada', 'crush', 'nascimento', 'naturalidade',
      'morada', 'tempoLivre', 'estudos', 'trabalho', 'humor', 'musica', 'bot', 'perfil',
    ];
    for (const p of prioridade) {
      if (regras.includes(p)) return responder(p);
    }
    return responder(regras[0]);
  }

  const [palavraId] = porPalavras(tokens);
  if (palavraId && palavraId[1] >= 1) {
    if (palavraId[0] === 'saudacao' && tokens.length > 2) {
      /* saudação curta apenas */
    } else if (palavraId[0] !== 'perfil' || tokens.includes('valdeque') || texto.includes('quem e')) {
      return responder(palavraId[0]);
    }
  }

  if (/^(ola|oi|hey|bom dia|boa tarde|boa noite)$/i.test(texto)) return responder('saudacao');

  return `Não percebi. Tenta o menu **☰** ou pergunta de outra forma sobre o **${V.nomeCurto}**.`;
}

function md(t) {
  return t.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
}

function bubble(text, who) {
  const el = document.createElement('div');
  el.className = `msg ${who}`;
  el.innerHTML = who === 'bot' ? md(text) : text.replace(/</g, '&lt;');
  chat.appendChild(el);
  chat.scrollTop = chat.scrollHeight;
}

function typing(on) {
  let el = document.getElementById('typing');
  if (on && !el) {
    el = document.createElement('div');
    el.id = 'typing';
    el.className = 'msg bot typing';
    el.innerHTML = '<i></i><i></i><i></i>';
    chat.appendChild(el);
    chat.scrollTop = chat.scrollHeight;
  } else if (!on) el?.remove();
}

async function enviar(texto) {
  const msg = texto.trim();
  if (!msg) return;
  bubble(msg, 'user');
  input.value = '';
  typing(true);
  await new Promise((r) => setTimeout(r, 300 + Math.random() * 350));
  typing(false);
  bubble(resolver(msg), 'bot');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  enviar(input.value);
});

btnMenu.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btnMenu.classList.toggle('open', open);
  btnMenu.setAttribute('aria-expanded', String(open));
});

MENU.forEach(([frase, id]) => {
  const label = frase.length > 22 ? frase.slice(0, 20) + '…' : frase;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'menu-item';
  b.title = frase;
  b.textContent = {
    nome: 'Nome',
    personalidade: 'Personalidade',
    tempoLivre: 'Tempo livre',
    sonho: 'Sonho',
    diferenca: 'Diferença',
    humor: 'Humor',
    conteudo: 'Conteúdo',
    qualidade: 'Qualidade',
    irrita: 'Irrita',
    social: 'Social',
    frase: 'Frase',
    musica: 'Música',
    impressao: 'Impressão',
    estilo: 'Estilo',
    amizade: 'Amizade',
    crush: 'Crush',
    futuro: 'Futuro',
    inspira: 'Inspiração',
    inseguranca: 'Insegurança',
    silencio: 'Silêncio',
    personagem: 'Personagem',
    redes: 'Redes',
    tiktok: 'TikTok',
    talento: 'Talento',
    energia: 'Energia',
    perfil: 'Perfil',
    idade: 'Idade',
    naturalidade: 'Naturalidade',
    morada: 'Morada',
    estudos: 'Estudos',
    namorada: 'Namorada',
  }[id] || id;
  b.addEventListener('click', () => {
    menu.classList.remove('open');
    btnMenu.classList.remove('open');
    enviar(frase);
  });
  menuGrid.appendChild(b);
});

[
  ['Perfil', 'Quem é o Valdeque?'],
  ['Quem és tu?', 'Quem és tu?'],
  ['Criador', 'Quem é o teu criador?'],
  ['Morada', 'Onde mora o Valdeque?'],
].forEach(([label, q]) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'pill';
  b.textContent = label;
  b.addEventListener('click', () => enviar(q));
  quick.appendChild(b);
});

setTimeout(() => {
  bubble(`Olá. Sou o **${BOT}**, assistente pessoal do **${V.nomeCurto}**. Pergunta o que quiseres ou abre o menu **☰**.`, 'bot');
}, 200);

input.focus();
