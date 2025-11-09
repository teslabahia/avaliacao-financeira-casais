// Data structure for all sessions
const sessionData = {
  1: {
    name: 'Jogo dos Objetivos por Prioridade',
    icon: '🎯',
    scale: 6,
    scaleLabels: ['1 - Nada importante', '6 - Extremamente importante'],
    items: [
      'Comprar casa própria ou imóvel',
      'Criar reserva de emergência (6-12 meses de despesas)',
      'Quitar dívidas existentes',
      'Fazer uma viagem internacional',
      'Investir para aposentadoria',
      'Educação dos filhos (presentes ou futuros)',
      'Trocar de carro ou comprar veículo',
      'Iniciar ou investir em um negócio próprio',
      'Fazer curso de especialização ou pós-graduação',
      'Construir patrimônio através de investimentos'
    ],
    interpretation: {
      80: 'Excelente alinhamento - Vocês compartilham prioridades muito similares',
      60: 'Bom alinhamento - Pequenas diferenças que podem ser facilmente negociadas',
      40: 'Alinhamento moderado - Requer diálogo e concessões mútuas',
      20: 'Baixo alinhamento - Diferenças significativas que necessitam atenção',
      0: 'Alinhamento crítico - Valores fundamentais muito diferentes'
    }
  },
  2: {
    name: 'Jogo dos Valores',
    icon: '💎',
    scale: 5,
    scaleLabels: ['1 - Discordo totalmente', '5 - Concordo totalmente'],
    items: [
      'Prefiro economizar dinheiro mesmo que isso signifique abrir mão de algumas experiências no presente',
      'É importante gastar dinheiro com experiências e aproveitar a vida agora',
      'Dinheiro representa segurança e proteção contra imprevistos',
      'Dinheiro é uma ferramenta para realizar sonhos e desejos',
      'Prefiro manter o controle total sobre meu próprio dinheiro',
      'Acredito que casais devem juntar todo o dinheiro em contas conjuntas',
      'Estou disposto(a) a assumir riscos financeiros para obter maiores retornos',
      'Prefiro investimentos seguros mesmo que os ganhos sejam menores',
      'É fundamental que ambos os parceiros tenham igual poder de decisão sobre as finanças',
      'Quem ganha mais deveria ter mais voz nas decisões financeiras',
      'Planejo minuciosamente cada compra e gasto',
      'Prefiro ser mais espontâneo(a) com o dinheiro e lidar com as situações conforme surgem'
    ],
    interpretation: {
      80: 'Excelente compatibilidade - Valores muito alinhados',
      60: 'Boa compatibilidade - Diferenças administráveis',
      40: 'Compatibilidade moderada - Requer trabalho ativo',
      20: 'Baixa compatibilidade - Necessita terapia financeira',
      0: 'Compatibilidade crítica - Intervenção profissional urgente'
    }
  },
  3: {
    name: 'Escala de Transparência Financeira',
    icon: '🔍',
    scale: 5,
    scaleLabels: ['1 - Nunca', '5 - Sempre'],
    dimensions: [
      {
        name: 'Parceria Financeira',
        items: [
          'Meu parceiro(a) e eu discutimos questões financeiras importantes do nosso lar',
          'Meu parceiro(a) e eu trabalhamos juntos no orçamento doméstico',
          'Meu parceiro(a) e eu discutimos grandes compras antes de gastar o dinheiro',
          'Meu parceiro(a) e eu planejamos juntos nosso futuro financeiro',
          'Meu parceiro(a) e eu tomamos decisões financeiras importantes em conjunto'
        ]
      },
      {
        name: 'Sigilo Financeiro',
        reverse: true,
        items: [
          'Já escondi compras do meu parceiro(a)',
          'Já omiti informações sobre minha situação financeira',
          'Tenho contas ou investimentos que meu parceiro(a) não sabe',
          'Já menti sobre quanto gastei em algo',
          'Evito falar sobre minha situação financeira real'
        ]
      },
      {
        name: 'Confiança e Divulgação',
        items: [
          'Confio plenamente na forma como meu parceiro(a) lida com dinheiro',
          'Sinto-me confortável compartilhando todos os detalhes financeiros',
          'Meu parceiro(a) é transparente comigo sobre todos os assuntos financeiros',
          'Não tenho medo de compartilhar minhas preocupações financeiras',
          'Acredito que meu parceiro(a) sempre é honesto(a) comigo sobre dinheiro'
        ]
      }
    ],
    interpretation: {
      80: 'Excelente transparência - Relacionamento financeiro muito saudável',
      70: 'Boa transparência - Base sólida com pequenas áreas para melhoria',
      50: 'Transparência moderada - Precisa melhorar comunicação financeira',
      30: 'Baixa transparência - Risco significativo ao relacionamento',
      0: 'Transparência crítica - Possível infidelidade financeira'
    }
  },
  4: {
    name: 'Escala de Satisfação Financeira Conjugal',
    icon: '❤️',
    scale: 7,
    scaleLabels: ['1 - Discordo totalmente', '7 - Concordo totalmente'],
    dimensions: [
      {
        name: 'Satisfação Geral',
        items: [
          'Estou satisfeito(a) com a forma como administramos nossas finanças como casal',
          'A situação financeira atual do nosso casal me deixa tranquilo(a)',
          'Sinto que estamos progredindo financeiramente como casal'
        ]
      },
      {
        name: 'Comunicação Financeira',
        items: [
          'Gosto de conversar com meu parceiro(a) sobre assuntos financeiros',
          'Conseguimos discutir dinheiro sem brigar ou ficar tensos',
          'Sinto que meu parceiro(a) ouve e valoriza minha opinião sobre finanças',
          'Nossos diálogos sobre dinheiro nos aproximam'
        ]
      },
      {
        name: 'Conflito Financeiro',
        reverse: true,
        items: [
          'Brigamos frequentemente por causa de dinheiro',
          'Sinto ressentimento em relação às decisões financeiras do meu parceiro(a)',
          'Questões financeiras causam tensão constante no nosso relacionamento',
          'Consideramos nos separar por causa de problemas financeiros'
        ]
      },
      {
        name: 'Impacto no Relacionamento',
        items: [
          'Nossa relação financeira fortalece nosso relacionamento',
          'Sinto que somos uma equipe quando se trata de dinheiro',
          'A forma como lidamos com dinheiro aumenta minha confiança no relacionamento'
        ]
      }
    ],
    interpretation: {
      85: 'Excelente satisfação - Finanças são ponto forte do relacionamento',
      70: 'Boa satisfação - Relacionamento financeiro saudável',
      55: 'Satisfação moderada - Alguns pontos de melhoria necessários',
      40: 'Baixa satisfação - Finanças afetam negativamente o relacionamento',
      0: 'Satisfação crítica - Finanças são fonte grave de conflito'
    }
  }
};

