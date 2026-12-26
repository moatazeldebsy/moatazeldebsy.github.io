import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase3Lessons: Record<number, QaLesson> = {
  21: lesson(
    "A model doesn't know your handbook, your products or yesterday's decision. Retrieval-augmented generation (RAG) solves this in a simple way: search for the right text first, then ask the model to answer with it.",
    [
      ["How it works", "The idea has two parts, and they can fail separately.", [
        "Retrieval: find the few pieces of text that could answer the question",
        "Generation: give them to the model together with the question",
      ]],
      ["Do you need it?", "Try the simple way first. If all your documents fit into the context window, send them all. It costs more for each question, but there is no search to build or to get wrong. RAG becomes useful when you have more text than fits, when it changes often, or when people may see different documents."],
      ["What it doesn't solve", "RAG can't fix outdated or contradictory documents. It will quote them politely. It is also weak at questions about everything at once, such as \"How many contracts end this year?\" That is a job for a database."],
    ],
    [free.contextualRetrieval, free.patterns, free.msGenAi],
    "Choose a folder of documents you know well and write down ten questions people really ask about it. Mark which ones have a clear answer in the text. You will use them until Day 30.",
  ),
  22: lesson(
    "How can a computer know that \"I can't sign in\" and \"login problem\" mean almost the same? An embedding model turns a text into a long list of numbers. Texts with similar meanings get similar numbers.",
    [
      ["Numbers with a direction", "Think of each text as an arrow. If two arrows point in nearly the same direction, the texts are related. Cosine similarity measures this. Close to 1 means very similar, and close to 0 means unrelated. The numbers are invented.", [], code("typescript", `function similarity(a: number[], b: number[]) {
  const dot = a.reduce((sum, value, i) => sum + value * b[i], 0);
  const length = (v: number[]) => Math.sqrt(v.reduce((sum, x) => sum + x * x, 0));
  return dot / (length(a) * length(b));
}

// Real embeddings have hundreds of numbers. Three are enough to see the idea.
const signIn = [0.9, 0.1, 0.2];
const login = [0.8, 0.2, 0.1];
const invoice = [0.1, 0.9, 0.3];

console.log(similarity(signIn, login).toFixed(2)); // 0.99
console.log(similarity(signIn, invoice).toFixed(2)); // 0.27`)],
      ["Choosing an embedding model", "Embedding models are separate from chat models, and several providers offer them. Compare them with your own ten questions.", [
        "Does it support the languages your documents use?",
        "How long may one text be?",
        "What does it cost, and where is the data processed?",
      ]],
      ["Two things to remember", "Numbers from different models can't be compared. If you change the model, you must process all documents again. And similar doesn't mean correct: \"You can cancel\" and \"You can't cancel\" are very close to each other."],
    ],
    [free.embeddings, free.pgvector, free.msGenAi],
    "Run the example and change the numbers until all three texts are equally similar. Then write down two sentences from your work that sound alike but mean the opposite.",
  ),
  23: lesson(
    "Most weak RAG systems don't have a search problem. They have a document problem. Broken tables, repeated page footers and five versions of the same policy confuse every search.",
    [
      ["Clean before you search", "Open the extracted text of a few documents and read it. You will find the problems within minutes.", [
        "Remove menus, footers and page numbers",
        "Keep headings, because they give the text its meaning",
        "Check that tables are still readable",
        "Decide what to do with images and scans",
      ]],
      ["Store information about the text", "Save details next to every document. You will need them for filters, for links to the source and for access rights.", [], code("json", `{
  "title": "Parental leave policy",
  "url": "https://intranet.example/hr/parental-leave",
  "owner": "HR",
  "updated": "2026-03-12",
  "language": "en",
  "access": ["all-employees"]
}`)],
      ["Plan for change", "Documents are edited and deleted. Decide how your system notices this, how fast it has to react and how an old version disappears. A deleted document that still gives answers is a serious error, especially when it contained personal data."],
      ["Fix the source", "If two documents contradict each other, no prompt can decide which one is right. Tell the owner. Improving the documents helps every reader, with or without AI."],
    ],
    [free.contextualRetrieval, free.doraDocs],
    "Extract the text of three documents from your folder and read the raw result. List everything that would confuse a reader, and fix the most common problem.",
  ),
  24: lesson(
    "You rarely want to give the model a 40-page document for one question. So you split it into smaller pieces, called chunks. How you split decides what the search is able to find.",
    [
      ["Too small or too large", "A tiny chunk loses its meaning: \"This takes 14 days\" is useless if nobody knows what \"this\" is. A huge chunk mixes many topics, and none of them stands out. A few paragraphs are a good place to start."],
      ["Follow the structure", "Split at headings and paragraphs, not after a fixed number of characters. This small function does it for Markdown and keeps the heading with its text.", [], code("typescript", `export function splitByHeading(title: string, markdown: string) {
  return markdown
    .split(/^(?=## )/m)
    .map((section) => section.trim())
    .filter(Boolean)
    .map((section) => \`\${title}\\n\${section}\`);
}

const text = "Intro text.\\n\\n## Notice period\\nIt is 14 days.\\n\\n## Refunds\\nWe refund the rest.";
console.log(splitByHeading("Cancellation policy", text));`)],
      ["Give every chunk its context", "The example adds the document title to each piece. Now \"It is 14 days\" belongs to the notice period in the cancellation policy. Anthropic describes a stronger version of this idea, where a model writes a short explanation for every chunk before it is stored."],
      ["Test instead of guessing", "There is no size that is right for everyone. Take your ten questions, try two ways of splitting and look at which one finds the right piece more often. Day 29 shows how to measure it."],
    ],
    [free.chunking, free.contextualRetrieval],
    "Split one of your documents and read five random chunks. Could a stranger understand each of them without the rest? Improve the split until the answer is yes.",
  ),
  25: lesson(
    "You need a place to store the chunks and to find the nearest ones quickly. There are many special vector databases. If you already run PostgreSQL, one extension is often enough to begin with.",
    [
      ["Vector search in PostgreSQL", "The pgvector extension adds a column type for embeddings. Set the number to the size your embedding model returns. The operator <=> measures the cosine distance, so the smallest value is the best match.", [], code("sql", `CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE chunks (
  id         bigserial PRIMARY KEY,
  document   text NOT NULL,
  url        text NOT NULL,
  access     text NOT NULL,
  content    text NOT NULL,
  embedding  vector(1024) NOT NULL
);

CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops);

-- $1 = embedding of the question, $2 = groups of the current user
SELECT document, url, content
FROM chunks
WHERE access = ANY($2)
ORDER BY embedding <=> $1
LIMIT 5;`)],
      ["Filter by permission in the database", "The WHERE line is the most important one. If you search everything and filter later, or ask the model not to mention secret documents, private text has already left its safe place. A user should only ever search what they may read."],
      ["When to use something else", "Consider a dedicated system when you have many millions of chunks, very strict speed targets, or a team that already runs one. Until then, one database is easier to back up, secure and understand."],
    ],
    [free.pgvector, free.indexLuke, free.boring],
    "Draw the path of one question through your system: user, search, model, answer. Mark the exact place where permissions are checked.",
  ),
  26: lesson(
    "Vector search understands meaning, but it can miss an exact error code, a product number or a name. Keyword search is the opposite. Use both, and each covers the other's weakness.",
    [
      ["Where each one wins", "Look at your ten questions and decide which kind they are.", [
        "Keyword: \"error E-4012\", \"invoice 88213\", rare names and abbreviations",
        "Vector: \"I can't get into my account\", questions in other words or another language",
      ]],
      ["Merging two lists", "The scores of the two searches can't be compared. The position can. Reciprocal rank fusion gives points for a high position in each list and adds them up.", [], code("typescript", `export function mergeResults(lists: string[][], k = 60) {
  const scores = new Map<string, number>();
  for (const list of lists) {
    list.forEach((id, position) => {
      scores.set(id, (scores.get(id) ?? 0) + 1 / (k + position + 1));
    });
  }
  return [...scores].sort((a, b) => b[1] - a[1]).map(([id]) => id);
}

const keyword = ["doc-7", "doc-2", "doc-9"];
const vector = ["doc-2", "doc-5", "doc-7"];
console.log(mergeResults([keyword, vector])); // doc-2 and doc-7 come first`)],
      ["Improve the question", "People write \"doesn't work, help\". In a chat, they write \"and for students?\" A small model can turn this into a complete search question, using the conversation so far. Keep the original question too, and search for both."],
    ],
    [free.contextualRetrieval, free.pgvector],
    "Run your ten questions through a normal keyword search first. Note which ones already work. For those, you don't need AI to find the document.",
  ),
  27: lesson(
    "A fast search is good at finding 50 texts that might fit. It is less good at putting the best one first. A reranker is a second, slower step that reads the question and each text together and sorts them again.",
    [
      ["Search wide, then choose", "The two steps have different jobs. The first must not miss the right text. The second must remove the wrong ones.", [
        "Search: 30 to 100 results, very fast",
        "Rerank: compare each of them with the question",
        "Send: only the best 5 or so go to the model",
      ]],
      ["Is it worth it?", "Reranking adds time and cost to every question. It helps when the right text is among your results but not near the top. If the right text isn't found at all, a reranker can't help, and you should improve the documents, the chunks or the search."],
      ["A simple version", "Special reranking models are the usual choice. For a first test, you can also ask a small language model to choose the useful texts and return their numbers. Measure before and after, and keep it only if your test questions get better."],
    ],
    [free.rerankers, free.contextualRetrieval],
    "For each of your ten questions, look at where the right text appears: in the top 5, in the top 50 or nowhere. This tells you if you need a reranker or a better search.",
  ),
  28: lesson(
    "An answer without a source asks for blind trust. An answer with a source can be checked with one click. It also makes the model stay closer to the text, and shows you quickly when the search went wrong.",
    [
      ["Ask for citations", "Some APIs can return the exact passages an answer is based on. In this example, each part of the answer comes with the quoted text.", [], code("typescript", `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const response = await client.messages.create({
  model: "claude-sonnet-5-6",
  max_tokens: 16000,
  messages: [
    {
      role: "user",
      content: [
        {
          type: "document",
          title: "Cancellation policy",
          source: { type: "text", media_type: "text/plain", data: "You can cancel within 14 days. We refund unused days." },
          citations: { enabled: true },
        },
        { type: "text", text: "How long do I have to cancel? If the document doesn't say, tell me." },
      ],
    },
  ],
});

for (const block of response.content) {
  if (block.type !== "text") continue;
  console.log(block.text);
  for (const citation of block.citations ?? []) console.log("  Source:", citation.cited_text);
}`)],
      ["Make \"I don't know\" a good answer", "Decide what users see when nothing fits: a clear sentence, the closest documents and a person to ask. This is a better experience than an invented rule about parental leave."],
      ["Check the sources too", "A link doesn't prove that the text says what the answer claims. Test a sample by hand. If you build your own citations, check in code that every quoted passage really exists in the document."],
    ],
    [free.citations, free.hallucinations],
    "Write two questions your documents can't answer. Test if your assistant admits it. If it doesn't, improve the instruction and test again.",
  ),
  29: lesson(
    "\"The assistant gave a wrong answer\" isn't a diagnosis. Either the search didn't find the right text, or the model didn't use it well. These problems have different solutions, so measure them separately.",
    [
      ["Measure the search first", "For every test question, write down which document contains the answer. Then count how often it is among the results. This is called recall.", [], code("typescript", `type Case = { question: string; expected: string; found: string[] };

export function recallAt(k: number, cases: Case[]) {
  const hits = cases.filter((c) => c.found.slice(0, k).includes(c.expected)).length;
  return hits / cases.length;
}

const cases: Case[] = [
  { question: "How long is the notice period?", expected: "policy", found: ["faq", "policy", "terms"] },
  { question: "Who approves travel?", expected: "travel", found: ["policy", "faq", "terms"] },
];

console.log("Recall at 3:", recallAt(3, cases)); // 0.5`)],
      ["Then measure the answer", "Use only the questions where the right text was found, and ask two things.", [
        "Is everything in the answer supported by the text?",
        "Does it answer the question that was asked?",
      ]],
      ["Sort your failures", "Look at 20 bad answers and give each one a cause: missing document, bad split, not found, found but ignored, or an unclear question. Work on the largest group first. This hour is worth more than a week of trying new tools."],
    ],
    [free.evalsFaq, free.fieldGuide, free.patterns],
    "Extend your ten questions to 20 and add the expected document to each. Calculate the recall for the top 5 results and write it down. This is your baseline.",
  ),
  30: lesson(
    "Today you build a small assistant for one folder. This version uses keyword search only, so it runs without a database or an embedding service. It is a complete RAG system, and an honest baseline for every improvement.",
    [
      ["The complete program", "Put some Markdown files in a folder called docs. Run it with npx tsx ask.ts \"How long is the notice period?\"", [], code("typescript", `import { readdirSync, readFileSync } from "node:fs";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const question = process.argv[2];

// 1. Load and split
const chunks = readdirSync("docs")
  .filter((file) => file.endsWith(".md"))
  .flatMap((file) =>
    readFileSync(\`docs/\${file}\`, "utf8")
      .split(/^(?=## )/m)
      .map((text) => ({ file, text: text.trim() })),
  );

// 2. Search: count the words the question and the chunk share
const words = (text: string) => new Set(text.toLowerCase().match(/\\p{L}{4,}/gu) ?? []);
const wanted = words(question);
const found = chunks
  .map((chunk) => ({ ...chunk, score: [...words(chunk.text)].filter((word) => wanted.has(word)).length }))
  .filter((chunk) => chunk.score > 0)
  .sort((a, b) => b.score - a.score)
  .slice(0, 5);

console.log("Found:", found.map((chunk) => \`\${chunk.file} (\${chunk.score})\`).join(", ") || "nothing");

// 3. Answer with the results only
if (found.length > 0) {
  const sources = found.map((c) => \`<source file="\${c.file}">\\n\${c.text}\\n</source>\`).join("\\n");
  const response = await client.messages.create({
    model: "claude-sonnet-5-6",
    max_tokens: 16000,
    system:
      "Answer only with the sources. Name the file after each statement. If the sources don't answer the question, say so.",
    messages: [{ role: "user", content: \`\${sources}\\n\\nQuestion: \${question}\` }],
  });
  console.log(response.content.find((block) => block.type === "text")?.text);
}`)],
      ["Improve it step by step", "Change one thing, run your 20 questions and keep the change only if the number gets better.", [
        "Add embeddings and merge both results",
        "Add the document title to every chunk",
        "Let the model rewrite unclear questions",
        "Add filters for language, date or access rights",
      ]],
      ["Check what you know", "Answer without looking back.", [
        "When is RAG the wrong solution?",
        "Why do you check permissions during the search?",
        "What does recall tell you, and what doesn't it tell you?",
      ]],
    ],
    [free.contextualRetrieval, free.cookbooks, free.msGenAi],
    "Run your 20 questions and compare the result with yesterday's baseline. Show the assistant to one person who uses these documents, and write down the first question it can't answer.",
  ),
};
