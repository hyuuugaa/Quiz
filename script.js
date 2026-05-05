const sections = ['intro','tipos','funcoes','alimentos','imc','quiz'];

function show(id) {
  sections.forEach(s => document.getElementById(s).classList.remove('active'));
  document.querySelectorAll('.nav button').forEach((b,i) => b.classList.toggle('active', sections[i] === id));
  document.getElementById(id).classList.add('active');
  if (id === 'quiz') renderQuiz();
  if (id === 'imc') calcIMC();
}

const foodInfo = {
  cereais: 'Os cereais são ricos em amido (polissacarídeo) e fibras. As versões integrais têm absorção mais lenta, mantendo a glicemia estável. São excelentes fontes de carboidratos complexos.',
  tuberculos: 'Tubérculos como batata e mandioca são ricos em amido. A batata-doce tem índice glicêmico mais baixo e contém vitaminas importantes. A mandioca é base da tapioca e do polvilho.',
  frutas: 'As frutas contêm frutose e fibras. A combinação faz com que o açúcar seja absorvido mais devagar do que em sucos ou refrigerantes. São fontes saudáveis de energia.',
  industrializados: 'Açúcares simples (como produtos de farinha branca, doces e refrigerantes) têm absorção rápida e elevam rapidamente a glicose. Causam picos rápidos seguidos por quedas bruscas de energia.'
};

function showFood(k) {
  document.getElementById('food-text').textContent = foodInfo[k];
  document.getElementById('food-detail').style.display = 'block';
}

function calcIMC() {
  const peso = parseInt(document.getElementById('peso').value);
  const altCm = parseInt(document.getElementById('altura').value);
  const alt = altCm / 100;
  
  document.getElementById('peso-val').textContent = peso + ' kg';
  document.getElementById('altura-val').textContent = alt.toFixed(2).replace('.',',') + ' m';

  const imc = peso / (alt * alt);
  const imcStr = imc.toFixed(1);

  const cats = [
    { max: 18.5, label: 'Baixo Peso', bg: '#eff6ff', color: '#1e3a8a', tip: 'O IMC está abaixo do ideal. Carboidratos complexos podem ajudar a ganhar peso de forma saudável.' },
    { max: 24.9, label: 'Peso Normal', bg: '#f0fdf4', color: '#14532d', tip: 'Ótimo! Manter uma dieta equilibrada com carboidratos complexos ajuda a preservar esse resultado.' },
    { max: 29.9, label: 'Excesso de Peso', bg: '#fefce8', color: '#713f12', tip: 'Reduzir carboidratos simples (açúcar, doces) e priorizar os integrais pode ajudar no controle.' },
    { max: 34.9, label: 'Obesidade classe I', bg: '#fff7ed', color: '#9a3412', tip: 'Atenção ao consumo de açúcares e ultraprocessados. Consulte um profissional de saúde.' },
    { max: 39.9, label: 'Obesidade classe II', bg: '#fef2f2', color: '#7f1d1d', tip: 'É importante buscar orientação médica e nutricional. Alimentação e atividade física são fundamentais.' },
    { max: 999,  label: 'Obesidade Mórbida', bg: '#fef2f2', color: '#7f1d1d', tip: 'Procure acompanhamento médico. Mudanças na alimentação e estilo de vida são essenciais.' }
  ];

  const cat = cats.find(c => imc < c.max);
  const box = document.getElementById('imc-result-box');
  
  box.style.background = cat.bg;
  box.style.border = `1px solid ${cat.color}33`; // 33 é opacidade (hex)
  
  document.getElementById('imc-num').style.color = cat.color;
  document.getElementById('imc-num').textContent = imcStr;
  
  document.getElementById('imc-cat').style.color = cat.color;
  document.getElementById('imc-cat').textContent = cat.label;
  
  document.getElementById('imc-tip').style.color = cat.color;
  document.getElementById('imc-tip').textContent = cat.tip;

  const minIMC = 16, maxIMC = 40;
  const pct = Math.min(100, Math.max(0, (imc - minIMC) / (maxIMC - minIMC) * 100));
  
  document.getElementById('imc-marker').style.left = pct + '%';
  document.getElementById('imc-marker-label').style.left = pct + '%';
  document.getElementById('imc-marker-label').textContent = imcStr;
}