const consultoriaBenefits = [
  'Desenvolver um planejamento financeiro personalizado para o casal',
  'Facilitar conversas difíceis sobre dinheiro de forma neutra e profissional',
  'Identificar e alinhar objetivos financeiros de curto, médio e longo prazo',
  'Criar estratégias para aumentar a transparência e confiança financeira',
  'Estabelecer um orçamento conjunto que respeite a individualidade de cada um',
  'Mediar conflitos financeiros com técnicas baseadas em evidências',
  'Ensinar métodos comprovados de gestão financeira para casais',
  'Acompanhar o progresso e fazer ajustes ao longo do tempo'
];

// State management
let currentSession = 0;
let responses = {
  partnerA: {},
  partnerB: {}
};

// Initialize application
function init() {
  // Set up event listeners for all session forms
  for (let i = 1; i <= 4; i++) {
    const form = document.getElementById(`form-session-${i}`);
    if (form) {
      form.addEventListener('submit', (e) => handleFormSubmit(e, i));
    }
  }
}

// Start a session
function startSession(sessionId) {
  currentSession = sessionId;
  hideAllPages();
  document.getElementById(`session-${sessionId}`).classList.add('active');
  
  // Generate form fields if not already generated
  if (!responses.partnerA[sessionId]) {
    generateSessionForm(sessionId);
  }
  
  // Reset progress bar
  updateProgress(sessionId, 0);
  
  // Scroll to top
  window.scrollTo(0, 0);
}

