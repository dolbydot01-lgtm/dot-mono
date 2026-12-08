#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { questionBank } from "../data/question-bank.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const papersDir = path.join(rootDir, "papers");

const SUBJECT_LABELS = {
  calculus: "微积分",
  "linear-algebra": "线性代数",
  probability: "概率论与数理统计"
};

const TYPE_LABELS = {
  choice: "单项选择题",
  fill: "填空题",
  solution: "解答题"
};

const QUOTAS = {
  choice: {
    points: 5,
    subjects: { calculus: 6, "linear-algebra": 2, probability: 2 }
  },
  fill: {
    points: 5,
    subjects: { calculus: 4, "linear-algebra": 1, probability: 1 }
  },
  solution: {
    subjects: { calculus: 4, "linear-algebra": 1, probability: 1 },
    pointsBySubject: { calculus: 10, "linear-algebra": 15, probability: 15 }
  }
};

function parseArgs(argv) {
  const args = { date: "", seed: "", force: false };
  for (let i = 0; i < argv.length; i += 1) {
    const value = argv[i];
    if (value === "--date") args.date = argv[++i] ?? "";
    else if (value === "--seed") args.seed = argv[++i] ?? "";
    else if (value === "--force") args.force = true;
    else if (value === "--help" || value === "-h") args.help = true;
    else throw new Error(`Unknown argument: ${value}`);
  }
  return args;
}

function shanghaiDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

function assertDate(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`Invalid date "${date}". Use YYYY-MM-DD.`);
  }
}

