import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { SubjectId } from './src/domain/types.ts';
import { sanitizeForLLM } from './src/domain/progress.ts';
import { buildDeterministicHomeworkLadder } from './src/domain/homeworkTemplates.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_SUBJECTS: Set<SubjectId> = new Set([
  'math',
  'russian',
  'belarusian',
  'english',
  'world',
]);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', mode: 'deterministic-pedagogical-engine' });
  });

  const exportArchivePath = '/tmp/atlas_znaniy_project.zip';
  app.get('/api/export-status', (_req, res) => {
    return res.json({ available: fs.existsSync(exportArchivePath) });
  });

  app.get('/export/atlas_znaniy_project.zip', (_req, res) => {
    if (!fs.existsSync(exportArchivePath)) {
      return res.status(404).json({ error: 'Archive not found' });
    }
    res.setHeader('Content-Type', 'application/zip');
    return res.download(exportArchivePath, 'atlas_znaniy_project.zip');
  });

  app.post('/api/homework-ladder', (req, res) => {
    const rawSubject = String(req.body?.subject ?? '') as SubjectId;
    const rawProblem = String(req.body?.problemText ?? '').trim();

    if (!ALLOWED_SUBJECTS.has(rawSubject)) {
      return res.status(400).json({ error: 'Выберите один из пяти предметов 3 класса.' });
    }
    if (rawProblem.length < 6 || rawProblem.length > 600) {
      return res.status(400).json({
        error: 'Напишите условие задания длиной от 6 до 600 символов.',
      });
    }

    const sanitizedProblem = sanitizeForLLM(rawProblem);
    const ladder = buildDeterministicHomeworkLadder(rawSubject, sanitizedProblem);
    return res.json(ladder);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Atlas Znaniy server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