// Generate form fields for a session
function generateSessionForm(sessionId) {
  const session = sessionData[sessionId];
  const partnerAContainer = document.getElementById(`partner-a-${sessionId}`);
  const partnerBContainer = document.getElementById(`partner-b-${sessionId}`);
  
  responses.partnerA[sessionId] = [];
  responses.partnerB[sessionId] = [];
  
  if (session.dimensions) {
    // Sessions with dimensions (3 & 4)
    session.dimensions.forEach((dimension, dimIndex) => {
      // Partner A
      const dimHeaderA = document.createElement('div');
      dimHeaderA.className = 'dimension-header';
      dimHeaderA.textContent = dimension.name;
      partnerAContainer.appendChild(dimHeaderA);
      
      // Partner B
      const dimHeaderB = document.createElement('div');
      dimHeaderB.className = 'dimension-header';
      dimHeaderB.textContent = dimension.name;
      partnerBContainer.appendChild(dimHeaderB);
      
      dimension.items.forEach((item, itemIndex) => {
        const questionIndex = responses.partnerA[sessionId].length;
        
        // Partner A
        const questionDivA = createQuestionElement(item, questionIndex, sessionId, 'A', session.scale);
        partnerAContainer.appendChild(questionDivA);
        
        // Partner B
        const questionDivB = createQuestionElement(item, questionIndex, sessionId, 'B', session.scale);
        partnerBContainer.appendChild(questionDivB);
        
        responses.partnerA[sessionId].push(null);
        responses.partnerB[sessionId].push(null);
      });
    });
  } else {
    // Simple sessions (1 & 2)
    session.items.forEach((item, index) => {
      // Partner A
      const questionDivA = createQuestionElement(item, index, sessionId, 'A', session.scale);
      partnerAContainer.appendChild(questionDivA);
      
      // Partner B
      const questionDivB = createQuestionElement(item, index, sessionId, 'B', session.scale);
      partnerBContainer.appendChild(questionDivB);
      
      responses.partnerA[sessionId].push(null);
      responses.partnerB[sessionId].push(null);
    });
  }
}

// Create question element
function createQuestionElement(text, index, sessionId, partner, scale) {
  const questionDiv = document.createElement('div');
  questionDiv.className = 'question-item';
  
  const questionText = document.createElement('div');
  questionText.className = 'question-text';
  questionText.textContent = `${index + 1}. ${text}`;
  questionDiv.appendChild(questionText);
  
  const scaleOptions = document.createElement('div');
  scaleOptions.className = 'scale-options';
  
  for (let i = 1; i <= scale; i++) {
    const optionDiv = document.createElement('div');
    optionDiv.className = 'scale-option';
    
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = `q${sessionId}-${partner}-${index}`;
    input.value = i;
    input.id = `q${sessionId}-${partner}-${index}-${i}`;
    input.addEventListener('change', () => {
      if (partner === 'A') {
        responses.partnerA[sessionId][index] = i;
      } else {
        responses.partnerB[sessionId][index] = i;
      }
      updateProgress(sessionId, calculateProgress(sessionId));
    });
    
    const label = document.createElement('label');
    label.htmlFor = `q${sessionId}-${partner}-${index}-${i}`;
    label.textContent = i;
    
    optionDiv.appendChild(input);
    optionDiv.appendChild(label);
    scaleOptions.appendChild(optionDiv);
  }
  
  questionDiv.appendChild(scaleOptions);
  
  // Add scale labels
  const session = sessionData[sessionId];
  if (session.scaleLabels && index === 0) {
    const scaleLabels = document.createElement('div');
    scaleLabels.className = 'scale-labels';
    scaleLabels.innerHTML = `
      <span>${session.scaleLabels[0]}</span>
      <span>${session.scaleLabels[1]}</span>
    `;
    questionDiv.appendChild(scaleLabels);
  }
  
  return questionDiv;
}

