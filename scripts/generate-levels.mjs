import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const questionPath = path.resolve(__dirname, "../question.txt");
const outputPath = path.resolve(__dirname, "../src/data/levels.ts");

const COLOR_MAP = {
  紅色: "#ef4444",
  藍色: "#3b82f6",
  綠色: "#22c55e",
  黃色: "#eab308",
  橘色: "#f97316",
  紫色: "#8b5cf6"
};

const SHAPE_MAP = {
  圓形: "●",
  三角形: "▲",
  正方形: "■",
  星形: "★",
  愛心形: "♥"
};

function parseArgs(argv) {
  const out = {};
  for (const token of argv) {
    if (!token.startsWith("--")) continue;
    const clean = token.slice(2);
    if (clean.includes("=")) {
      const [key, ...rest] = clean.split("=");
      out[key] = rest.join("=");
    } else {
      out[clean] = "true";
    }
  }
  return out;
}

function cleanText(text) {
  return text
    .replace(/\[\[.*?\]\(.*?\)\]/g, "")
    .replace(/\[[^\]]*?\]\([^)]*?\)/g, "")
    .replace(/\]\。?/g, "。")
    .replace(/\$\s*/g, "")
    .replace(/\\text\{C\}/g, "C")
    .replace(/\*\*/g, "")
    .replace(/^\*\s*/gm, "")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s+([，。！？；：])/g, "$1")
    .trim();
}

function normalizeAnswer(raw) {
  const cleaned = cleanText(raw);
  const num = cleaned.match(/(\d{1,3}(?:,\d{3})?)/);
  if (num) return num[1].replace(/,/g, "");

  const color = Object.keys(COLOR_MAP).find((c) => cleaned.includes(c));
  if (color) return color;

  const shape = Object.keys(SHAPE_MAP).find((s) => cleaned.includes(s));
  if (shape) return shape;

  if (cleaned.includes("大")) return "大";
  if (cleaned.includes("小")) return "小";
  if (cleaned.includes("潮濕")) return "潮濕的路面";
  if (cleaned.includes("力")) return "力";
  if (cleaned.includes("活塞")) return "活塞";

  return cleaned.split(/[，。；：]/)[0].trim() || "正確答案";
}

