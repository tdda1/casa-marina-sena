/* Casa Marina Sena · conteúdo do site
   Tudo o que aparece na vitrine e no agendamento sai daqui.
   Para trocar um texto, um tratamento ou o WhatsApp, edite só este arquivo. */
window.CASA = {
  marca: 'Casa Marina Sena',
  whatsapp: '5527996127424',            // recepção
  whatsappTexto: '(27) 99612-7424',
  instagram: 'https://www.instagram.com/casa.marinasena/',
  preco: 'Sob consulta',

  // Horário de atendimento (0 = domingo … 6 = sábado). Hora cheia, início e fim.
  horarios: { 1: [9, 19], 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [8, 12] },

  secoes: [
    {
      id: 'rosto', nome: 'Rosto', tema: 'escuro',
      frase: 'Expressão que continua <em>sua</em>.',
      texto: 'Injetáveis e bioestimuladores aplicados com precisão, para suavizar e sustentar sem mudar quem você é.',
      capa: 'assets/capa-rosto.jpg', capaAlt: 'Marina Sena com a mão no rosto'
    },
    {
      id: 'pele', nome: 'Pele', tema: 'escuro',
      frase: 'Pele que pega <em>luz</em>.',
      texto: 'Limpeza, renovação e cuidado contínuo para uma pele uniforme, hidratada e viva.',
      capa: 'assets/capa-pele.jpg', capaAlt: 'Marina Sena diante de um espelho de mesa'
    },
    {
      id: 'corpo', nome: 'Corpo', tema: 'escuro',
      frase: 'Firmeza que se <em>sente</em>.',
      texto: 'Tecnologia e mãos experientes para contorno, firmeza e bem-estar, sem cirurgia.',
      capa: 'assets/capa-corpo.jpg', capaAlt: 'Detalhe de jaqueta de couro sobre vestido claro'
    }
  ],

  itens: [
    /* ---------- Rosto ---------- */
    { id: 'toxina-botulinica', nome: 'Toxina Botulínica', secao: 'rosto',
      desc: 'Suaviza as linhas de expressão e ajuda a prevenir as próximas, mantendo o seu jeito de sorrir.',
      destaques: ['Testa, glabela e contorno dos olhos', 'Aplicação rápida, em consultório', 'Expressão preservada'],
      cores: ['#F1D3CF', '#B36F6E'] },
    { id: 'preenchimento-labial', nome: 'Preenchimento Labial', secao: 'rosto',
      desc: 'Contorno, hidratação e volume na medida do seu rosto.',
      destaques: ['Desenho feito para os seus traços', 'Volume na medida que você escolher', 'Planejado na avaliação'],
      cores: ['#F4CBC8', '#C0605F'] },
    { id: 'preenchimento-facial', nome: 'Preenchimento Facial', secao: 'rosto',
      desc: 'Devolve volume e sustentação a áreas que perderam contorno com o tempo.',
      destaques: ['Olheiras, maçãs e sulcos', 'Sustentação sem mudar a expressão', 'Plano por região do rosto'],
      cores: ['#EFD0C4', '#B07A66'] },
    { id: 'bioestimulador-de-colageno', nome: 'Bioestimulador de Colágeno', secao: 'rosto',
      desc: 'Estimula a pele a produzir o próprio colágeno, para uma firmeza que aparece aos poucos.',
      destaques: ['Firmeza construída de dentro', 'Efeito gradual e discreto', 'Sessões definidas na avaliação'],
      cores: ['#F0D9D2', '#A86B6A'] },
    { id: 'skinbooster', nome: 'Skinbooster', secao: 'rosto',
      desc: 'Hidratação profunda aplicada na pele, para viço e textura mais uniforme.',
      destaques: ['Viço e maciez', 'Rosto, pescoço e colo', 'Combina com outros protocolos'],
      cores: ['#F6DCD8', '#C58A86'] },
    { id: 'harmonizacao-facial', nome: 'Harmonização Facial', secao: 'rosto',
      desc: 'Um plano que combina procedimentos para equilibrar as proporções do rosto, respeitando os seus traços.',
      destaques: ['Análise completa do rosto', 'Etapas no seu ritmo', 'Você continua você'],
      cores: ['#EBCFCB', '#9A5D5C'] },

    /* ---------- Pele ---------- */
    { id: 'limpeza-de-pele-profunda', nome: 'Limpeza de Pele Profunda', secao: 'pele',
      desc: 'Remove impurezas e cravos e prepara a pele para receber os outros cuidados.',
      destaques: ['Pele limpa e respirando', 'Prepara para outros tratamentos', 'Indicada para todos os tipos de pele'],
      cores: ['#F3E3D3', '#C49A78'] },
    { id: 'peeling-quimico', nome: 'Peeling Químico', secao: 'pele',
      desc: 'Renova a camada superficial da pele para suavizar manchas e uniformizar a textura.',
      destaques: ['Manchas e textura', 'Intensidade escolhida na avaliação', 'Cuidados orientados para casa'],
      cores: ['#F5DCC8', '#C98B66'] },
    { id: 'tratamento-de-acne', nome: 'Tratamento de Acne', secao: 'pele',
      desc: 'Protocolo para controlar a acne ativa e cuidar das marcas que ela deixa.',
      destaques: ['Acne ativa e marcas', 'Plano por fase da pele', 'Acompanhamento a cada sessão'],
      cores: ['#EFE3D6', '#B59A80'] },
    { id: 'protocolos-anti-aging', nome: 'Protocolos Anti-aging', secao: 'pele',
      desc: 'Combinação de cuidados para prevenir e tratar os sinais do tempo na pele.',
      destaques: ['Prevenção e tratamento', 'Protocolo montado para você', 'Revisto a cada etapa'],
      cores: ['#F2DFCF', '#B98A6E'] },

    /* ---------- Corpo ---------- */
    { id: 'ultrassom-microfocado-mpt', nome: 'Ultrassom Microfocado MPT', secao: 'corpo',
      desc: 'Tecnologia de ultrassom para firmeza e efeito lifting sem cirurgia, no rosto e no corpo.',
      destaques: ['Firmeza e lifting sem cirurgia', 'Rosto e corpo', 'Tecnologia de ponta'],
      cores: ['#E3E3CF', '#8E8F68'] },
    { id: 'radiofrequencia', nome: 'Radiofrequência', secao: 'corpo',
      desc: 'Aquece as camadas profundas da pele para estimular colágeno e melhorar a firmeza.',
      destaques: ['Estímulo de colágeno', 'Sessões confortáveis', 'Rosto e corpo'],
      cores: ['#EAD9C9', '#B27F5F'] },
    { id: 'criolipolise', nome: 'Criolipólise', secao: 'corpo',
      desc: 'Resfriamento controlado para tratar gordura localizada, sem cirurgia.',
      destaques: ['Gordura localizada', 'Sem cortes e sem agulhas', 'Áreas definidas na avaliação'],
      cores: ['#DCE3DE', '#7F968C'] },
    { id: 'reducao-de-gordura-localizada', nome: 'Redução de Gordura Localizada', secao: 'corpo',
      desc: 'Protocolos para áreas específicas, com técnicas modernas e seguras.',
      destaques: ['Abdômen, flancos e culotes', 'Técnicas combinadas', 'Plano por região'],
      cores: ['#E6E2CC', '#9A9A70'] },
    { id: 'tratamento-de-flacidez', nome: 'Tratamento de Flacidez', secao: 'corpo',
      desc: 'Protocolos para devolver firmeza à pele do corpo.',
      destaques: ['Braços, abdômen e pernas', 'Tecnologias combinadas', 'Evolução acompanhada'],
      cores: ['#E9DACB', '#A98467'] },
    { id: 'drenagem-linfatica', nome: 'Drenagem Linfática', secao: 'corpo',
      desc: 'Massagem suave que estimula o sistema linfático e reduz a sensação de inchaço.',
      destaques: ['Leveza no corpo', 'Movimentos suaves e ritmados', 'Ótima entre outros protocolos'],
      cores: ['#DDE4DA', '#86987C'] },
    { id: 'massagem-modeladora', nome: 'Massagem Modeladora', secao: 'corpo',
      desc: 'Manobras firmes e ritmadas para ativar a circulação e cuidar do contorno.',
      destaques: ['Contorno e circulação', 'Manobras firmes', 'Sessões em sequência'],
      cores: ['#EBDDCF', '#B08D6C'] },
    { id: 'rejuvenescimento-intimo', nome: 'Rejuvenescimento Íntimo', secao: 'corpo',
      desc: 'Cuidado para a região íntima, com conversa reservada e protocolo individual.',
      destaques: ['Atendimento reservado', 'Protocolo individual', 'Conversa sem pressa na avaliação'],
      cores: ['#F0D8D6', '#A9706F'] }
  ],

  // Depoimentos publicados no site atual da clínica. Na prévia vão sem o nome de quem escreveu.
  depoimentos: [
    { texto: 'Fiz a avaliação gratuita sem expectativa nenhuma e saí com um plano completo. Depois de 2 meses, minha pele está irreconhecível — de um jeito bom! Super recomendo.' },
    { texto: 'A Marina é incrível. Ela realmente escuta você, não fica empurrando procedimento. Fiz o ultrassom MPT e os resultados foram além do que esperava logo na primeira sessão.' },
    { texto: 'Já fui em várias clínicas antes mas nunca me senti tão bem atendida. O ambiente é lindo, a equipe é atenciosa e os resultados são reais. Não saio de lá!' }
  ]
};