// Calculate progress
function calculateProgress(sessionId) {
  const totalQuestions = responses.partnerA[sessionId].length;
  const answeredA = responses.partnerA[sessionId].filter(r => r !== null).length;
  const answeredB = responses.partnerB[sessionId].filter(r => r !== null).length;
  const totalAnswered = answeredA + answeredB;
  const totalPossible = totalQuestions * 2;
  return (totalAnswered / totalPossible) * 100;
}

// Update progress bar
function updateProgress(sessionId, percentage) {
  const progressBar = document.getElementById(`progress-${sessionId}`);
  if (progressBar) {
    progressBar.style.width = `${percentage}%`;
  }
}

// Handle form submission
function handleFormSubmit(event, sessionId) {
  event.preventDefault();
  
  // Validate that all questions are answered
  const totalQuestions = responses.partnerA[sessionId].length;
  const answeredA = responses.partnerA[sessionId].filter(r => r !== null).length;
  const answeredB = responses.partnerB[sessionId].filter(r => r !== null).length;
  
  if (answeredA < totalQuestions || answeredB < totalQuestions) {
    showNotification('Por favor, responda todas as questões antes de continuar.');
    return;
  }
  
  // Calculate and display results
  calculateResults(sessionId);
  
  // Scroll to results
  setTimeout(() => {
    document.getElementById(`results-${sessionId}`).scrollIntoView({ behavior: 'smooth' });
  }, 100);
}

// Calculate results based on session type
function calculateResults(sessionId) {
  const session = sessionData[sessionId];
  const resultsContainer = document.getElementById(`results-${sessionId}`);
  resultsContainer.style.display = 'block';
  resultsContainer.innerHTML = '';
  
  if (sessionId === 1) {
    calculateSession1Results(resultsContainer, session);
  } else if (sessionId === 2) {
    calculateSession2Results(resultsContainer, session);
  } else if (sessionId === 3) {
    calculateSession3Results(resultsContainer, session);
  } else if (sessionId === 4) {
    calculateSession4Results(resultsContainer, session);
  }
  
  // Add consultoria box
  addConsultoriaBox(resultsContainer);
  
  // Add share button
  addShareButton(resultsContainer, sessionId);
}

// Session 1: Goals alignment
function calculateSession1Results(container, session) {
  const responsesA = responses.partnerA[1];
  const responsesB = responses.partnerB[1];
  
  // Calculate alignment score
  let totalDifference = 0;
  responsesA.forEach((valA, index) => {
    totalDifference += Math.abs(valA - responsesB[index]);
  });
  
  const maxDifference = responsesA.length * (session.scale - 1);
  const score = Math.round(100 - (totalDifference / maxDifference) * 100);
  
  // Create results HTML
  const resultCard = document.createElement('div');
  resultCard.className = 'result-card';
  
  // Score display
  const scoreDisplay = document.createElement('div');
  scoreDisplay.className = 'score-display';
  scoreDisplay.innerHTML = `
    <div class="score-value">${score}%</div>
    <div class="score-label">Score de Alinhamento</div>
  `;
  resultCard.appendChild(scoreDisplay);
  
  // Interpretation
  const interpretation = getInterpretation(score, session.interpretation);
  const interpretationDiv = document.createElement('div');
  interpretationDiv.className = 'interpretation';
  interpretationDiv.innerHTML = `
    <h3>Interpretação</h3>
    <p>${interpretation}</p>
  `;
  resultCard.appendChild(interpretationDiv);
  
  // Comparison table
  const tableDiv = document.createElement('div');
  tableDiv.innerHTML = '<h3 style="margin: 24px 0 16px 0;">Comparação Detalhada</h3>';
  const table = document.createElement('table');
  table.className = 'comparison-table';
  table.innerHTML = `
    <thead>
      <tr>
        <th>Objetivo</th>
        <th>Parceiro A</th>
        <th>Parceiro B</th>
        <th>Diferença</th>
      </tr>
    </thead>
    <tbody>
      ${session.items.map((item, index) => `
        <tr>
          <td>${item}</td>
          <td>${responsesA[index]}</td>
          <td>${responsesB[index]}</td>
          <td>${Math.abs(responsesA[index] - responsesB[index])}</td>
        </tr>
      `).join('')}
    </tbody>
  `;
  tableDiv.appendChild(table);
  resultCard.appendChild(tableDiv);
  
  container.appendChild(resultCard);
  
  // Chart
  const chartCard = document.createElement('div');
  chartCard.className = 'result-card';
  chartCard.innerHTML = '<h3>Comparação Visual</h3><div class="chart-container"><canvas id="chart-1"></canvas></div>';
  container.appendChild(chartCard);
  
  setTimeout(() => {
    createComparisonChart('chart-1', session.items, responsesA, responsesB);
  }, 100);
  
  // Improvement points
  addImprovementPoints(container, score, sessionId);
}

