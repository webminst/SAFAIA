import { GoogleGenAI, Type } from '@google/genai';
import { Question, EvaluationResult, CriterionEvaluation } from '../types';

let genAIClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not configured.');
    }
    genAIClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAIClient;
}

export async function evaluateAnswerWithGemini(
  question: Question,
  studentResponse: string,
  studentName: string = 'Aluno Sem Nome',
  studentId: string = 'ALU-' + Math.floor(1000 + Math.random() * 9000)
): Promise<EvaluationResult> {
  const prompt = `Você é um avaliador educacional universitário altamente capacitado e imparcial.
Sua função é avaliar a resposta dissertativa do aluno com base EXCLUSIVAMENTE no gabarito conceitual, rubrica de critérios e erros críticos fornecidos.

=== QUESTÃO ===
ID: ${question.id}
Título: ${question.title}
Área: ${question.area}
Pontuação Máxima: ${question.maxScore}
Enunciado:
${question.enunciado}

Objetivo de Aprendizagem:
${question.objetivoAprendizagem}

=== GABARITO CONCEITUAL ===
${question.gabaritoConceitual}

=== RUBRICA DE CRITÉRIOS DE AVALIAÇÃO ===
${question.rubric
  .map(
    (c) => `--- CRITÉRIO ${c.id}: ${c.title} (Peso Máximo: ${c.weight} pts) ---
Descrição: ${c.description}
Níveis de Desempenho:
${c.levels.map((l) => ` - ${l.levelName} (${l.score} pts): ${l.description}`).join('\n')}
Evidências Esperadas:
${c.expectedEvidences.map((e) => ` * ${e}`).join('\n')}`
  )
  .join('\n\n')}

=== ERROS CRÍTICOS A MONITORAR ===
${
  question.criticalErrors && question.criticalErrors.length > 0
    ? question.criticalErrors
        .map((e) => `[${e.code}] ${e.title}: ${e.description}`)
        .join('\n')
    : 'Nenhum cadastrado'
}

=== RESPOSTA DO ALUNO SUBMETIDA ===
"${studentResponse}"

=== INSTRUÇÕES ESPECÍFICAS DE AVALIAÇÃO ===
1. Avalie a equivalência semântica dos conceitos. Não exija palavras exatas do gabarito.
2. MANTENHA RIGOR CONCEITUAL: Se uma resposta for bem escrita, elegante e fluente, mas contiver ERROS CONCEITUAIS ou INVERSÕES (por exemplo, definir ética como obediência cega a costumes), a pontuação nos critérios conceituais (C1, C2, C3) DEVE SER 0.0, e no máximo atribuir 1.0 no critério de clareza textual (C4).
3. Para cada critério (${question.rubric.map((r) => r.id).join(', ')}):
   - Determine as evidências identificadas ou a falta delas.
   - Atribua a nota exata correspondente ao nível de desempenho.
   - Dê uma justificativa pedagógica objetiva.
4. Se identificar algum Erro Crítico (como EC01, EC03, EC04, etc.), relacione na lista 'detectedErrors'.
5. Calcule o 'confidenceScore' de 0 a 100.
6. Defina 'reviewRecommendation':
   - 'verde': Alta confiança, sem erros graves, evidências diretas.
   - 'amarelo': Confiança média, resposta ambígua ou com atendimento parcial.
   - 'vermelho': Erros conceituais graves, contradição com o gabarito ou texto 'armadilha' (redação bonita com conceito errado).
7. Forneça um 'feedbackPedagogico' direto e encorajador para o aluno em português.

Responda ESTRITAMENTE em formato JSON.`;

  try {
    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            aiScore: { type: Type.NUMBER, description: 'Nota total calculada (soma das notas dos critérios)' },
            maxScore: { type: Type.NUMBER, description: 'Nota máxima possível da questão' },
            confidenceScore: { type: Type.NUMBER, description: 'Índice de confiança da IA de 0 a 100' },
            reviewRecommendation: {
              type: Type.STRING,
              description: 'Recomendação: verde, amarelo ou vermelho',
            },
            reviewReason: { type: Type.STRING, description: 'Motivo da recomendação de revisão se não for verde' },
            criteriaEvaluations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  criterionId: { type: Type.STRING },
                  criterionTitle: { type: Type.STRING },
                  maxScore: { type: Type.NUMBER },
                  score: { type: Type.NUMBER },
                  level: { type: Type.STRING },
                  evidencesFound: { type: Type.ARRAY, items: { type: Type.STRING } },
                  limitations: { type: Type.STRING },
                  justification: { type: Type.STRING },
                },
                required: ['criterionId', 'score', 'maxScore', 'level', 'justification'],
              },
            },
            detectedErrors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  code: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
                required: ['code', 'title', 'description'],
              },
            },
            feedbackPedagogico: { type: Type.STRING },
          },
          required: [
            'aiScore',
            'maxScore',
            'confidenceScore',
            'reviewRecommendation',
            'criteriaEvaluations',
            'detectedErrors',
            'feedbackPedagogico',
          ],
        },
      },
    });

    const jsonText = response.text || '{}';
    const parsed = JSON.parse(jsonText);

    // Compute exact score sum to prevent hallucinated sum mismatch
    let calculatedTotal = 0;
    const mappedCriteria: CriterionEvaluation[] = (parsed.criteriaEvaluations || []).map((c: any) => {
      const criterionRef = question.rubric.find((r) => r.id === c.criterionId);
      const maxScore = criterionRef ? criterionRef.weight : c.maxScore || 1.0;
      const score = Math.min(maxScore, Math.max(0, Number(c.score) || 0));
      calculatedTotal += score;
      return {
        criterionId: c.criterionId || 'C1',
        criterionTitle: c.criterionTitle || criterionRef?.title || `Critério ${c.criterionId}`,
        maxScore,
        score: Math.round(score * 10) / 10,
        level: c.level || 'Atendeu',
        evidencesFound: Array.isArray(c.evidencesFound) ? c.evidencesFound : [],
        limitations: c.limitations || undefined,
        justification: c.justification || 'Avaliação efetuada por IA.',
      };
    });

    const finalScore = Math.round(calculatedTotal * 10) / 10;
    const reviewStatus = (parsed.reviewRecommendation as 'verde' | 'amarelo' | 'vermelho') || 'verde';

    const result: EvaluationResult = {
      id: 'eval-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      questionId: question.id,
      studentName,
      studentId,
      submissionDate: new Date().toISOString(),
      studentResponse,
      aiScore: finalScore,
      maxScore: question.maxScore,
      confidenceScore: Math.min(100, Math.max(0, parsed.confidenceScore || 90)),
      reviewRecommendation: reviewStatus,
      reviewReason: parsed.reviewReason || (reviewStatus !== 'verde' ? 'Revisão recomendada pela IA' : undefined),
      criteriaEvaluations: mappedCriteria,
      detectedErrors: parsed.detectedErrors || [],
      feedbackPedagogico: parsed.feedbackPedagogico || 'Sua resposta foi avaliada com base nos critérios estabelecidos.',
      status: 'ia_gerado',
    };

    return result;
  } catch (error: any) {
    console.error('Error calling Gemini for evaluation:', error);
    throw error;
  }
}