function extractBlocks(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let current = null;

  for (const line of lines) {
    const heading = line.match(/^###\s+\d+\.\s*(.+)$/);
    if (heading) {
      if (current) blocks.push(current);
      current = { title: cleanText(heading[1]), lines: [] };
      continue;
    }
    if (current) current.lines.push(line);
  }
  if (current) blocks.push(current);
  return blocks;
}

function findAnswerFromText(text) {
  const cleaned = cleanText(text);
  const sequence = cleaned.match(
    /(?:\d+\.\s*)?([^→，。；]+?)\s*(?:→|->)\s*(?:\d+\.\s*)?([^→，。；]+?)\s*(?:→|->)\s*(?:\d+\.\s*)?([^→，。；]+)/
  );
  if (sequence) {
    return `${sequence[1].trim()}→${sequence[2].trim()}→${sequence[3].trim()}`;
  }
  const equalNum = cleaned.match(/等於\s*(\d{1,3}(?:,\d{3})?)/);
  if (equalNum) {
    return equalNum[1].replace(/,/g, "");
  }
  const finalNum = cleaned.match(/最後(?:增加)?到\s*(\d{1,3}(?:,\d{3})?)/);
  if (finalNum) {
    return finalNum[1].replace(/,/g, "");
  }
  const toNum = cleaned.match(/到\s*(\d{1,3}(?:,\d{3})?)/);
  if (toNum) {
    return toNum[1].replace(/,/g, "");
  }
  return normalizeAnswer(cleaned);
}

function extractAnswerFromAnswerLine(answerRaw, prompt, blockTitle, wholeText) {
  const cleanedRaw = cleanText(answerRaw);
  const gapNum = prompt.match(/空隙長度是\s*(\d{1,3})/);
  if (gapNum) return gapNum[1];

  const countTo = cleanText(`${wholeText} ${answerRaw}`).match(/從\s*\d+\s*數到\s*(\d{1,3}(?:,\d{3})?)/);
  if (countTo) return countTo[1].replace(/,/g, "");

  const boldTokens = [...answerRaw.matchAll(/\*\*([^*]+)\*\*/g)].map((m) => normalizeAnswer(m[1]));
  if (cleanedRaw.includes("等於") && boldTokens.length > 0) {
    return boldTokens[boldTokens.length - 1];
  }
  if (cleanedRaw.includes("最後") && boldTokens.length > 0) {
    return boldTokens[boldTokens.length - 1];
  }
  if (boldTokens.length > 0) {
    return boldTokens[0];
  }

  if (prompt.includes("活塞") || blockTitle.includes("活塞")) return "活塞";
  return findAnswerFromText(answerRaw);
}

function extractQuestions(block) {
  const text = block.lines.join("\n");
  const entries = [];

  const subRegex = /([^\n。！？]*?[\?？])\s*（(?:估計)?答案：\*\*([^*]+)\*\*）/g;
  let subMatch = subRegex.exec(text);
  while (subMatch) {
    entries.push({
      prompt: cleanText(subMatch[1]),
      answer: normalizeAnswer(subMatch[2])
    });
    subMatch = subRegex.exec(text);
  }

  if (entries.length > 0) return entries;

  const qLineMatch = text.match(/\*\s*\*\*問題：\*\*\s*([^\n]+)/);
  let prompt = qLineMatch ? cleanText(qLineMatch[1]) : "";
  if (!prompt) prompt = cleanText(block.title);

  const answerLineMatch = text.match(/\*\s*\*\*(?:答案|過程|互動)：\*\*\s*([^\n]+)/);
  const answer = answerLineMatch
    ? extractAnswerFromAnswerLine(answerLineMatch[1], prompt, block.title, text)
    : findAnswerFromText(text);

  entries.push({ prompt, answer });
  return entries;
}

function classifyAnimationType(title, prompt) {
  const t = `${title} ${prompt}`;
  if (/長度|測量|直徑|體積|容量|估算/.test(t)) return "measure";
  if (/溫度|融化|熱|熔/.test(t)) return "temperature";
  if (/順序|步驟|組裝|流程/.test(t)) return "sequence";
  if (/力|動量|摩擦|拉動|推/.test(t)) return "force";
  if (/形狀|輪胎|幾何|全等|圓/.test(t)) return "shape";
  if (/顏色/.test(t)) return "color";
  if (/數|計數|加法|比較|幾|數字/.test(t)) return "count";
  return "story";
}

function classifyTopic(prompt, answer, animationType) {
  if (Object.keys(COLOR_MAP).some((c) => prompt.includes(c) || answer.includes(c))) return "color";
  if (Object.keys(SHAPE_MAP).some((s) => prompt.includes(s) || answer.includes(s))) return "shape";
  if (animationType === "shape") return "shape";
  if (/大|小|長|短/.test(prompt) && !/\d/.test(answer)) return "size";
  return "count";
}

function numberOptions(answerNum) {
  const n = Number.parseInt(answerNum, 10);
  const candidates = new Set([n, Math.max(1, n - 1), n + 1, n + 2, Math.max(1, n - 2)]);
  const opts = [...candidates].slice(0, 3).map(String);
  if (!opts.includes(String(n))) opts[0] = String(n);
  return opts;
}

function genericOptions(answer, animationType) {
  if (animationType === "force") {
    return [answer, "速度", "重量"];
  }
  if (animationType === "sequence") {
    if (answer.includes("→")) {
      const parts = answer.split("→");
      if (parts.length === 3) {
        return [
          answer,
          `${parts[1]}→${parts[0]}→${parts[2]}`,
          `${parts[0]}→${parts[2]}→${parts[1]}`
        ];
      }
    }
    return [answer, "先做第二步", "先做第三步"];
  }
  if (animationType === "temperature") return [answer, "10", "100"];
  if (animationType === "measure") return [answer, "3", "9"];
  if (animationType === "shape") return [answer, "圓形", "三角形"];
  if (animationType === "story") return [answer, "輪胎", "引擎"];
  return [answer, "速度", "方向"];
}

function buildOptions(answer, topic, animationType, prompt) {
  if (topic === "color") {
    const correct = Object.keys(COLOR_MAP).find((c) => answer.includes(c)) ?? "紅色";
    const others = Object.keys(COLOR_MAP).filter((c) => c !== correct).slice(0, 2);
    return [correct, ...others].map((label) => ({
      label,
      visual: { kind: "color", value: COLOR_MAP[label] }
    }));
  }

  if (topic === "shape") {
    const correct = Object.keys(SHAPE_MAP).find((s) => answer.includes(s)) ?? "圓形";
    const others = Object.keys(SHAPE_MAP).filter((s) => s !== correct).slice(0, 2);
    return [correct, ...others].map((label) => ({
      label,
      visual: { kind: "shape", value: SHAPE_MAP[label] }
    }));
  }

  if (topic === "size") {
    const correct = answer.includes("大") ? "大" : "小";
    return [
      { label: "小", visual: { kind: "size", value: "small" } },
      { label: "大", visual: { kind: "size", value: "large" } }
    ].sort((a, b) => (a.label === correct ? -1 : b.label === correct ? 1 : 0));
  }

  const numMatch = answer.match(/^\d+$/);
  if (numMatch) {
    if (animationType === "measure") {
      const nums = [...prompt.matchAll(/\d{1,3}/g)].map((m) => m[0]);
      const uniquePromptNums = [...new Set(nums)];
      if (uniquePromptNums.length >= 3) {
        const contextual = [uniquePromptNums[1], uniquePromptNums[2], answer];
        const uniqueContextual = [...new Set(contextual)].slice(0, 3);
        if (uniqueContextual.length === 3) {
          return uniqueContextual.map((label) => ({
            label,
            visual: { kind: "number", value: label }
          }));
        }
      }
    }

    const visualKind = animationType === "count" ? "count" : "number";
    return numberOptions(answer).map((label) => ({
      label,
      visual: { kind: visualKind, value: label }
    }));
  }

  return genericOptions(answer, animationType).map((label) => ({ label }));
}

function deriveSequenceSteps(prompt, answer) {
  const fromAnswer = answer.includes("→")
    ? answer.split("→").map((s) => s.trim()).filter(Boolean)
    : [];
  if (fromAnswer.length >= 3) return fromAnswer.slice(0, 3);

  const split = prompt.split("：");
  if (split.length < 2) return [];
  const items = split[1]
    .split(/[、，]/)
    .map((s) => s.replace(/[。！？\s]/g, ""))
    .filter(Boolean);
  if (items.length < 3) return [];

  const first = items.includes(answer) ? answer : items[0];
  return [first, ...items.filter((i) => i !== first)].slice(0, 3);
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function parseQuestionBank(text, maxCount) {
  const blocks = extractBlocks(text);
  const levels = [];
  const used = new Set();

  for (const block of blocks) {
    const questions = extractQuestions(block);
    if (questions.length === 0) continue;
    const q = questions[0];
    const prompt = cleanText(q.prompt);
    const answer = q.answer.includes("→") ? cleanText(q.answer) : normalizeAnswer(q.answer);
    if (!prompt || !answer) continue;

    const animationType = classifyAnimationType(block.title, prompt);
    const topic = classifyTopic(prompt, answer, animationType);
    const signature = `${block.title}|${prompt}|${answer}`;
    if (used.has(signature)) continue;
    used.add(signature);

    const sequenceSteps = animationType === "sequence" ? deriveSequenceSteps(prompt, answer) : [];
    const optionsRaw =
      sequenceSteps.length >= 3
        ? sequenceSteps.map((label) => ({ label }))
        : buildOptions(answer, topic, animationType, prompt);
    const shuffled = shuffle(optionsRaw).map((opt, idx) => ({
      id: ["a", "b", "c"][idx] ?? String.fromCharCode(97 + idx),
      ...opt
    }));
    const correctOptionId = shuffled.find((o) => o.label === answer)?.id ?? "a";

    levels.push({
      id: `level-${levels.length + 1}`,
      topic,
      animationType,
      title: block.title,
      prompt,
      hint: `提示：想想關鍵字「${answer}」。`,
      narratorHint: `${prompt} 請選 ${answer}。`,
      ...(sequenceSteps.length >= 3 ? { sequenceSteps } : {}),
      options: shuffled,
      correctOptionId
    });
    if (levels.length >= maxCount) return levels;
  }
  return levels;
}

function toTs(levels) {
  return `import type { Level } from "../types/game";\n\nexport const levels: Level[] = ${JSON.stringify(
    levels,
    null,
    2
  )};\n`;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const count = Math.max(1, Number.parseInt(args.count ?? "27", 10) || 27);
  const text = fs.readFileSync(questionPath, "utf8");
  const levels = parseQuestionBank(text, count);
  fs.writeFileSync(outputPath, toTs(levels), "utf8");
  console.log(`[generate-levels] generated ${levels.length} levels from question.txt`);
}

main();