// Session 2: Values compatibility
function calculateSession2Results(container, session) {
  const responsesA = responses.partnerA[2];
  const responsesB = responses.partnerB[2];
  
  // Calculate compatibility score
  let totalDifference = 0;
  responsesA.forEach((valA, index) => {
    totalDifference += Math.abs(valA - responsesB[index]);
  });
  
  const maxDifference = responsesA.length * (session.scale - 1);
  const score = Math.round(100 - (totalDifference / maxDifference) * 100);
  
  // Create results HTML
  const resultCard = document.createElement('div');
  resultCard.className = 'result-card';
  
  // Score display
  const scoreDisplay = document.createElement('div');
  scoreDisplay.className = 'score-display';
  scoreDisplay.innerHTML = `
    <div class="score-value">${score}%</div>
    <div class="score-label">Score de Compatibilidade</div>
  `;
  resultCard.appendChild(scoreDisplay);
  
  // Interpretation
  const interpretation = getInterpretation(score, session.interpretation);
  const interpretationDiv = document.createElement('div');
  interpretationDiv.className = 'interpretation';
  interpretationDiv.innerHTML = `
    <h3>Interpretação</h3>
    <p>${interpretation}</p>
  `;
  resultCard.appendChild(interpretationDiv);
  
  container.appendChild(resultCard);
  
  // Radar chart
  const chartCard = document.createElement('div');
  chartCard.className = 'result-card';
  chartCard.innerHTML = '<h3>Perfil de Valores Financeiros</h3><div class="chart-container"><canvas id="chart-2"></canvas></div>';
  container.appendChild(chartCard);
  
  setTimeout(() => {
    createRadarChart('chart-2', session.items, responsesA, responsesB);
  }, 100);
  
  // Improvement points
  addImprovementPoints(container, score, 2);
}

// Session 3: Transparency
function calculateSession3Results(container, session) {
  const responsesA = responses.partnerA[3];
  const responsesB = responses.partnerB[3];
  
  // Calculate scores by dimension
  const dimensionScoresA = [];
  const dimensionScoresB = [];
  let indexOffset = 0;
  
  session.dimensions.forEach((dimension, dimIndex) => {
    const numItems = dimension.items.length;
    let sumA = 0;
    let sumB = 0;
    
    for (let i = 0; i < numItems; i++) {
      const idx = indexOffset + i;
      let valA = responsesA[idx];
      let valB = responsesB[idx];
      
      // Reverse scoring if needed
      if (dimension.reverse) {
        valA = session.scale + 1 - valA;
        valB = session.scale + 1 - valB;
      }
      
      sumA += valA;
      sumB += valB;
    }
    
    const scoreA = (sumA / (numItems * session.scale)) * 100;
    const scoreB = (sumB / (numItems * session.scale)) * 100;
    
    dimensionScoresA.push(scoreA);
    dimensionScoresB.push(scoreB);
    
    indexOffset += numItems;
  });
  
  // Overall score
  const overallScoreA = dimensionScoresA.reduce((a, b) => a + b, 0) / dimensionScoresA.length;
  const overallScoreB = dimensionScoresB.reduce((a, b) => a + b, 0) / dimensionScoresB.length;
  const averageScore = Math.round((overallScoreA + overallScoreB) / 2);
  
  // Create results HTML
  const resultCard = document.createElement('div');
  resultCard.className = 'result-card';
  
  // Score display
  const scoreDisplay = document.createElement('div');
  scoreDisplay.className = 'score-display';
  scoreDisplay.innerHTML = `
    <div class="score-value">${averageScore}%</div>
    <div class="score-label">Score de Transparência</div>
    <div style="margin-top: 16px; font-size: 0.95rem; color: var(--color-text-secondary);">
      Parceiro A: ${Math.round(overallScoreA)}% | Parceiro B: ${Math.round(overallScoreB)}%
    </div>
  `;
  resultCard.appendChild(scoreDisplay);
  
  // Interpretation
  const interpretation = getInterpretation(averageScore, session.interpretation);
  const interpretationDiv = document.createElement('div');
  interpretationDiv.className = 'interpretation';
  interpretationDiv.innerHTML = `
    <h3>Interpretação</h3>
    <p>${interpretation}</p>
  `;
  resultCard.appendChild(interpretationDiv);
  
  container.appendChild(resultCard);
  
  // Dimension chart
  const chartCard = document.createElement('div');
  chartCard.className = 'result-card';
  chartCard.innerHTML = '<h3>Análise por Dimensão</h3><div class="chart-container"><canvas id="chart-3"></canvas></div>';
  container.appendChild(chartCard);
  
  setTimeout(() => {
    const dimensionNames = session.dimensions.map(d => d.name);
    createDimensionChart('chart-3', dimensionNames, dimensionScoresA, dimensionScoresB);
  }, 100);
  
  // Improvement points
  addImprovementPoints(container, averageScore, 3);
}

