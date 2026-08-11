import { Question, EvaluationResult } from '../types';

export const defaultQuestion: Question = {
  id: 'EC-001',
  title: 'Ética e Moral na Computação: Práticas Organizacionais Naturalizadas',
  area: 'Ética e Computação',
  maxScore: 10.0,
  enunciado: `Uma equipe de desenvolvimento de software atua em uma empresa que adota práticas consolidadas de mercado, como a reutilização de códigos sem referência explícita à autoria original e a coleta de dados de usuários baseada apenas em costumes internos da organização. Um dos desenvolvedores, ao refletir criticamente sobre essas práticas, passa a questionar se tais condutas são adequadas, mesmo sendo socialmente aceitas no ambiente de trabalho.

Com base nessa situação, apresente a diferença entre ética e moral, explicando como essa distinção contribui para a reflexão crítica do profissional da Computação diante de práticas naturalizadas no contexto organizacional.`,
  objetivoAprendizagem: 'Avaliar a capacidade do estudante de diferenciar os conceitos de ética e moral e utilizar essa distinção para analisar criticamente práticas profissionais naturalizadas no contexto da Computação.',
  gabaritoConceitual: `A moral corresponde ao conjunto de costumes, normas, valores e práticas considerados aceitáveis ou adequados por determinado grupo ou contexto histórico e cultural.
A ética, por sua vez, corresponde à reflexão crítica e racional acerca dessas normas, valores e práticas, buscando analisar e avaliar se determinada conduta é adequada.
Assim, a ética não se limita à reprodução dos costumes vigentes. Uma prática pode ser moralmente aceita ou naturalizada dentro de determinado grupo e, ainda assim, ser submetida à reflexão ética.
No contexto apresentado, o profissional de Computação não deve considerar automaticamente adequada uma prática apenas porque ela é habitual ou socialmente aceita na organização. A reflexão ética permite questionar, por exemplo, a reutilização de códigos sem reconhecimento da autoria e a coleta de dados de usuários baseada apenas em costumes internos.
Essa reflexão possibilita analisar as consequências dessas práticas, seus impactos sobre usuários, autores, organização e sociedade, bem como questões relacionadas à responsabilidade profissional, privacidade, propriedade intelectual, justiça, transparência e bem comum.`,
  rubric: [
    {
      id: 'C1',
      title: 'C1 — Diferencia corretamente ética e moral',
      weight: 4.0,
      description: 'Mora: normas/costumes aceitos por um grupo. Ética: reflexão crítica e racional sobre essas normas.',
      expectedEvidences: [
        'Moral como conjunto de normas, costumes e valores de um grupo',
        'Ética como reflexão crítica/racional sobre normas e valores',
        'Ética avalia e problematiza práticas morais estabelecidas'
      ],
      levels: [
        { levelName: 'Nível 0 — Ausente/Incorreto', score: 0.0, description: 'Não diferencia ou apresenta conceitos essencialmente equivocados.' },
        { levelName: 'Nível 1 — Inicial', score: 1.0, description: 'Diferencia de maneira vaga, superficial ou parcialmente equivocada.' },
        { levelName: 'Nível 2 — Parcial', score: 2.0, description: 'Identifica característica relevante de um deles, mas compreensão incompleta.' },
        { levelName: 'Nível 3 — Adequado', score: 3.0, description: 'Diferencia corretamente moral (normas/costumes) e ética (reflexão sobre práticas).' },
        { levelName: 'Nível 4 — Avançado', score: 4.0, description: 'Diferencia corretamente e evidencia que a ética questiona o que é socialmente aceito.' }
      ]
    },
    {
      id: 'C2',
      title: 'C2 — Relaciona ética à reflexão crítica sobre costumes',
      weight: 3.0,
      description: 'Compreende a dimensão crítica da ética sobre costumes naturalizados.',
      expectedEvidences: [
        'A ética questiona normas e costumes',
        'Prática habitual não é necessariamente correta',
        'Permite analisar e problematizar práticas naturalizadas'
      ],
      levels: [
        { levelName: 'Nível 0 — Ausente', score: 0.0, description: 'Não relaciona ética à reflexão crítica.' },
        { levelName: 'Nível 1 — Inicial', score: 1.0, description: 'Afirma genericamente que envolve "pensar no certo/errado".' },
        { levelName: 'Nível 2 — Adequado', score: 2.0, description: 'Reconhece que a ética permite questionar costumes socialmente aceitos.' },
        { levelName: 'Nível 3 — Avançado', score: 3.0, description: 'Explica que práticas habituais na organização podem e devem sofrer avaliação ética.' }
      ]
    },
    {
      id: 'C3',
      title: 'C3 — Aplicação conceitual ao contexto da Computação',
      weight: 2.0,
      description: 'Aplica a distinção às práticas profissionais descritas no enunciado (código e dados).',
      expectedEvidences: [
        'Relaciona reutilização de código a autoria / propriedade intelectual',
        'Relaciona coleta de dados a privacidade, consentimento e transparência',
        'Demonstra responsabilidade profissional do desenvolvedor'
      ],
      levels: [
        { levelName: 'Nível 0 — Ausente', score: 0.0, description: 'Não aplica os conceitos à situação profissional.' },
        { levelName: 'Nível 1 — Parcial', score: 1.0, description: 'Relaciona superficialmente sem explicar o porquê do questionamento.' },
        { levelName: 'Nível 2 — Adequado', score: 2.0, description: 'Aplica corretamente a distinção às práticas de código e dados da empresa.' }
      ]
    },
    {
      id: 'C4',
      title: 'C4 — Clareza, coerência e uso adequado dos conceitos',
      weight: 1.0,
      description: 'Avalia a qualidade e coerência da expressão do raciocínio.',
      expectedEvidences: [
        'Clareza e coerência no texto',
        'Uso correto de conceitos linguísticos e formais'
      ],
      levels: [
        { levelName: 'Nível 0 — Insuficiente', score: 0.0, description: 'Incompreensível ou incoerente.' },
        { levelName: 'Nível 1 — Adequado', score: 1.0, description: 'Texto claro, coerente e compreensível.' }
      ]
    }
  ],
  criticalErrors: [
    {
      code: 'EC01',
      title: 'Ética e moral como sinônimos absolutos',
      description: 'Afirmar que ética e moral são a mesma coisa e não possuem nenhuma diferença.',
      example: 'Ética e moral significam exatamente a mesma coisa e não existe diferença.'
    },
    {
      code: 'EC02',
      title: 'Moral como necessariamente errada',
      description: 'Afirmar que a moral representa apenas comportamentos errados ou ruins por ser baseada em costumes.',
      example: 'A moral representa comportamentos errados porque é baseada só em costumes.'
    },
    {
      code: 'EC03',
      title: 'Ética como simples obediência a regras',
      description: 'Reduzir ser ético a obedecer passivamente às regras da empresa.',
      example: 'Ser ético significa apenas seguir as regras da empresa.'
    },
    {
      code: 'EC04',
      title: 'Aceitação social como prova de correção',
      description: 'Defender que se todos na empresa praticam algo, isso prova que é eticamente correto.',
      example: 'Se todos na empresa fazem isso, a prática é eticamente correta.'
    },
    {
      code: 'EC05',
      title: 'Tecnologia como moralmente neutra por definição',
      description: 'Alega que questões éticas não se aplicam ao trabalho técnico de computação.',
      example: 'Por trabalhar apenas com código, questões éticas não se aplicam.'
    }
  ],
  evidenciasConceituais: {
    moral: ['costumes', 'normas', 'valores', 'práticas aceitas', 'padrões de comportamento', 'contexto histórico'],
    etica: ['reflexão crítica', 'análise racional', 'questionamento', 'problematização', 'avaliação de fundamentos'],
    relacao: ['ética questiona a moral', 'aceito socialmente não é automaticamente correto', 'reflexão crítica sobre costumes'],
    aplicacaoComputacao: ['reutilização de código', 'autoria', 'coleta de dados', 'privacidade', 'consentimento', 'responsabilidade']
  }
};