const questions = [
  { q: 'Qual é a fórmula geral dos carboidratos?', opts: ['CₙHₙOₙ','Cₙ(H₂O)ₙ','CₙH₂Oₙ','NₙCₙOₙ'], correct: 1, exp: 'A fórmula geral dos carboidratos é Cₙ(H₂O)ₙ, por isso também são chamados de hidratos de carbono.' },
  { q: 'A glicose é um exemplo de qual tipo de carboidrato?', opts: ['Dissacarídeo','Polissacarídeo','Monossacarídeo','Celulose'], correct: 2, exp: 'A glicose (C₆H₁₂O₆) é um monossacarídeo — a unidade mais simples dos carboidratos.' },
  { q: 'Qual polissacarídeo é a forma de reserva energética nos animais?', opts: ['Amido','Celulose','Quitina','Glicogênio'], correct: 3, exp: 'O glicogênio é armazenado no fígado e nos músculos e é mobilizado quando o corpo precisa de energia.' },
  { q: 'A lactose, presente no leite, é um exemplo de:', opts: ['Monossacarídeo','Dissacarídeo','Polissacarídeo','Lipídio'], correct: 1, exp: 'A lactose é formada pela união de glicose + galactose, sendo portanto um dissacarídeo.' },
  { q: 'Qual função a celulose desempenha nas plantas?', opts: ['Reserva de energia','Constituição da parede celular','Transporte de oxigênio','Síntese de proteínas'], correct: 1, exp: 'A celulose é um polissacarídeo estrutural que forma a parede celular das células vegetais.' },
  { q: 'De acordo com o material, qual é a principal fonte de energia que o cérebro utiliza para funcionar?', opts: ['Proteínas', 'Gorduras', 'Glicose', 'Fibras'], correct: 2, exp: 'O cérebro depende quase exclusivamente da glicose, proveniente dos carboidratos, para funcionar e consome cerca de 20% da energia total do corpo.' },
  { q: 'Qual é a relação entre o consumo adequado de carboidratos e a nossa massa muscular?', opts: ['Carboidratos aceleram a perda de massa muscular.', 'Não há relação entre carboidratos e músculos.', 'Eles substituem a necessidade de comer proteínas.', 'Com carboidratos suficientes, o corpo não usa proteínas (massa muscular) como energia.'], correct: 3, exp: 'A preservação de proteínas ocorre porque, com carboidratos suficientes, o corpo não precisa usar proteínas (massa muscular) como fonte de energia.' },
  { q: 'Qual é a principal diferença na restrição diária de carboidratos entre a dieta Low Carb e a Cetogênica?', opts: ['Low Carb restringe abaixo de 130g/dia e Cetogênica abaixo de 50g/dia.', 'Low Carb restringe abaixo de 50g/dia e Cetogênica abaixo de 130g/dia.', 'Ambas proíbem totalmente o consumo de carboidratos.', 'A Cetogênica permite apenas carboidratos simples.'], correct: 0, exp: 'A dieta Low Carb reduz o consumo geralmente para abaixo de 130g/dia, enquanto a dieta Cetogênica faz uma restrição drástica para abaixo de 50g/dia.' },
  { q: 'Por que dietas muito restritivas em carboidratos podem afetar negativamente o humor e causar irritabilidade?', opts: ['Porque diminuem a hidratação do cérebro.', 'Porque os carboidratos participam da produção de serotonina.', 'Porque aumentam os níveis de cortisol.', 'Porque causam picos de insulina.'], correct: 1, exp: 'Os carboidratos participam da produção de serotonina, um neurotransmissor conhecido como o hormônio do bem-estar.' },
  { q: 'O cálculo do IMC é um excelente ponto de partida, mas possui uma grande limitação. Qual é ela?', opts: ['Ele não é reconhecido pela Organização Mundial da Saúde (OMS).', 'Ele só funciona para pessoas sedentárias.', 'Ele não diferencia massa muscular de gordura.', 'A fórmula é muito complexa para ser usada no dia a dia.'], correct: 2, exp: 'O IMC é apenas um ponto de partida e não um diagnóstico final, pois a fórmula não consegue diferenciar a proporção de massa muscular e gordura corporal.' }
];

let answered = [];

function renderQuiz() {
  if (answered.length === questions.length && answered.every(a => a !== null)) return;
  const c = document.getElementById('quiz-container');
  c.innerHTML = '';
  answered = new Array(questions.length).fill(null);
  
  questions.forEach((q, qi) => {
    const d = document.createElement('div');
    d.className = 'card';
    d.innerHTML = `
      <p style="font-weight:600; margin-bottom:12px; color:var(--color-text-primary);">
        <span style="color:var(--color-primary);">${qi + 1}.</span> ${q.q}
      </p>
    ` +
    q.opts.map((o, oi) => `<button class="quiz-opt" id="opt-${qi}-${oi}" onclick="answer(${qi},${oi})">${o}</button>`).join('') +
    `<div class="feedback" id="fb-${qi}"></div>`;
    
    c.appendChild(d);
  });
}

function answer(qi, oi) {
  if (answered[qi] !== null) return;
  
  answered[qi] = oi;
  const correct = questions[qi].correct;
  
  questions[qi].opts.forEach((_, i) => {
    const btn = document.getElementById(`opt-${qi}-${i}`);
    btn.disabled = true;
    if (i === correct) btn.classList.add('correct');
    else if (i === oi) btn.classList.add('wrong');
  });
  
  const fb = document.getElementById(`fb-${qi}`);
  fb.innerHTML = (oi === correct ? '<strong>✓ Correto!</strong> ' : '<strong>✗ Errado.</strong> ') + questions[qi].exp;
  fb.className = 'feedback show ' + (oi === correct ? 'ok' : 'err');
  
  if (answered.every(a => a !== null)) setTimeout(showResult, 800);
}

function showResult() {
  const score = answered.filter((a, i) => a === questions[i].correct).length;
  const pct = Math.round((score / questions.length) * 100);
  
  document.getElementById('quiz-result').style.display = 'block';
  document.getElementById('result-title').textContent = `Você acertou ${score} de ${questions.length} questões (${pct}%)`;
  document.getElementById('score-fill').style.width = pct + '%';
  
  let msg = '';
  if (pct < 50) msg = 'Continue estudando! Revise o material de apoio e os conceitos do aplicativo.';
  else if (pct < 80) msg = 'Bom resultado! Dê mais uma lida nos tópicos que você errou para fixar bem.';
  else msg = 'Excelente! Você demonstrou muito domínio sobre carboidratos e a métrica do IMC!';
  
  document.getElementById('result-msg').textContent = msg;
  
  // Rola suavemente até o resultado
  setTimeout(() => {
    document.getElementById('quiz-result').scrollIntoView({behavior: 'smooth', block: 'nearest'});
  }, 100);
}

function resetQuiz() {
  answered = [];
  document.getElementById('quiz-result').style.display = 'none';
  renderQuiz();
  // Rola suavemente para o início do quiz
  document.getElementById('quiz').scrollIntoView({behavior: 'smooth', block: 'start'});
}

// Inicializa calculando o IMC com os valores padrão ao carregar a página
window.onload = function() {
  calcIMC();
};