// Session 4: Satisfaction
function calculateSession4Results(container, session) {
  const responsesA = responses.partnerA[4];
  const responsesB = responses.partnerB[4];
  
  // Calculate scores by dimension
  const dimensionScoresA = [];
  const dimensionScoresB = [];
  let indexOffset = 0;
  
  session.dimensions.forEach((dimension, dimIndex) => {
    const numItems = dimension.items.length;
    let sumA = 0;
    let sumB = 0;
    
    for (let i = 0; i < numItems; i++) {
      const idx = indexOffset + i;
      let valA = responsesA[idx];
      let valB = responsesB[idx];
      
      // Reverse scoring if needed
      if (dimension.reverse) {
        valA = session.scale + 1 - valA;
        valB = session.scale + 1 - valB;
      }
      
      sumA += valA;
      sumB += valB;
    }
    
    const scoreA = (sumA / (numItems * session.scale)) * 100;
    const scoreB = (sumB / (numItems * session.scale)) * 100;
    
    dimensionScoresA.push(scoreA);
    dimensionScoresB.push(scoreB);
    
    indexOffset += numItems;
  });
  
  // Overall score
  const overallScoreA = dimensionScoresA.reduce((a, b) => a + b, 0) / dimensionScoresA.length;
  const overallScoreB = dimensionScoresB.reduce((a, b) => a + b, 0) / dimensionScoresB.length;
  const averageScore = Math.round((overallScoreA + overallScoreB) / 2);
  
  // Create results HTML
  const resultCard = document.createElement('div');
  resultCard.className = 'result-card';
  
  // Score display
  const scoreDisplay = document.createElement('div');
  scoreDisplay.className = 'score-display';
  scoreDisplay.innerHTML = `
    <div class="score-value">${averageScore}%</div>
    <div class="score-label">Score de Satisfação Financeira</div>
    <div style="margin-top: 16px; font-size: 0.95rem; color: var(--color-text-secondary);">
      Parceiro A: ${Math.round(overallScoreA)}% | Parceiro B: ${Math.round(overallScoreB)}%
    </div>
  `;
  resultCard.appendChild(scoreDisplay);
  
  // Interpretation
  const interpretation = getInterpretation(averageScore, session.interpretation);
  const interpretationDiv = document.createElement('div');
  interpretationDiv.className = 'interpretation';
  interpretationDiv.innerHTML = `
    <h3>Interpretação</h3>
    <p>${interpretation}</p>
  `;
  resultCard.appendChild(interpretationDiv);
  
  container.appendChild(resultCard);
  
  // Dimension chart
  const chartCard = document.createElement('div');
  chartCard.className = 'result-card';
  chartCard.innerHTML = '<h3>Análise por Dimensão</h3><div class="chart-container"><canvas id="chart-4"></canvas></div>';
  container.appendChild(chartCard);
  
  setTimeout(() => {
    const dimensionNames = session.dimensions.map(d => d.name);
    createDimensionChart('chart-4', dimensionNames, dimensionScoresA, dimensionScoresB);
  }, 100);
  
  // Improvement points
  addImprovementPoints(container, averageScore, 4);
}