function hashString(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function stemFingerprint(stem) {
  return hashString(
    String(stem)
      .replace(/<[^>]*>/g, " ")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&")
      .replace(/\\left|\\right/g, "")
      .replace(/\s+/g, "")
      .toLowerCase()
  ).toString(16);
}

function validateQuestion(question) {
  const required = ["id", "subject", "topic", "difficulty", "type", "stem", "answer", "solution"];
  for (const key of required) {
    if (question[key] === undefined || question[key] === "") {
      throw new Error(`Question ${question.id ?? "(missing id)"} is missing "${key}".`);
    }
  }
  if (!SUBJECT_LABELS[question.subject]) {
    throw new Error(`Question ${question.id} has unknown subject "${question.subject}".`);
  }
  if (!TYPE_LABELS[question.type]) {
    throw new Error(`Question ${question.id} has unknown type "${question.type}".`);
  }
  if (!Array.isArray(question.solution.general) || question.solution.general.length === 0) {
    throw new Error(`Question ${question.id} must include solution.general.`);
  }
  if (question.type === "choice") {
    if (!Array.isArray(question.options) || question.options.length !== 4) {
      throw new Error(`Choice question ${question.id} must have exactly four options.`);
    }
    if (!Number.isInteger(question.answerIndex) || question.answerIndex < 0 || question.answerIndex > 3) {
      throw new Error(`Choice question ${question.id} has an invalid answerIndex.`);
    }
  }
}

async function readPapers() {
  await fs.mkdir(papersDir, { recursive: true });
  const entries = await fs.readdir(papersDir, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && /^\d{4}-\d{2}-\d{2}\.json$/.test(entry.name))
    .map((entry) => entry.name);
  return Promise.all(files.map(async (file) => {
    const raw = await fs.readFile(path.join(papersDir, file), "utf8");
    return JSON.parse(raw);
  }));
}

function usedQuestionIds(papers, ignoredPaperId) {
  const ids = new Set();
  const fingerprints = new Set();
  for (const paper of papers) {
    if (paper.id === ignoredPaperId) continue;
    for (const section of paper.sections ?? []) {
      for (const question of section.questions ?? []) {
        ids.add(question.id);
        fingerprints.add(stemFingerprint(question.stem));
      }
    }
  }
  return { ids, fingerprints };
}

function chooseQuestions(type, quotas, used, seed) {
  const selected = [];
  for (const [subject, count] of Object.entries(quotas.subjects)) {
    const candidates = questionBank
      .filter((question) => question.type === type && question.subject === subject)
      .filter((question) => !used.ids.has(question.id))
      .filter((question) => !used.fingerprints.has(stemFingerprint(question.stem)))
      .sort((a, b) => {
        const ah = hashString(`${seed}:${a.id}`);
        const bh = hashString(`${seed}:${b.id}`);
        return ah - bh || a.id.localeCompare(b.id);
      });
    if (candidates.length < count) {
      throw new Error(
        `Not enough unused ${TYPE_LABELS[type]} questions for ${SUBJECT_LABELS[subject]}: ` +
        `need ${count}, available ${candidates.length}. Add ${count - candidates.length} more question(s).`
      );
    }
    selected.push(...candidates.slice(0, count));
  }
  return selected;
}

function assignPoints(question, type) {
  const points = type === "solution"
    ? QUOTAS.solution.pointsBySubject[question.subject]
    : QUOTAS[type].points;
  return { ...question, points };
}

function buildSection(type, questions) {
  const points = questions.reduce((sum, question) => sum + question.points, 0);
  const count = questions.length;
  const lead = type === "choice"
    ? `本大题共 ${count} 小题，每小题 5 分，共 ${points} 分。在每小题给出的四个选项中，只有一项符合题目要求。`
    : type === "fill"
      ? `本大题共 ${count} 小题，每小题 5 分，共 ${points} 分。请把答案写在横线上。`
      : `本大题共 ${count} 小题，共 ${points} 分。解答应写出文字说明、证明过程或演算步骤。`;
  return {
    id: type,
    title: TYPE_LABELS[type],
    instructions: lead,
    points,
    questions
  };
}

async function writeJson(file, value) {
  await fs.writeFile(file, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

async function rebuildBrowserBundle(papers) {
  const ordered = [...papers].sort((a, b) => b.id.localeCompare(a.id));
  const bundle = `// Generated by scripts/generate-paper.mjs. Do not edit by hand.\nwindow.MATH_PAPERS = ${JSON.stringify(ordered, null, 2)};\n`;
  await fs.writeFile(path.join(papersDir, "all-papers.js"), bundle, "utf8");
  await writeJson(path.join(papersDir, "index.json"), ordered.map((paper) => ({
    id: paper.id,
    title: paper.title,
    generatedAt: paper.generatedAt,
    totalPoints: paper.totalPoints,
    durationMinutes: paper.durationMinutes,
    questionCount: paper.sections.reduce((sum, section) => sum + section.questions.length, 0)
  })));
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log("Usage: node scripts/generate-paper.mjs [--date YYYY-MM-DD] [--seed TEXT] [--force]");
    return;
  }
  const date = args.date || shanghaiDate();
  assertDate(date);
  const seed = args.seed || date;
  for (const question of questionBank) validateQuestion(question);
  const ids = questionBank.map((question) => question.id);
  if (new Set(ids).size !== ids.length) throw new Error("Question bank contains duplicate IDs.");
  const stems = questionBank.map((question) => stemFingerprint(question.stem));
  if (new Set(stems).size !== stems.length) throw new Error("Question bank contains duplicate or near-identical stems.");

  const paperPath = path.join(papersDir, `${date}.json`);
  const papers = await readPapers();
  const exists = papers.some((paper) => paper.id === date);
  if (exists && !args.force) {
    throw new Error(`Paper ${date} already exists. Use --force to regenerate it.`);
  }
  const used = usedQuestionIds(papers, date);
  const choice = chooseQuestions("choice", QUOTAS.choice, used, seed)
    .map((question) => assignPoints(question, "choice"));
  const fill = chooseQuestions("fill", QUOTAS.fill, used, seed)
    .map((question) => assignPoints(question, "fill"));
  const solution = chooseQuestions("solution", QUOTAS.solution, used, seed)
    .map((question) => assignPoints(question, "solution"));

  const sections = [
    buildSection("choice", choice),
    buildSection("fill", fill),
    buildSection("solution", solution)
  ];
  const totalPoints = sections.reduce((sum, section) => sum + section.points, 0);
  if (totalPoints !== 150) throw new Error(`Unexpected total points: ${totalPoints}`);

  const subjectPoints = { calculus: 0, "linear-algebra": 0, probability: 0 };
  for (const section of sections) {
    for (const question of section.questions) subjectPoints[question.subject] += question.points;
  }
  if (subjectPoints.calculus !== 90 || subjectPoints["linear-algebra"] !== 30 || subjectPoints.probability !== 30) {
    throw new Error(`Unexpected subject distribution: ${JSON.stringify(subjectPoints)}`);
  }

  const paper = {
    version: 1,
    id: date,
    title: "全国硕士研究生招生考试数学（三）模拟试卷",
    subtitle: `数学（三）模拟试题 · ${date}`,
    generatedAt: new Date().toISOString(),
    durationMinutes: 180,
    totalPoints: 150,
    seed,
    subjectPoints,
    sections
  };
  await writeJson(paperPath, paper);
  const nextPapers = [...papers.filter((item) => item.id !== date), paper];
  await rebuildBrowserBundle(nextPapers);
  console.log(`Generated papers/${date}.json: ${sections.reduce((sum, section) => sum + section.questions.length, 0)} questions, ${totalPoints} points.`);
}

main().catch((error) => {
  console.error(`Paper generation failed: ${error.message}`);
  process.exitCode = 1;
});