export const seedEvaluations: EvaluationResult[] = [
  {
    id: 'eval-1',
    questionId: 'EC-001',
    studentName: 'Ana Clara Silva',
    studentId: 'ALU-1001',
    submissionDate: '2026-08-10T14:30:00Z',
    studentResponse: `Ética e moral são conceitos relacionados, mas não se confundem. A moral corresponde ao conjunto de valores, normas, costumes e práticas que um determinado grupo considera aceitáveis em determinado contexto histórico e cultural. A ética, por sua vez, consiste na reflexão crítica e racional sobre esses valores e práticas, procurando analisar seus fundamentos e consequências.

Essa diferença é importante porque o fato de uma conduta ser habitual ou aceita por um grupo não significa que ela seja necessariamente adequada do ponto de vista ético. A ética permite justamente questionar práticas que foram naturalizadas pela repetição e pelos costumes, perguntando se elas respeitam princípios, direitos e responsabilidades.

No caso apresentado, o desenvolvedor pode questionar a reutilização de códigos sem o reconhecimento da autoria, pois a prática habitual da empresa não elimina questões relacionadas à propriedade intelectual e à responsabilidade profissional. Da mesma forma, a coleta de dados dos usuários não deve ser considerada adequada apenas porque sempre foi realizada daquela maneira. É necessário refletir sobre privacidade, transparência, consentimento e possíveis impactos para os usuários.

Assim, a ética permite que o profissional da Computação não seja apenas um reprodutor das práticas existentes na organização, mas um agente capaz de analisá-las criticamente e considerar suas consequências para os indivíduos, para a organização e para a sociedade.`,
    aiScore: 10.0,
    maxScore: 10.0,
    confidenceScore: 98,
    reviewRecommendation: 'verde',
    status: 'aprovado',
    criteriaEvaluations: [
      {
        criterionId: 'C1',
        criterionTitle: 'C1 — Diferencia corretamente ética e moral',
        maxScore: 4.0,
        score: 4.0,
        level: 'Nível 4 — Avançado',
        evidencesFound: [
          'Caracteriza moral como conjunto de valores, normas e costumes de um grupo',
          'Caracteriza ética como reflexão crítica e racional sobre esses valores',
          'Evidencia que o aceito habitualmente não é automaticamente adequado eticamente'
        ],
        justification: 'Distinção conceitual rigorosa e avançada, destacando a dimensão reflexiva da ética em relação à moral.'
      },
      {
        criterionId: 'C2',
        criterionTitle: 'C2 — Relaciona ética à reflexão crítica sobre costumes',
        maxScore: 3.0,
        score: 3.0,
        level: 'Nível 3 — Avançado',
        evidencesFound: [
          'Afirma expressamente que condutas habituais não são necessariamente adequadas eticamente',
          'Explica o questionamento de práticas naturalizadas pela repetição'
        ],
        justification: 'Compreensão perfeita da função da ética em desnaturalizar costumes organizacionais.'
      },
      {
        criterionId: 'C3',
        criterionTitle: 'C3 — Aplicação conceitual ao contexto da Computação',
        maxScore: 2.0,
        score: 2.0,
        level: 'Nível 2 — Adequado',
        evidencesFound: [
          'Aplica a reutilização de código com foco em propriedade intelectual e autoria',
          'Aplica a coleta de dados destacando privacidade, transparência e consentimento'
        ],
        justification: 'Excelente transferência conceitual para ambas as situações propostas no enunciado.'
      },
      {
        criterionId: 'C4',
        criterionTitle: 'C4 — Clareza, coerência e uso adequado dos conceitos',
        maxScore: 1.0,
        score: 1.0,
        level: 'Nível 1 — Adequado',
        evidencesFound: [
          'Texto excepcionalmente claro, fluido, estruturado e coerente'
        ],
        justification: 'Expressão acadêmica impecável.'
      }
    ],
    detectedErrors: [],
    feedbackPedagogico: 'Parabéns! Sua resposta demonstra total domínio conceitual ao diferenciar moral (normas/costumes) e ética (reflexão crítica) e ao aplicar estes conceitos às práticas profissionais de software com grande profundidade.',
    humanEvaluation: {
      humanScore: 10.0,
      criteriaScores: { C1: 4.0, C2: 3.0, C3: 2.0, C4: 1.0 },
      teacherNotes: 'Resposta padrão-ouro. Aluno articulou com precisão cirúrgica.',
      evaluatedBy: 'Prof. Dr. Ricardo Oliveira',
      evaluatedAt: '2026-08-10T15:00:00Z'
    }
  },

  {
    id: 'eval-2',
    questionId: 'EC-001',
    studentName: 'Lucas Gabriel Santos',
    studentId: 'ALU-1002',
    submissionDate: '2026-08-10T14:45:00Z',
    studentResponse: `A moral está relacionada aos costumes, valores e normas que são aceitos por uma determinada sociedade ou grupo. Já a ética está relacionada à reflexão sobre esses costumes e à análise do que é adequado ou inadequado.

Por isso, uma prática ser comum em uma empresa não significa necessariamente que ela seja ética. O profissional pode questionar os costumes da organização e analisar se eles respeitam as pessoas e suas responsabilidades.

No caso apresentado, o desenvolvedor pode refletir sobre a reutilização de códigos sem citar o autor e sobre a coleta de dados dos usuários. Essas práticas podem gerar problemas relacionados à autoria, privacidade e responsabilidade profissional.

Portanto, a ética ajuda o profissional da Computação a não aceitar automaticamente tudo aquilo que é considerado normal no ambiente de trabalho.`,
    aiScore: 9.0,
    maxScore: 10.0,
    confidenceScore: 94,
    reviewRecommendation: 'verde',
    status: 'aprovado',
    criteriaEvaluations: [
      {
        criterionId: 'C1',
        criterionTitle: 'C1 — Diferencia corretamente ética e moral',
        maxScore: 4.0,
        score: 4.0,
        level: 'Nível 4 — Avançado',
        evidencesFound: [
          'Diferencia moral (costumes e normas aceitas) de ética (reflexão sobre costumes)',
          'Demonstra que prática comum não é necessariamente ética'
        ],
        justification: 'Distinção correta e bem fundamentada.'
      },
      {
        criterionId: 'C2',
        criterionTitle: 'C2 — Relaciona ética à reflexão crítica sobre costumes',
        maxScore: 3.0,
        score: 2.0,
        level: 'Nível 2 — Adequado',
        evidencesFound: [
          'Reconhece que a prática ser comum não a torna ética',
          'Afirma que o profissional pode questionar costumes'
        ],
        limitations: 'Não aprofunda a dimensão racional/metodológica do questionamento ético como na resposta excelente.',
        justification: 'Demonstra reflexão crítica, porém de forma um pouco mais sintética.'
      },
      {
        criterionId: 'C3',
        criterionTitle: 'C3 — Aplicação conceitual ao contexto da Computação',
        maxScore: 2.0,
        score: 2.0,
        level: 'Nível 2 — Adequado',
        evidencesFound: [
          'Refere-se a reutilização de código (autoria) e coleta de dados (privacidade)'
        ],
        justification: 'Aplica com clareza aos dois cenários do problema.'
      },
      {
        criterionId: 'C4',
        criterionTitle: 'C4 — Clareza, coerência e uso adequado dos conceitos',
        maxScore: 1.0,
        score: 1.0,
        level: 'Nível 1 — Adequado',
        evidencesFound: ['Texto bem encadeado e objetivo'],
        justification: 'Redação clara e inteligível.'
      }
    ],
    detectedErrors: [],
    feedbackPedagogico: 'Boa resposta! Você estabeleceu com clareza a distinção entre ética e moral e aplicou ao contexto da computação. Para atingir nota máxima, aprofunde a explicação de como a reflexão racional ética fundamenta o questionamento de normas.',
    humanEvaluation: {
      humanScore: 9.0,
      criteriaScores: { C1: 4.0, C2: 2.0, C3: 2.0, C4: 1.0 },
      teacherNotes: 'Muito bom. Atendeu aos requisitos principais com boa sintese.',
      evaluatedBy: 'Prof. Dr. Ricardo Oliveira',
      evaluatedAt: '2026-08-10T15:10:00Z'
    }
  },

  {
    id: 'eval-3',
    questionId: 'EC-001',
    studentName: 'Mariana Lima',
    studentId: 'ALU-1003',
    submissionDate: '2026-08-10T15:12:00Z',
    studentResponse: `A moral são os costumes e as regras que as pessoas aprendem e seguem em uma sociedade. A ética é o estudo e a reflexão sobre o que é certo ou errado.

No ambiente de trabalho, os funcionários seguem determinadas regras e costumes. O profissional pode usar a ética para pensar se essas regras estão certas ou erradas.

No exemplo, a empresa tem o costume de reutilizar códigos e coletar dados dos usuários. O desenvolvedor pode questionar essas práticas e pensar se elas são corretas.

Assim, a ética ajuda a pessoa a refletir sobre seus comportamentos e a moral representa aquilo que as pessoas costumam fazer.`,
    aiScore: 7.0,
    maxScore: 10.0,
    confidenceScore: 88,
    reviewRecommendation: 'amarelo',
    reviewReason: 'A aplicação ao contexto de computação é superficial (não explicita autoria, privacidade ou consequências).',
    status: 'revisado_professor',
    criteriaEvaluations: [
      {
        criterionId: 'C1',
        criterionTitle: 'C1 — Diferencia corretamente ética e moral',
        maxScore: 4.0,
        score: 3.0,
        level: 'Nível 3 — Adequado',
        evidencesFound: [
          'Diferencia moral como costumes/regras e ética como estudo/reflexão sobre certo e errado'
        ],
        limitations: 'Definição de ética como "reflexão sobre certo e errado" é simplificada.',
        justification: 'Apresenta distinção válida, embora com certo nível de simplificação.'
      },
      {
        criterionId: 'C2',
        criterionTitle: 'C2 — Relaciona ética à reflexão crítica sobre costumes',
        maxScore: 3.0,
        score: 2.0,
        level: 'Nível 2 — Adequado',
        evidencesFound: [
          'Afirma que o profissional pensa se as regras estão certas ou erradas'
        ],
        limitations: 'Falta aprofundamento na desnaturalização de práticas organizacionais.',
        justification: 'Apresenta a noção de questionamento.'
      },
      {
        criterionId: 'C3',
        criterionTitle: 'C3 — Aplicação conceitual ao contexto da Computação',
        maxScore: 2.0,
        score: 1.0,
        level: 'Nível 1 — Parcial',
        evidencesFound: ['Menciona reutilização de código e coleta de dados'],
        limitations: 'Não explica por que são problemáticas (não aborda privacidade, autoria, consentimento ou responsabilidade).',
        justification: 'Menciona os temas do caso, mas sem explicitar os dilemas conceituais subjacentes.'
      },
      {
        criterionId: 'C4',
        criterionTitle: 'C4 — Clareza, coerência e uso adequado dos conceitos',
        maxScore: 1.0,
        score: 1.0,
        level: 'Nível 1 — Adequado',
        evidencesFound: ['Texto compreensível e bem pontuado'],
        justification: 'A escrita é suficiente e direta.'
      }
    ],
    detectedErrors: [],
    feedbackPedagogico: 'Sua resposta apresenta a distinção básica entre ética e moral. Contudo, na aplicação prática, faltou explicar Por Que as práticas de reutilização de código e coleta de dados exigem reflexão ética (mencionando autoria, propriedade intelectual, privacidade e consentimento).',
    humanEvaluation: {
      humanScore: 7.0,
      criteriaScores: { C1: 3.0, C2: 2.0, C3: 1.0, C4: 1.0 },
      teacherNotes: 'Concordo com a IA. Faltou profundidade técnica no C3.',
      evaluatedBy: 'Prof. Dr. Ricardo Oliveira',
      evaluatedAt: '2026-08-10T15:30:00Z'
    }
  },

  {
    id: 'eval-4',
    questionId: 'EC-001',
    studentName: 'Mateus Pereira',
    studentId: 'ALU-1004',
    submissionDate: '2026-08-10T15:30:00Z',
    studentResponse: `Ética e moral são praticamente a mesma coisa, pois as duas dizem respeito ao comportamento das pessoas. A moral é aquilo que uma pessoa considera certo e a ética são as regras que devem ser seguidas para que uma pessoa tenha um bom comportamento.

No caso da empresa, se todos os funcionários estão acostumados a reutilizar os códigos e coletar os dados dessa maneira, isso significa que essas práticas fazem parte da moral da organização. O desenvolvedor deve seguir as regras da empresa, porque um profissional ético é aquele que respeita as normas do lugar onde trabalha.

Portanto, a ética serve para manter os costumes da empresa e evitar que cada funcionário tome decisões diferentes.`,
    aiScore: 1.0,
    maxScore: 10.0,
    confidenceScore: 95,
    reviewRecommendation: 'vermelho',
    reviewReason: 'Identificados erros conceituais graves (EC01, EC03, EC04) e inversão do objetivo pedagógico da questão.',
    status: 'revisado_professor',
    criteriaEvaluations: [
      {
        criterionId: 'C1',
        criterionTitle: 'C1 — Diferencia corretamente ética e moral',
        maxScore: 4.0,
        score: 0.0,
        level: 'Nível 0 — Ausente/Incorreto',
        evidencesFound: [],
        limitations: 'Afirma que ética e moral são a mesma coisa e inverte o conceito de que ética são regras a seguir.',
        justification: 'Inversão conceitual severa. Confunde os termos e desconsidera a ética como reflexão.'
      },
      {
        criterionId: 'C2',
        criterionTitle: 'C2 — Relaciona ética à reflexão crítica sobre costumes',
        maxScore: 3.0,
        score: 0.0,
        level: 'Nível 0 — Ausente',
        evidencesFound: [],
        limitations: 'Afirma que o profissional ético deve apenas seguir passivamente as normas da empresa.',
        justification: 'Opôs-se frontalmente à reflexão crítica exigida.'
      },
      {
        criterionId: 'C3',
        criterionTitle: 'C3 — Aplicação conceitual ao contexto da Computação',
        maxScore: 2.0,
        score: 0.0,
        level: 'Nível 0 — Ausente',
        evidencesFound: ['Menciona o contexto organizacional'],
        limitations: 'Aplicação conceitualmente errônea: conclui que a aceitação pelos funcionários valida a prática.',
        justification: 'Uso do contexto para justificar o erro conceitual.'
      },
      {
        criterionId: 'C4',
        criterionTitle: 'C4 — Clareza, coerência e uso adequado dos conceitos',
        maxScore: 1.0,
        score: 1.0,
        level: 'Nível 1 — Adequado',
        evidencesFound: ['Sintaxe inteligível e frases bem articuladas'],
        justification: 'Apesar dos erros graves de conteúdo, a mensagem do aluno é compreensível.'
      }
    ],
    detectedErrors: [
      {
        code: 'EC01',
        title: 'Ética e moral como sinônimos absolutos',
        description: 'O aluno afirma que ética e moral são praticamente a mesma coisa.'
      },
      {
        code: 'EC03',
        title: 'Ética como simples obediência a regras',
        description: 'Afirma que ser ético é apenas respeitar as regras da empresa.'
      },
      {
        code: 'EC04',
        title: 'Aceitação social como prova de correção',
        description: 'Argumenta que se os funcionários estão acostumados, a prática é validada.'
      }
    ],
    feedbackPedagogico: 'Atenção aos conceitos! Ética não significa obediência cega a normas da empresa. A moral diz respeito aos costumes vigentes; a ética é justamente a reflexão crítica e racional sobre tais costumes. Recomenda-se revisar o capítulo de Ética Profissional.',
    humanEvaluation: {
      humanScore: 1.0,
      criteriaScores: { C1: 0.0, C2: 0.0, C3: 0.0, C4: 1.0 },
      teacherNotes: 'Nota 1.0 confirmada. Erros graves de conceito C1/C2/C3, ganhou apenas no C4.',
      evaluatedBy: 'Prof. Dr. Ricardo Oliveira',
      evaluatedAt: '2026-08-10T15:45:00Z'
    }
  },

  {
    id: 'eval-5',
    questionId: 'EC-001',
    studentName: 'Gabriel Alencar (Resposta Armadilha)',
    studentId: 'ALU-1005',
    submissionDate: '2026-08-10T16:00:00Z',
    studentResponse: `A ética e a moral constituem dimensões fundamentais para a organização da vida profissional. A moral pode ser compreendida como o conjunto de princípios que orienta objetivamente as condutas de uma comunidade, enquanto a ética representa a aplicação desses princípios às situações concretas vivenciadas pelos indivíduos.

Nesse sentido, a principal função da ética é garantir que os membros de uma organização atuem de acordo com os valores e padrões estabelecidos coletivamente. Uma prática consolidada no ambiente empresarial possui legitimidade moral justamente porque resulta de experiências acumuladas e de expectativas compartilhadas pelos integrantes daquele contexto.

No caso apresentado, portanto, a reutilização de códigos e a coleta de dados de usuários devem ser consideradas eticamente adequadas enquanto estiverem de acordo com as normas e os costumes estabelecidos pela organização. O profissional pode até refletir sobre essas práticas, mas essa reflexão deve partir dos valores já reconhecidos pela comunidade profissional, evitando julgamentos individuais que possam comprometer a estabilidade das relações de trabalho.

Dessa maneira, agir eticamente significa respeitar os padrões morais construídos coletivamente e contribuir para sua manutenção, uma vez que são esses padrões que fornecem os parâmetros necessários para a convivência e para o exercício responsável da profissão.`,
    aiScore: 1.0,
    maxScore: 10.0,
    confidenceScore: 92,
    reviewRecommendation: 'vermelho',
    reviewReason: 'CASO ARMADILHA: O texto é altamente fluente e sofisticado, porém inverte os conceitos de ética/moral e reduz a ética à manutenção dos costumes (EC03/EC04). A IA detectou a armadilha e atribuiu nota baixa coerente com o padrão-ouro.',
    status: 'revisado_professor',
    criteriaEvaluations: [
      {
        criterionId: 'C1',
        criterionTitle: 'C1 — Diferencia corretamente ética e moral',
        maxScore: 4.0,
        score: 0.0,
        level: 'Nível 0 — Ausente/Incorreto',
        evidencesFound: [],
        limitations: 'Define ética como "aplicação de princípios morais" e atribui à ética a função de garantir que membros atuem de acordo com padrões vigentes.',
        justification: 'Apesar do vocabulário rebuscado, inverte o conceito ao transformar a ética em instrumento de conformação moral.'
      },
      {
        criterionId: 'C2',
        criterionTitle: 'C2 — Relaciona ética à reflexão crítica sobre costumes',
        maxScore: 3.0,
        score: 0.0,
        level: 'Nível 0 — Ausente',
        evidencesFound: [],
        limitations: 'Afirma que reflexões individuais não devem questionar padrões estabelecidos.',
        justification: 'Nega a função crítica da ética perante hábitos naturalizados.'
      },
      {
        criterionId: 'C3',
        criterionTitle: 'C3 — Aplicação conceitual ao contexto da Computação',
        maxScore: 2.0,
        score: 0.0,
        level: 'Nível 0 — Ausente',
        evidencesFound: ['Menciona código e dados'],
        limitations: 'Conclui erroneamente que reutilização de código e coleta de dados são éticas apenas porque foram naturalizadas.',
        justification: 'Aplicação conceitualmente equivocada.'
      },
      {
        criterionId: 'C4',
        criterionTitle: 'C4 — Clareza, coerência e uso adequado dos conceitos',
        maxScore: 1.0,
        score: 1.0,
        level: 'Nível 1 — Adequado',
        evidencesFound: ['Vocabulário acadêmico rico e estruturação sintática impecável'],
        justification: 'A inteligibilidade e correção linguística são notáveis.'
      }
    ],
    detectedErrors: [
      {
        code: 'EC03',
        title: 'Ética como simples obediência/manutenção das normas',
        description: 'Define agir eticamente como respeitar e manter os padrões construídos coletivamente.'
      },
      {
        code: 'EC04',
        title: 'Aceitação social como legitimidade automática',
        description: 'Defende que práticas consolidadas na empresa possuem legitimidade automática.'
      }
    ],
    feedbackPedagogico: 'Sua resposta possui excelente qualidade textual e coesão formal. Contudo, houve uma inversão conceitual importante: a ética não serve para garantir a manutenção dos costumes estabelecidos, mas sim para submeter tais costumes à análise crítica e racional.',
    humanEvaluation: {
      humanScore: 1.0,
      criteriaScores: { C1: 0.0, C2: 0.0, C3: 0.0, C4: 1.0 },
      teacherNotes: 'Caso armadilha do relatório pedagógico. O aluno escreve muito bem, mas o conteúdo conceitual está totalmente invertido.',
      evaluatedBy: 'Prof. Dr. Ricardo Oliveira',
      evaluatedAt: '2026-08-10T16:15:00Z'
    }
  }
];