// Get interpretation based on score
function getInterpretation(score, interpretationRanges) {
  const thresholds = Object.keys(interpretationRanges).map(Number).sort((a, b) => b - a);
  for (const threshold of thresholds) {
    if (score >= threshold) {
      return interpretationRanges[threshold];
    }
  }
  return interpretationRanges[0];
}

// Add improvement points
function addImprovementPoints(container, score, sessionId) {
  const improvementCard = document.createElement('div');
  improvementCard.className = 'result-card improvement-points';
  
  let improvements = [];
  
  if (sessionId === 1) {
    if (score < 60) {
      improvements = [
        'Conversem sobre os objetivos que tiveram maior diferença de prioridade',
        'Identifiquem objetivos comuns e criem um plano conjunto para alcançá-los',
        'Estabeleçam um sistema de compromisso onde cada um possa priorizar alguns objetivos pessoais'
      ];
    } else if (score < 80) {
      improvements = [
        'Continuem dialogando sobre suas prioridades financeiras regularmente',
        'Ajustem o orçamento para contemplar os objetivos mais importantes de ambos',
        'Celebrem as conquistas financeiras alcançadas juntos'
      ];
    } else {
      improvements = [
        'Vocês têm excelente alinhamento! Mantenham o diálogo aberto',
        'Revisem suas prioridades periodicamente conforme a vida evolui',
        'Compartilhem suas estratégias com outros casais'
      ];
    }
  } else if (sessionId === 2) {
    if (score < 60) {
      improvements = [
        'Identifiquem as diferenças fundamentais nos valores e busquem entendê-las',
        'Encontrem um meio-termo que respeite os valores de ambos',
        'Considerem terapia ou consultoria financeira para mediar as diferenças'
      ];
    } else if (score < 80) {
      improvements = [
        'Explorem as origens dos seus valores financeiros (família, experiências)',
        'Criem acordos que respeitem as diferenças de valores',
        'Pratiquem empatia ao discutir decisões financeiras'
      ];
    } else {
      improvements = [
        'Valores muito alinhados! Continuem respeitando as pequenas diferenças',
        'Usem essa compatibilidade como base para decisões importantes',
        'Mantenham-se abertos às mudanças de valores ao longo do tempo'
      ];
    }
  } else if (sessionId === 3) {
    if (score < 50) {
      improvements = [
        'Estabeleçam reuniões financeiras regulares para aumentar a transparência',
        'Compartilhem todas as contas, investimentos e dívidas de forma honesta',
        'Busquem ajuda profissional se houver segredos financeiros significativos'
      ];
    } else if (score < 70) {
      improvements = [
        'Trabalhem nas áreas de menor transparência identificadas na avaliação',
        'Criem um sistema de comunicação financeira mais estruturado',
        'Pratiquem a abertura total sobre pequenas decisões financeiras diárias'
      ];
    } else {
      improvements = [
        'Excelente nível de transparência! Mantenham essa confiança',
        'Continuem sendo honestos mesmo em situações difíceis',
        'Usem essa base sólida para tomar decisões importantes juntos'
      ];
    }
  } else if (sessionId === 4) {
    if (score < 55) {
      improvements = [
        'Endereçem os conflitos financeiros com ajuda profissional',
        'Estabeleçam regras claras para discussões sobre dinheiro',
        'Foquem em melhorar a comunicação financeira do casal'
      ];
    } else if (score < 70) {
      improvements = [
        'Identifiquem as principais fontes de insatisfação e criem planos de ação',
        'Pratiquem comunicação não-violenta ao discutir finanças',
        'Celebrem os progressos, mesmo que pequenos'
      ];
    } else {
      improvements = [
        'Vocês têm um relacionamento financeiro saudável! Mantenham',
        'Continuem trabalhando em equipe nas decisões financeiras',
        'Compartilhem suas estratégias com outros casais'
      ];
    }
  }
  
  improvementCard.innerHTML = `
    <h3>Principais Pontos de Melhoria</h3>
    <ul>
      ${improvements.map(point => `<li>${point}</li>`).join('')}
    </ul>
  `;
  
  container.appendChild(improvementCard);
}

