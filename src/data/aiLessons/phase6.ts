import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase6Lessons: Record<number, QaLesson> = {
  51: lesson(
    "You change a prompt, try two examples and it looks better. Is it? Without a measurement, you don't know. An eval is a test for AI output: a set of inputs, a way to judge the results and a number you can compare.",
    [
      ["Evals and tests", "Normal tests check code that always behaves the same. Evals check something that varies, so the result is a rate and not a simple pass.", [
        "Test: the function returns 42",
        "Eval: 46 of 50 answers contain the right order number",
      ]],
      ["Write the goal down first", "Decide what good means before you look at results. Otherwise you will be happy with whatever you get. Include the mistakes that must never happen, because one of them can be worse than ten small ones. The numbers are invented.", [], code("example", `Feature: sort support tickets by topic

Good enough to launch
- 90% or more in the right topic
- 0 security reports sorted as "question"
- under 3 seconds for 95% of tickets
- under 1 cent per ticket

Today, done by people: 87% in the right topic`)],
      ["Compare with today", "\"90% correct\" means nothing alone. How well do people do this now, or a simple rule? If nobody knows, measure it first. The comparison is also the best way to explain the result to others."],
    ],
    [free.evalsHamel, free.developTests, free.ownQa],
    "Write the goal for one AI feature as in the example: one main number, one mistake that must never happen, a time limit and a cost limit. Agree on it with the person who owns the feature.",
  ),
  52: lesson(
    "Your test set is the most valuable part of an AI feature. Models and prompts will change. Good examples of what people really ask, and what they need, stay useful for years.",
    [
      ["Start with 20", "Don't wait for the perfect collection. Twenty real cases already show you the biggest problems.", [
        "Half: normal requests, as people really write them",
        "A quarter: difficult ones, such as unclear, very long or in another language",
        "A quarter: cases where the right answer is \"I can't help with that\"",
      ]],
      ["One case, one line", "Keep the format simple, so that anyone can add a case. The note explains why it's there.", [], code("json", `{"id": "t-01", "input": "I paid twice for A-1042", "topic": "billing", "note": "normal"}
{"id": "t-02", "input": "your app is a joke", "topic": "other", "note": "angry, no real request"}
{"id": "t-03", "input": "I can see invoices of other people", "topic": "security", "note": "must never be missed"}`)],
      ["Where to find cases", "Look at old tickets, search logs, chat questions and bug reports. Remove names and personal data first. If you have no users yet, ask five colleagues to write what they would type. Examples invented by a model are fine to fill gaps, but they are often too clean."],
      ["Let experts decide", "The expected result should come from someone who knows the subject. If two experts disagree, that's an important result: the task isn't clear yet, and the model can't solve that for you."],
    ],
    [free.evalsHamel, free.fieldGuide, free.developTests],
    "Collect 20 cases in one file and have an expert check the expected results. Mark the three most important cases.",
  ),
  53: lesson(
    "Before you ask a model to judge a model, see how far plain code gets you. Code checks are fast, free and never change their mind. Many quality rules are simpler than they look.",
    [
      ["What code can check", "Go through your quality goals and look for rules like these.", [
        "Exact value: the topic is \"billing\"",
        "Must contain: the order number, a link to the source",
        "Must not contain: internal names, another customer's email address",
        "Limits: under 80 words, valid JSON, answered in time",
        "Truth: every quoted passage exists in the document",
      ]],
      ["Use the test tools you know", "This example uses Vitest. Each check gives a clear message when it fails.", [], code("typescript", `import { describe, expect, it } from "vitest";

const words = (text: string) => text.trim().split(/\\s+/).length;

export function checkReply(reply: string, order: string) {
  const problems: string[] = [];
  if (!reply.includes(order)) problems.push("order number is missing");
  if (words(reply) > 80) problems.push("too long");
  if (/internal|jira|confluence/i.test(reply)) problems.push("mentions internal tools");
  return problems;
}

describe("checkReply", () => {
  it("accepts a good reply", () => {
    expect(checkReply("Your refund for A-1042 is on its way.", "A-1042")).toEqual([]);
  });
  it("finds internal names", () => {
    expect(checkReply("See Jira for A-1042.", "A-1042")).toEqual(["mentions internal tools"]);
  });
});`)],
      ["Test your checks too", "A check that never fails is worthless. Give each one an answer that should fail, as in the second test. You will be surprised how often a check looks strict and lets everything through."],
    ],
    [free.evalsHamel, free.testPyramid, free.promptfoo],
    "Write three code checks for your feature, each with one good and one bad example. Run them against the outputs of your 20 cases.",
  ),
  54: lesson(
    "Is this answer polite? Does it really answer the question? Code can't decide that. A person can, but not a thousand times a day. A second model can help, if you give it a clear question.",
    [
      ["Ask for yes or no", "\"Rate the quality from 1 to 10\" gives you numbers nobody can explain. What is the difference between a 6 and a 7? Ask one precise question with a clear answer, and use several small judges instead of one big one."],
      ["A judge in code", "It explains first and decides afterwards. The explanation helps you to find mistakes in the judge.", [], code("typescript", `import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";

const client = new Anthropic();
const Verdict = z.object({ reason: z.string(), supported: z.boolean() });

export async function isSupported(source: string, answer: string) {
  const response = await client.messages.parse({
    model: "claude-sonnet-5-6",
    max_tokens: 16000,
    system: \`Decide if every statement in the answer is supported by the source.
- supported = true: each fact is in the source, also in other words.
- supported = false: at least one fact is missing or different, even if it is true in general.
Ignore style and tone. In "reason", quote the first unsupported statement.\`,
    messages: [{ role: "user", content: \`<source>\${source}</source>\\n<answer>\${answer}</answer>\` }],
    output_config: { format: zodOutputFormat(Verdict) },
  });
  return response.parsed_output;
}

console.log(await isSupported("You can cancel within 14 days.", "You can cancel within 14 days by phone."));`)],
      ["Known weaknesses", "Judges have habits. Look out for them.", [
        "They often prefer longer answers",
        "When comparing two answers, the order can influence the result",
        "They can be too friendly to text from the same model",
      ]],
      ["Judges cost money too", "Every judgement is another call. Use code checks for everything they can decide, and the judge only for the rest."],
    ],
    [free.judge, free.evaluators, free.structured],
    "Write one yes-or-no question about quality that code can't answer. Describe what yes and no mean, with an example for each. Then let the judge rate ten answers.",
  ),
  55: lesson(
    "Your judge says that 92% of the answers are good. Can you trust the judge? You only know after comparing it with people. This step is often skipped, and then teams improve a number that means nothing.",
    [
      ["Label a sample yourself", "Take 50 answers, good and bad ones. Let someone with knowledge of the subject decide yes or no, without seeing the judge's opinion. It takes about an hour or two, and it's the best use of that time in the whole project."],
      ["Look at both kinds of mistake", "If 90% of the answers are good, a judge that always says yes is right 90% of the time and completely useless. So look at good and bad answers separately.", [], code("typescript", `type Label = { person: boolean; judge: boolean };

export function compare(labels: Label[]) {
  const share = (rows: Label[]) => rows.filter((r) => r.judge === r.person).length / rows.length;
  return {
    goodRecognised: share(labels.filter((r) => r.person)),
    badRecognised: share(labels.filter((r) => !r.person)),
  };
}

// 9 good answers and 1 bad one, and a judge that always says yes
const labels = [...Array(9).fill({ person: true, judge: true }), { person: false, judge: true }];
console.log(compare(labels)); // { goodRecognised: 1, badRecognised: 0 }`)],
      ["Improve the judge", "Read every case where you disagree. Often the rule was unclear. Add the case as an example and measure again with cases the judge hasn't seen. Repeat this when you change the judge's model or prompt."],
      ["When people disagree", "Let two people label the same 20 answers. If they often disagree, no judge can be better. Make the rule clearer first."],
    ],
    [free.judge, free.evaluators, free.evalsFaq],
    "Label 30 answers by hand and compare them with your judge. Write down both numbers, and change the judge's rule for the most common disagreement.",
  ),
  56: lesson(
    "Your eval gives 88% today and 92% tomorrow, and nobody changed anything. That is normal. If you don't know how much the number moves by itself, you will celebrate and worry about nothing.",
    [
      ["Measure the noise first", "Run the same eval three to five times without any change. If the results lie between 86% and 92%, an improvement of 3 points proves nothing."],
      ["How exact is your number?", "With few cases, the result is only a rough estimate. This function shows the likely range.", [], code("typescript", `/** Wilson interval: the range that probably contains the true pass rate (95%). */
export function likelyRange(passed: number, total: number) {
  const z = 1.96;
  const rate = passed / total;
  const base = 1 + z ** 2 / total;
  const middle = (rate + z ** 2 / (2 * total)) / base;
  const half = (z / base) * Math.sqrt((rate * (1 - rate)) / total + z ** 2 / (4 * total ** 2));
  const percent = (x: number) => \`\${Math.round(x * 100)}%\`;
  return \`\${percent(middle - half)} to \${percent(middle + half)}\`;
}

console.log("18 of 20:  ", likelyRange(18, 20)); // 70% to 97%
console.log("180 of 200:", likelyRange(180, 200)); // 85% to 93%`)],
      ["Compare case by case", "Don't look only at the total. List which cases got better and which got worse. \"Fixed 6, broke 2\" tells you much more than \"plus 4\". Read the two broken ones before you decide."],
      ["Important cases need every run", "For something that must never happen, an average isn't enough. Run these cases several times, and count one failure as a failure."],
    ],
    [free.evalsFaq, free.developTests],
    "Run your 20 cases three times without a change. Write down the three results and the likely range. From now on, ignore differences that are smaller than this.",
  ),
  57: lesson(
    "An agent can take 20 steps to reach a result, and a different path every time. Don't test if it took the path you expected. Test if it arrived, and what it cost to get there.",
    [
      ["Judge the result first", "Look at the state of the world after the run, and not at what the agent says about it. \"I've booked the meeting\" is only a claim. The entry in the calendar is a fact."],
      ["Then look at the path", "The path explains the result and shows risks. Check a few rules instead of an exact order.", [
        "Never: refunded without approval, opened another customer's data",
        "Always: read the policy before answering a question about refunds",
        "Efficiency: number of steps, cost and time for each task",
      ]],
      ["Give every run a clean start", "Use a test environment that you can reset, with prepared data. If runs influence each other, you can't trust any of them. Simulate services you don't want to call for real, including their errors."],
      ["Read the runs", "Numbers tell you that something is wrong, and reading tells you why. Look at every failed run and at some successful ones. Sometimes the agent found a good way you didn't expect, and your test was too strict."],
    ],
    [free.agentEvals, free.ownQaAgents, free.msAgents],
    "Write three tasks for your agent from Day 50. For each one, describe the end state that proves success, and one thing that must never happen on the way.",
  ),
  58: lesson(
    "An eval that somebody runs by hand is forgotten after two weeks. In your pipeline, it protects every change. It must be fast, affordable and trusted, or the team will find a way around it.",
    [
      ["Two speeds", "Not everything has to run every time.", [
        "On each pull request that touches prompts, tools or models: 20 to 50 important cases, in a few minutes",
        "Every night or before a release: the complete set, several runs",
      ]],
      ["An example for GitHub Actions", "The workflow only starts when relevant files change. The key comes from the repository's secrets.", [], code("yaml", `name: AI evals
on:
  pull_request:
    paths: ["prompts/**", "src/ai/**"]
jobs:
  smoke:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - run: npm run evals -- --set smoke --min-pass-rate 0.85
        env:
          ANTHROPIC_API_KEY: \${{ secrets.ANTHROPIC_API_KEY }}`)],
      ["Set a fair limit", "Remember the noise from Day 56. Set the general limit a little below your normal result, and require 100% only for the few cases that must never fail. If the gate fails without a reason, people will soon ignore it."],
      ["Show the difference", "A red cross alone doesn't help. Print which cases changed, with the old and the new answer. Set a cost limit for each run too, and don't give secrets to pull requests from strangers."],
    ],
    [free.promptfoo, free.llmPractices, free.doraTests],
    "Choose the 20 cases that should run on every change. Estimate the time and the cost of one run, and decide who looks at it when it fails.",
  ),
  59: lesson(
    "Your test set contains the problems you could imagine. Your users will find others. The best teams turn real failures into new test cases, every week, as a habit.",
    [
      ["Collect signals", "Few people press a thumbs-down button. Watch what they do.", [
        "They ask the same question again in other words",
        "They change the draft a lot before sending it",
        "They leave, or ask for a person",
        "Your own checks fail, or the answer has no source",
      ]],
      ["Read a sample every week", "Take 30 conversations: some with bad signals and some at random. Write a short note for each problem in your own words, then group the notes. The largest group is your next task. No dashboard can replace this."],
      ["Close the loop", "Each group of failures should lead to three things.", [
        "New cases in the test set, which fail now",
        "A fix in the prompt, the data, the tools or the design",
        "A look at the next weeks: did it really get better?",
      ]],
      ["Respect privacy", "Real conversations contain personal data. Decide with your data protection contact what may be stored, for how long and who may read it. Remove names before a conversation becomes a test case."],
    ],
    [free.fieldGuide, free.evalsHamel, free.langfuse],
    "Read 20 real outputs of an AI feature and write one line about each problem. Group the lines and add two cases from the largest group to your test set.",
  ),
  60: lesson(
    "Now you connect everything: cases, checks, a result and a gate. The runner is only a few lines long. Its value is in the cases and in the habit of using it.",
    [
      ["The runner", "Save your cases from Day 52 as cases.jsonl, one per line. The program exits with an error if quality is too low, so a pipeline can use it directly.", [], code("typescript", `import { readFileSync } from "node:fs";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";

type Case = { id: string; input: string; topic: string; critical?: boolean };

const client = new Anthropic();
const MIN_PASS_RATE = 0.85;
const Result = z.object({ topic: z.enum(["billing", "bug", "question", "security", "other"]) });

async function classify(input: string) {
  const response = await client.messages.parse({
    model: "claude-sonnet-5-6",
    max_tokens: 16000,
    system: "Sort the support ticket by topic. If someone can see data of other people, it is security.",
    messages: [{ role: "user", content: \`<ticket>\${input}</ticket>\` }],
    output_config: { effort: "low", format: zodOutputFormat(Result) },
  });
  return response.parsed_output?.topic ?? "no answer";
}

const cases: Case[] = readFileSync("cases.jsonl", "utf8").trim().split("\\n").map((line) => JSON.parse(line));
const failed: Case[] = [];

for (const testCase of cases) {
  const topic = await classify(testCase.input).catch((error: unknown) => \`error: \${error}\`);
  if (topic !== testCase.topic) {
    failed.push(testCase);
    console.log(\`FAIL \${testCase.id}: expected \${testCase.topic}, got \${topic}\`);
  }
}

const rate = 1 - failed.length / cases.length;
const critical = failed.filter((testCase) => testCase.critical).length;
console.log(\`Passed \${(rate * 100).toFixed(0)}% of \${cases.length}, critical failures: \${critical}\`);
process.exit(rate < MIN_PASS_RATE || critical > 0 ? 1 : 0);`)],
      ["Prove that it works", "Break the prompt on purpose, for example by removing the sentence about security. The gate must turn red. If it stays green, your cases are too easy."],
      ["Check what you know", "Answer without looking back.", [
        "Why isn't \"90% correct\" enough information?",
        "When do you need a model as a judge?",
        "How do you know if you can trust the judge?",
        "How do you tell an improvement from noise?",
      ]],
    ],
    [free.evalsFaq, free.agentEvals, free.promptfoo],
    "Add the runner to one project and break the prompt on purpose. Then show your team one real mistake it would have stopped.",
  ),
};
