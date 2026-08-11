import express from 'express';
import fs from 'fs';
import dotenv from 'dotenv';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { defaultQuestion, seedEvaluations } from './src/data/seedData';
import { Question, EvaluationResult, SystemStats } from './src/types';
import { evaluateAnswerWithGemini } from './src/server/evaluator';

const envLocalPath = path.resolve(process.cwd(), '.env.local');

if (fs.existsSync(envLocalPath)) {
  const localEnv = dotenv.parse(fs.readFileSync(envLocalPath));
  Object.entries(localEnv).forEach(([key, value]) => {
    if (!process.env[key]) {
      process.env[key] = value;
    }
  });
}

dotenv.config({ path: envLocalPath, override: false });
dotenv.config({ override: false });

// In-memory databases
let questionsStore: Question[] = [defaultQuestion];
let evaluationsStore: EvaluationResult[] = [...seedEvaluations];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // GET /api/questions
  app.get('/api/questions', (req, res) => {
    res.json(questionsStore);
  });

  // GET /api/questions/:id
  app.get('/api/questions/:id', (req, res) => {
    const q = questionsStore.find((item) => item.id === req.params.id);
    if (!q) {
      return res.status(404).json({ error: 'Questão não encontrada' });
    }
    res.json(q);
  });

  // POST /api/questions
  app.post('/api/questions', (req, res) => {
    const newQuestion: Question = req.body;
    if (!newQuestion.title || !newQuestion.enunciado || !newQuestion.gabaritoConceitual) {
      return res.status(400).json({ error: 'Campos obrigatórios faltando (title, enunciado, gabaritoConceitual)' });
    }
    if (!newQuestion.id) {
      newQuestion.id = 'Q-' + Date.now();
    }
    questionsStore.push(newQuestion);
    res.status(201).json(newQuestion);
  });

  // GET /api/evaluations
  app.get('/api/evaluations', (req, res) => {
    const questionId = req.query.questionId as string;
    let filtered = evaluationsStore;
    if (questionId) {
      filtered = filtered.filter((e) => e.questionId === questionId);
    }
    res.json(filtered);
  });

  // GET /api/evaluations/:id
  app.get('/api/evaluations/:id', (req, res) => {
    const evalItem = evaluationsStore.find((e) => e.id === req.params.id);
    if (!evalItem) {
      return res.status(404).json({ error: 'Avaliação não encontrada' });
    }
    res.json(evalItem);
  });

  // POST /api/evaluations/evaluate
  app.post('/api/evaluations/evaluate', async (req, res) => {
    try {
      const { questionId, studentResponse, studentName, studentId } = req.body;

      if (!studentResponse || typeof studentResponse !== 'string' || studentResponse.trim().length === 0) {
        return res.status(400).json({ error: 'A resposta do aluno não pode estar vazia.' });
      }

      const question = questionsStore.find((q) => q.id === (questionId || 'EC-001')) || defaultQuestion;

      const evaluation = await evaluateAnswerWithGemini(
        question,
        studentResponse,
        studentName || 'Aluno(a) Anônimo(a)',
        studentId || 'ALU-' + Math.floor(1000 + Math.random() * 9000)
      );

      // Prepend to store
      evaluationsStore.unshift(evaluation);

      res.status(200).json(evaluation);
    } catch (err: any) {
      console.error('Erro na avaliação IA:', err);
      res.status(500).json({
        error: err.message || 'Erro ao processar a avaliação via Inteligência Artificial.',
      });
    }
  });

  // PUT /api/evaluations/:id/human-override
  app.put('/api/evaluations/:id/human-override', (req, res) => {
    const evalIndex = evaluationsStore.findIndex((e) => e.id === req.params.id);
    if (evalIndex === -1) {
      return res.status(404).json({ error: 'Avaliação não encontrada' });
    }

    const { humanScore, criteriaScores, teacherNotes, evaluatedBy } = req.body;

    const existing = evaluationsStore[evalIndex];
    
    // Update criteria scores if provided
    if (criteriaScores && typeof criteriaScores === 'object') {
      existing.criteriaEvaluations = existing.criteriaEvaluations.map((c) => {
        if (criteriaScores[c.criterionId] !== undefined) {
          return {
            ...c,
            score: Number(criteriaScores[c.criterionId]),
          };
        }
        return c;
      });
    }

    existing.humanEvaluation = {
      humanScore: Number(humanScore) ?? existing.aiScore,
      criteriaScores: criteriaScores || {},
      teacherNotes: teacherNotes || 'Ajustado pelo professor.',
      evaluatedBy: evaluatedBy || 'Professor Responsável',
      evaluatedAt: new Date().toISOString(),
    };
    existing.status = 'revisado_professor';

    evaluationsStore[evalIndex] = existing;
    res.json(existing);
  });

  // DELETE /api/evaluations/reset
  app.post('/api/evaluations/reset', (req, res) => {
    evaluationsStore = [...seedEvaluations];
    res.json({ message: 'Banco de respostas resetado para as 5 respostas de referência padrão-ouro.', evaluations: evaluationsStore });
  });

  // GET /api/stats
  app.get('/api/stats', (req, res) => {
    const questionId = (req.query.questionId as string) || 'EC-001';
    const evals = evaluationsStore.filter((e) => e.questionId === questionId);

    const totalEvaluated = evals.length;
    let scoreSum = 0;
    const distribution = {
      range0_2: 0,
      range2_5: 0,
      range5_8: 0,
      range8_10: 0,
    };
    const statusCounts = {
      verde: 0,
      amarelo: 0,
      vermelho: 0,
    };

    const errorCountMap: Record<string, { title: string; count: number }> = {};
    const criteriaScoreSums: Record<string, { scoreSum: number; maxScore: number; title: string; count: number }> = {};

    evals.forEach((e) => {
      const score = e.humanEvaluation ? e.humanEvaluation.humanScore : e.aiScore;
      scoreSum += score;

      if (score <= 2.0) distribution.range0_2++;
      else if (score <= 5.0) distribution.range2_5++;
      else if (score <= 8.0) distribution.range5_8++;
      else distribution.range8_10++;

      statusCounts[e.reviewRecommendation]++;

      (e.detectedErrors || []).forEach((err) => {
        if (!errorCountMap[err.code]) {
          errorCountMap[err.code] = { title: err.title, count: 0 };
        }
        errorCountMap[err.code].count++;
      });

      (e.criteriaEvaluations || []).forEach((c) => {
        if (!criteriaScoreSums[c.criterionId]) {
          criteriaScoreSums[c.criterionId] = {
            scoreSum: 0,
            maxScore: c.maxScore,
            title: c.criterionTitle,
            count: 0,
          };
        }
        criteriaScoreSums[c.criterionId].scoreSum += c.score;
        criteriaScoreSums[c.criterionId].count++;
      });
    });

    const mostCommonErrors = Object.entries(errorCountMap)
      .map(([code, val]) => ({ code, title: val.title, count: val.count }))
      .sort((a, b) => b.count - a.count);

    const criteriaAverageScores: Record<string, { average: number; maxScore: number; title: string }> = {};
    Object.entries(criteriaScoreSums).forEach(([cId, val]) => {
      criteriaAverageScores[cId] = {
        average: val.count > 0 ? Math.round((val.scoreSum / val.count) * 10) / 10 : 0,
        maxScore: val.maxScore,
        title: val.title,
      };
    });

    const stats: SystemStats = {
      totalEvaluated,
      averageScore: totalEvaluated > 0 ? Math.round((scoreSum / totalEvaluated) * 10) / 10 : 0,
      maxScorePossible: 10.0,
      distribution,
      statusCounts,
      mostCommonErrors,
      criteriaAverageScores,
    };

    res.json(stats);
  });

  // Vite middleware for development vs static build in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