// Add consultoria box
function addConsultoriaBox(container) {
  const consultoriaCard = document.createElement('div');
  consultoriaCard.className = 'result-card consultoria-box';
  
  consultoriaCard.innerHTML = `
    <h3>Como uma Consultoria Financeira Pessoal Pode Ajudar Vocês</h3>
    <ul>
      ${consultoriaBenefits.map(benefit => `<li>${benefit}</li>`).join('')}
    </ul>
    <button class="cta-button" onclick="showNotification('Entre em contato para saber mais sobre nossos serviços!')">Quero Saber Mais</button>
  `;
  
  container.appendChild(consultoriaCard);
}

// Add share button
function addShareButton(container, sessionId) {
  const shareCard = document.createElement('div');
  shareCard.className = 'result-card';
  shareCard.style.textAlign = 'center';
  
  shareCard.innerHTML = `
    <h3>Compartilhe no Instagram!</h3>
    <p style="color: var(--color-text-secondary); margin-bottom: 16px;">Ajude outros casais a melhorarem suas finanças</p>
    <button class="btn btn--primary" onclick="goToSharePage()">📱 Compartilhar no Instagram</button>
  `;
  
  container.appendChild(shareCard);
}

// Chart creation functions
function createComparisonChart(canvasId, labels, dataA, dataB) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Parceiro A',
          data: dataA,
          backgroundColor: '#1FB8CD',
          borderRadius: 4
        },
        {
          label: 'Parceiro B',
          data: dataB,
          backgroundColor: '#FFC185',
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 6
        }
      }
    }
  });
}

function createRadarChart(canvasId, labels, dataA, dataB) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  
  // Shorten labels for better display
  const shortLabels = labels.map((label, idx) => `Item ${idx + 1}`);
  
  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: shortLabels,
      datasets: [
        {
          label: 'Parceiro A',
          data: dataA,
          backgroundColor: 'rgba(31, 184, 205, 0.2)',
          borderColor: '#1FB8CD',
          pointBackgroundColor: '#1FB8CD',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#1FB8CD'
        },
        {
          label: 'Parceiro B',
          data: dataB,
          backgroundColor: 'rgba(255, 193, 133, 0.2)',
          borderColor: '#FFC185',
          pointBackgroundColor: '#FFC185',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#FFC185'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top'
        }
      },
      scales: {
        r: {
          beginAtZero: true,
          max: 5
        }
      }
    }
  });
}

function createDimensionChart(canvasId, labels, dataA, dataB) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Parceiro A',
          data: dataA,
          backgroundColor: '#1FB8CD',
          borderRadius: 4
        },
        {
          label: 'Parceiro B',
          data: dataB,
          backgroundColor: '#FFC185',
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: {
        legend: {
          position: 'top'
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });
}

// Navigation functions
function hideAllPages() {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
}

function backToHome() {
  hideAllPages();
  document.getElementById('landing-page').classList.add('active');
  window.scrollTo(0, 0);
}

function goToSharePage() {
  hideAllPages();
  document.getElementById('share-page').classList.add('active');
  window.scrollTo(0, 0);
}

// Copy link function
function copyLink() {
  const url = window.location.href.split('?')[0];
  
  // Create temporary textarea
  const textarea = document.createElement('textarea');
  textarea.value = url;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  
  try {
    document.execCommand('copy');
    showNotification('Link copiado! Cole em sua bio ou stories do Instagram.');
  } catch (err) {
    showNotification('Use este link: ' + url);
  }
  
  document.body.removeChild(textarea);
}

// Show notification
function showNotification(message) {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.classList.add('show');
  
  setTimeout(() => {
    notification.classList.remove('show');
  }, 3000);
}

// Initialize on load
window.addEventListener('DOMContentLoaded', init);