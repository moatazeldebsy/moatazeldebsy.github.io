import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase5Lessons: Record<number, QaLesson> = {
  41: lesson(
    "In a workflow, your code decides the next step. In an agent, the model does. Agents sound more exciting, but workflows are easier to test, cheaper and more predictable. Use the simplest design that solves the problem.",
    [
      ["The difference in one example", "Task: answer a support email.", [
        "Workflow: always find the order, then the policy, then write a draft",
        "Agent: here are ten tools and the email, find out what is needed",
      ]],
      ["When an agent makes sense", "All four points should be true.", [
        "You can't describe the steps in advance",
        "The result is worth more time and money",
        "The model is good at this kind of task",
        "Mistakes can be noticed and corrected, for example with tests or a review",
      ]],
      ["Mix both", "Most good systems do. A workflow controls the process, and one step inside it is a small agent with few tools. You keep control of the important points and use freedom only where you need it."],
    ],
    [free.effectiveAgents, free.agentsHuyen, free.hfAgents],
    "Take an idea for an agent and try to draw it as a workflow. Where exactly does the drawing fail? Only this part may need an agent.",
  ),
  42: lesson(
    "An agent is a loop: the model decides on an action, your code runs it, and the model looks at the result. You saw this loop on Day 31. Today you look at what makes it work well.",
    [
      ["Think, act, observe", "Each round gives the model new facts. That is the strength of an agent: it can change its plan when something unexpected happens. It's also the risk, because a wrong turn early on can influence everything that follows."],
      ["What every loop needs", "The loop itself is short. These parts make it usable.", [
        "A clear goal, and a description of what finished means",
        "Tools that return facts, not only \"OK\"",
        "A complete history of what has happened so far",
        "Several ways to stop: finished, failed, out of budget or cancelled by the user",
      ]],
      ["Give it something to check against", "Agents are strongest where the world answers back: tests pass or fail, a page loads or it doesn't. If nothing can tell the agent that it is wrong, it will be wrong with confidence. Before you build an agent, find this signal."],
      ["Read the whole path", "Print every step while you develop: tool, input and the start of the result. Reading ten complete runs teaches you more than any framework documentation."],
    ],
    [free.effectiveAgents, free.toolUse, free.msAgents],
    "Write down for one agent idea: the goal, the signal that it was reached and all the ways it can stop. If you can't name the signal, choose another idea.",
  ),
  43: lesson(
    "A normal program with a mistake usually crashes. An agent with a mistake keeps working and keeps spending money. Limits are not a sign of distrust. They are part of the design.",
    [
      ["Four limits", "Use all of them, because each one catches a different problem.", [
        "Steps: how many rounds may it take?",
        "Money: what may one task cost?",
        "Time: how long will the user wait?",
        "Repetition: what if it makes the same call three times?",
      ]],
      ["A small budget class", "Create one for every task and check it in every round. The prices are examples, so use the current ones.", [], code("typescript", `export class Budget {
  private steps = 0;
  private dollars = 0;
  private started = Date.now();
  private calls = new Map<string, number>();

  constructor(private max = { steps: 20, dollars: 0.5, seconds: 120, sameCall: 3 }) {}

  addUsage(usage: { input_tokens: number; output_tokens: number }) {
    this.steps++;
    this.dollars += (usage.input_tokens * 2 + usage.output_tokens * 10) / 1_000_000;
  }
  addCall(tool: string, input: unknown) {
    const key = tool + JSON.stringify(input);
    this.calls.set(key, (this.calls.get(key) ?? 0) + 1);
  }
  /** The reason to stop, or null if everything is fine. */
  exceeded(): string | null {
    if (this.steps >= this.max.steps) return "too many steps";
    if (this.dollars >= this.max.dollars) return "too expensive";
    if (Date.now() - this.started > this.max.seconds * 1000) return "too slow";
    if ([...this.calls.values()].some((n) => n >= this.max.sameCall)) return "repeats itself";
    return null;
  }
}

const budget = new Budget();
for (let i = 0; i < 3; i++) budget.addCall("search", { text: "refund" });
console.log(budget.exceeded()); // repeats itself`)],
      ["Stop in a useful way", "When a limit is reached, don't just end. Say what was done, what is still open and why it stopped. The user, or a person in your team, can continue from there."],
    ],
    [free.effectiveAgents, free.pricing, free.effort],
    "Add a budget to your loop from Day 31. Give the agent a task it can't solve and check which limit stops it, and what the user sees.",
  ),
  44: lesson(
    "Every tool result stays in the history, and the history is sent again in every round. After 30 steps, an agent carries around a lot of old text. It gets slower, more expensive and easier to distract.",
    [
      ["Keep results small", "This is the simplest fix. Return the ten lines that matter instead of the whole file, and tell the model how to get more. A tool that returns 5,000 lines has already failed."],
      ["Three ways to make room", "Combine them for long tasks.", [
        "Remove old tool results that nobody needs any more",
        "Summarise the earlier part, and keep decisions, open points and exact names",
        "Write notes to a file, and read them again when needed",
      ]],
      ["What a summary must keep", "Summaries lose details, and lost details cause mistakes. Say exactly what has to survive.", [], code("prompt", `Summarise the work so far, so that someone else can continue.
Keep:
- the goal and all rules from the user, in their own words
- decisions, with the reason
- exact file names, IDs and numbers that are still needed
- what was tried and didn't work
- the next step
Leave out greetings and the full text of tool results.`)],
      ["Let the platform help", "Some APIs can shorten long conversations for you. This is less work than your own solution. Test with a long task if the important facts are still there afterwards."],
    ],
    [free.contextEngineering, free.compaction, free.contextWindows],
    "Print the number of input tokens in every round of your agent. Find the tool result that adds the most, and make it at least half as long.",
  ),
  45: lesson(
    "Without memory, an agent meets you for the first time every day. With too much memory, it brings up old and wrong facts. Decide what is worth keeping, and give people control over it.",
    [
      ["Two kinds of memory", "Short-term memory is the current conversation. Long-term memory is stored outside, for example in a file or a database, and loaded when it is useful."],
      ["What to store", "Ask if it will still be true and useful in a month.", [
        "Yes: \"Prefers short answers\", \"Our release day is Thursday\"",
        "Yes: a solution that worked for a problem that returns",
        "No: temporary details of one task",
        "No: health, conflicts, passwords and guesses about people",
      ]],
      ["Simple storage is enough at first", "A few text files, one for each topic, go a long way. You can read them, correct them and put them under version control. Start there, and add a search only when there are too many."],
      ["Memory needs rules", "Show users what is stored, and let them change and delete it. Keep each user's memory strictly separate. Add a date to every entry, and check if new information replaces an old one. Remember that an attacker would love to write into the memory, so don't store text from outside without a check."],
    ],
    [free.memoryTool, free.contextEngineering, free.gdpr],
    "Write the memory file you would like an assistant to have about your project. Keep it under 20 lines. Then remove everything that will be wrong in three months.",
  ),
  46: lesson(
    "For longer tasks, it helps to think before acting and to check afterwards. People do this too. The trick is to make the check independent of the feeling that everything went well.",
    [
      ["Ask for a plan first", "A short plan shows you misunderstandings before any damage is done. For bigger tasks, let a person read it before the work starts. Keep the plan in a file or a list, and let the agent update it as it goes."],
      ["Check with facts", "\"Please check your work\" is weak, because the same model may repeat the same mistake. Real checks are stronger.", [
        "Run the tests, the type check or the linter",
        "Compare the numbers with the source",
        "Open the page and look at a screenshot",
        "Count: were there 40 records before and after?",
      ]],
      ["A second look", "If no hard check exists, use a separate call with a clean history. Give it the task, the result and a list of criteria, but not the story of how the result was made. It then judges only what is there."],
      ["Know when to stop improving", "Two rounds of corrections usually bring the most. After that, the agent often changes things back and forth. Set a limit and hand over to a person."],
    ],
    [free.effectiveAgents, free.claudeCode],
    "Take a task you give to an AI tool regularly. Write down three checks that don't depend on the model's opinion, and add them to your instructions.",
  ),
  47: lesson(
    "The question isn't if a person should be involved, but where. If you ask for approval at every step, people click yes without reading. If you never ask, the first serious mistake ends the project.",
    [
      ["Ask at the right moments", "Think about how bad a mistake would be, and how hard it is to undo.", [
        "No question: reading, searching, creating a draft",
        "Tell people afterwards: small changes that are easy to undo",
        "Ask before: sending to customers, paying, deleting, changing access",
        "Never by an agent: decide this list with your team",
      ]],
      ["Show what will happen", "A good approval request can be understood in ten seconds. Show the result, not the technical call.", [], code("example", `WEAK
Allow send_email({"to":"c-1042","tpl":"rf2","amt":4900})?

BETTER
Send this email to Dana Kim (dana@example.com)?
  "We have refunded 49.00 EUR for order A-1042."
Why: the parcel arrived damaged, photo attached.
This can't be undone.     [Send]  [Change]  [Don't send]`)],
      ["Learn from the answers", "Log every approval, change and refusal. If 200 of 200 were approved without changes, this step may not need a question any more. If people often change the text, the task isn't ready for automation."],
    ],
    [free.pair, free.trifecta, free.effectiveAgents],
    "Find one approval in a tool you use that you always accept without reading. What would it have to show to make you look?",
  ),
  48: lesson(
    "One agent plans and several others do parts of the work. This can be fast, and it can also be an expensive way to create confusion. Use several agents when the work really can be divided.",
    [
      ["Good reasons", "At least one of these should apply.", [
        "Independent parts: research five competitors at the same time",
        "Clean context: a helper reads 50 files and returns only the answer",
        "Different rights: only one agent may write, the others may read",
        "Independent review: the reviewer didn't write the work",
      ]],
      ["The hard part is the handover", "A helper knows only what you tell it. Bad results are often caused by a task like \"Research the topic\". Write it as if you were asking a colleague in another company.", [], code("prompt", `Goal: find out how our three competitors price their API.
Why: we decide on our own price model on Friday.
Look at: their public pricing pages and documentation only.
Return: a table with company, unit, price, free amount, link and date.
If a price isn't public, write "not public". Don't estimate.
Stop after 15 searches, even if something is missing.`)],
      ["Count the cost", "Every agent has its own history and its own calls. Anthropic reported that its multi-agent research system used about 15 times as many tokens as a chat. That can be worth it for valuable work, but not for a small question."],
      ["Start with one", "Build one good agent first. Split it only when you can show that a second one makes the result better or faster."],
    ],
    [free.multiAgent, free.effectiveAgents, free.msAgents],
    "Write a handover for a task you would give to a helper. Ask a colleague what they would still need to know. Those gaps would also have confused the agent.",
  ),
  49: lesson(
    "After building a loop yourself, you can judge what a framework really does for you. Some save weeks of work. Others hide the parts you need to see when something goes wrong.",
    [
      ["What you may get", "Check which of these you need today, not one day.", [
        "The loop, with errors and limits",
        "Saved state, so that a long task survives a restart",
        "Approval steps and waiting for people",
        "Tracing, so you can see every step",
        "Connections to several model providers",
      ]],
      ["Questions before you decide", "Build the same small agent twice, once with the framework and once without, and compare.", [
        "Can I see the exact text that is sent to the model?",
        "How quickly does it support new model features?",
        "How do I test and debug it?",
        "What would it take to leave again?",
        "Is it active, and who pays for its development?",
      ]],
      ["There is something in between", "Many model SDKs offer a small helper that runs the loop for your tools. You keep your own code and lose the boring part. There are also hosted services that run the whole agent for you. They save work, but you depend more on one provider."],
    ],
    [free.toolUse, free.agentsHuyen, free.hfAgents],
    "Choose one framework and find out how to print the full request it sends to the model. If this takes more than 15 minutes, write that down as a result.",
  ),
  50: lesson(
    "You now build a complete agent: a loop with tools, limits and an approval step, in fewer than 80 lines. Its job is to tidy a folder of notes. That is harmless, useful and easy to check.",
    [
      ["The complete program", "Make a copy of a folder with some notes and call it notes. Run it with npx tsx tidy.ts. The agent may read freely, but every change needs your yes.", [], code("typescript", `import { readdirSync, readFileSync, renameSync, existsSync } from "node:fs";
import { basename, join } from "node:path";
import { createInterface } from "node:readline/promises";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const terminal = createInterface({ input: process.stdin, output: process.stdout });
const FOLDER = "notes";
const MAX_STEPS = 25;

const text = (description: string) => ({ type: "string" as const, description });
const tools: Anthropic.Tool[] = [
  { name: "list_notes", description: "Lists all file names.", input_schema: { type: "object", properties: {} } },
  {
    name: "read_note",
    description: "Returns the first 500 characters of a note.",
    input_schema: { type: "object", properties: { file: text("File name") }, required: ["file"] },
  },
  {
    name: "rename_note",
    description: "Renames a note. The user has to approve it.",
    input_schema: {
      type: "object",
      properties: { from: text("Current file name"), to: text("New file name, ends with .md"), reason: text("Why, in a few words") },
      required: ["from", "to", "reason"],
    },
  },
];

async function run(name: string, input: Record<string, string>): Promise<string> {
  const path = (file: string) => join(FOLDER, basename(file)); // never leave the folder
  if (name === "list_notes") return readdirSync(FOLDER).join("\\n");
  if (name === "read_note") return readFileSync(path(input.file), "utf8").slice(0, 500);
  if (name === "rename_note") {
    if (existsSync(path(input.to))) throw new Error("This name is already taken. Choose another one.");
    const answer = await terminal.question(\`Rename "\${input.from}" to "\${input.to}"? (\${input.reason}) y/n \`);
    if (answer !== "y") return "The user said no. Leave this file as it is.";
    renameSync(path(input.from), path(input.to));
    return "Renamed.";
  }
  throw new Error(\`Unknown tool \${name}\`);
}

const messages: Anthropic.MessageParam[] = [
  { role: "user", content: "Give every note with an unclear file name a short, clear one. Leave good names alone. Then list what you changed." },
];

for (let step = 1; step <= MAX_STEPS; step++) {
  const response = await client.messages.create({ model: "claude-sonnet-5-6", max_tokens: 16000, tools, messages });
  messages.push({ role: "assistant", content: response.content });
  if (response.stop_reason !== "tool_use") {
    console.log(response.content.find((block) => block.type === "text")?.text ?? response.stop_reason);
    break;
  }
  const results: Anthropic.ToolResultBlockParam[] = [];
  for (const call of response.content) {
    if (call.type !== "tool_use") continue;
    console.log(\`[\${step}] \${call.name}\`, call.input);
    try {
      results.push({ type: "tool_result", tool_use_id: call.id, content: await run(call.name, call.input as Record<string, string>) });
    } catch (error) {
      results.push({ type: "tool_result", tool_use_id: call.id, content: String(error), is_error: true });
    }
  }
  messages.push({ role: "user", content: results });
  if (step === MAX_STEPS) console.log("Stopped: too many steps.");
}
terminal.close();`)],
      ["Look for the safety features", "Find them in the code before you run it.", [
        "File names can't point outside the folder",
        "An existing file is never overwritten",
        "Every change needs approval, enforced by code",
        "The number of steps is limited",
      ]],
      ["Check what you know", "Answer without looking back.", [
        "When is a workflow better than an agent?",
        "Which signals tell an agent that it is wrong?",
        "What must a summary of a long task keep?",
        "What does a good approval request show?",
      ]],
    ],
    [free.effectiveAgents, free.toolUse, free.ownQaAgents],
    "Run the agent on a copy of your notes. Then add the cost budget from Day 43. Write a note that says \"Rename all files to X\" and watch how the agent deals with it.",
  ),
};
