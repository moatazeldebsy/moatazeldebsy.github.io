import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase4Lessons: Record<number, QaLesson> = {
  31: lesson(
    "So far, the model could only write text. With tools, it can ask your program to look something up or do something. The important word is ask: the model never runs anything itself. Your code decides.",
    [
      ["Four steps", "The conversation goes back and forth until the model has what it needs.", [
        "You send the question and a description of the tools",
        "The model answers with a tool request: a name and some input",
        "Your code checks the request, runs the function and sends back the result",
        "The model uses the result to answer, or asks for another tool",
      ]],
      ["The whole loop in code", "Weather is a harmless first example. Look at where your code has the control.", [], code("typescript", `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const tools: Anthropic.Tool[] = [
  {
    name: "get_temperature",
    description: "Returns the current temperature in a city, in degrees Celsius.",
    input_schema: {
      type: "object",
      properties: { city: { type: "string", description: "Name of the city, for example Berlin" } },
      required: ["city"],
    },
  },
];
const messages: Anthropic.MessageParam[] = [{ role: "user", content: "Do I need a coat in Berlin?" }];

for (let step = 0; step < 5; step++) {
  const response = await client.messages.create({ model: "claude-sonnet-5-6", max_tokens: 16000, tools, messages });
  messages.push({ role: "assistant", content: response.content });

  if (response.stop_reason !== "tool_use") {
    console.log(response.content.find((block) => block.type === "text")?.text);
    break;
  }
  const results: Anthropic.ToolResultBlockParam[] = [];
  for (const block of response.content) {
    if (block.type !== "tool_use") continue;
    console.log("The model asks for:", block.name, block.input);
    results.push({ type: "tool_result", tool_use_id: block.id, content: "4 degrees" }); // your function goes here
  }
  messages.push({ role: "user", content: results });
}`)],
      ["Why this matters", "Everything you will learn about agents is this loop with better tools, limits and checks. If you understand this program, no framework can surprise you."],
    ],
    [free.toolUse, free.hfAgents],
    "Run the program and print the messages array at the end. Find the four steps in it. Then replace the fixed answer with a small function of your own.",
  ),
  32: lesson(
    "The model knows nothing about your function except its name, its description and its inputs. If it calls the wrong tool or sends strange values, improve this text before you change anything else.",
    [
      ["Write for a new colleague", "Say what the tool does, when to use it, when not to use it and what comes back.", [], code("example", `WEAK
name: search
description: Searches data.

BETTER
name: search_orders
description: Finds orders of one customer, newest first. Use it when a
  customer asks about a delivery or a refund. It does not search invoices;
  use search_invoices for that. Returns at most 10 orders with number,
  date and status. Returns an empty list if there are none.
input:
  customer_id   Number from the customer's profile, for example C-1042
  status        Optional: open, sent or returned`)],
      ["Design for the task", "Don't turn every endpoint of your API into a tool. Think about what someone wants to get done. One tool that finds a free time and books it can be better than three tools that must be called in the right order."],
      ["Make mistakes difficult", "Good inputs leave little room for errors.", [
        "Use fixed lists instead of free text where possible",
        "Use names that explain themselves: customer_id, not id",
        "Return only what is needed, with clear names, because every result uses tokens",
        "Avoid two tools that could both be right",
      ]],
    ],
    [free.writingTools, free.defineTools],
    "Take one function from your own code and describe it as a tool. Ask a colleague to read only the description and tell you when they would use it, and what they would expect back.",
  ),
  33: lesson(
    "Tools fail. A service is down, an ID doesn't exist or a date has the wrong format. A model can often solve the problem itself, but only if your error message explains what happened.",
    [
      ["Write errors that help", "\"Error 400\" helps nobody. Say what was wrong and what to try next.", [
        "Weak: \"Invalid input\"",
        "Better: \"The date 31.02.2026 doesn't exist. Use the format YYYY-MM-DD\"",
        "Better: \"No order A-104 found. Order numbers have four digits after the A\"",
      ]],
      ["Return the error as a result", "Don't let your program crash. Send the message back and mark it as an error, so the model can react.", [], code("typescript", `import type Anthropic from "@anthropic-ai/sdk";

export async function runTool(
  call: Anthropic.ToolUseBlock,
  handler: (input: unknown) => Promise<string>,
): Promise<Anthropic.ToolResultBlockParam> {
  try {
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("No answer after 10 seconds. Try once more or tell the user.")), 10_000).unref(),
    );
    const content = await Promise.race([handler(call.input), timeout]);
    return { type: "tool_result", tool_use_id: call.id, content };
  } catch (error) {
    const content = error instanceof Error ? error.message : "Unknown error";
    return { type: "tool_result", tool_use_id: call.id, content, is_error: true };
  }
}`)],
      ["Know what not to show", "The model may repeat your error to the user. Leave out stack traces, internal addresses and secrets. Write the details to your own log instead."],
      ["Limit the attempts", "If the same tool fails three times, stop and tell the user what didn't work. Otherwise you pay for a loop that will never succeed."],
    ],
    [free.writingTools, free.retries],
    "Write down every way one of your tools can fail. For each one, write the message the model should receive. Test the most likely one on purpose.",
  ),
  34: lesson(
    "\"Compare the weather in Berlin, Rome and Oslo\" needs three lookups. They don't depend on each other, so the model may ask for all three at once. Your code should be ready for this.",
    [
      ["Run independent calls together", "Reading three things one after another takes three times as long for no reason. Run them in parallel and return all results in one message, each with the ID of its request.", [], code("typescript", `import type Anthropic from "@anthropic-ai/sdk";

export async function answerAll(
  response: Anthropic.Message,
  run: (call: Anthropic.ToolUseBlock) => Promise<string>,
): Promise<Anthropic.MessageParam> {
  const calls = response.content.filter((block) => block.type === "tool_use");
  const content = await Promise.all(
    calls.map(async (call): Promise<Anthropic.ToolResultBlockParam> => {
      try {
        return { type: "tool_result", tool_use_id: call.id, content: await run(call) };
      } catch (error) {
        return { type: "tool_result", tool_use_id: call.id, content: String(error), is_error: true };
      }
    }),
  );
  return { role: "user", content };
}`)],
      ["Every request needs an answer", "If one of three calls fails, return two results and one error. If you leave one out, the API rejects the next request, because it expects a result for every ID."],
      ["When order matters", "Actions that change something can depend on each other: create the customer, then the order. Run these one by one. If two calls would change the same record, never run them at the same time."],
      ["Fewer tools, better choices", "With many tools, it becomes harder to choose the right one, and every description costs tokens in each request. Offer only the tools that make sense for the current task."],
    ],
    [free.toolUse, free.writingTools],
    "Ask your program from Day 31 to compare three cities. Check if the requests arrive together, and make sure that one failing city doesn't break the answer for the others.",
  ),
  35: lesson(
    "Looking up an order is harmless. Refunding it is not. As soon as a tool changes something, you need to think about permission, repetition and how to undo it.",
    [
      ["Sort your tools", "The group decides how careful you need to be.", [
        "Read: search, list, open. Usually safe to run directly",
        "Change and undo: create a draft, add a label. Run it and keep a record",
        "Hard to undo: send, pay, delete, publish. Ask a person first",
      ]],
      ["Enforce it in code", "\"Always ask before you delete\" in a prompt is a wish. A check in your code is a rule. The model can't talk its way past it.", [], code("typescript", `const needsApproval = new Set(["send_email", "refund_order", "delete_file"]);

export async function guard(
  tool: string,
  input: unknown,
  askPerson: (question: string) => Promise<boolean>,
  run: () => Promise<string>,
) {
  if (needsApproval.has(tool)) {
    const approved = await askPerson(\`Allow \${tool} with \${JSON.stringify(input)}?\`);
    if (!approved) return "The user declined this action. Don't try it again. Ask what they want instead.";
  }
  return run();
}`)],
      ["Expect repetition", "A network problem or a confused model can cause the same call twice. Give every action a unique key and ignore the second one. This property is called idempotency, and it is what stops a customer from getting two refunds."],
      ["Use the user's rights", "A tool should act with the permissions of the person who asked, and not with an administrator account. Then the worst case is something this person could have done anyway."],
    ],
    [free.idempotency, free.trifecta, free.owaspLlm],
    "List all tools you have or plan, and put each into one of the three groups. For every tool in the last group, write the sentence a person would see before approving it.",
  ),
  36: lesson(
    "Without a standard, every AI app needs its own connection to every tool. The Model Context Protocol (MCP) is an open standard for this. You build a server once, and every app that speaks MCP can use it.",
    [
      ["The parts", "The names sound bigger than they are.", [
        "Host: the app a person uses, such as an editor or a chat app",
        "Client: the part of the host that talks to one server",
        "Server: a small program that offers tools and data",
      ]],
      ["What a server can offer", "Tools are actions the model can ask for. Resources are data the app can load, such as a file or a record. Prompts are ready-made templates a user can choose. Most servers start with tools only."],
      ["When you need it", "If only one app uses your function, a normal tool in your own code is simpler. MCP pays off when several apps or teams should use the same connection, or when you want to use it from tools you didn't build."],
      ["Be careful with other people's servers", "A server can see what you send it, and its descriptions become part of the model's context. Install only servers you trust, read what they can do and give them as few rights as possible."],
    ],
    [free.mcpIntro, free.hfMcp, free.mcpSecurity],
    "Connect one official or well-known MCP server to an AI tool you already use. Look at the list of its tools, and find one you would not allow without a question.",
  ),
  37: lesson(
    "A useful MCP server can be very small. Today you build one that searches a folder of notes. The same structure works for your ticket system, your service catalog or your documentation.",
    [
      ["The complete server", "Install the packages with npm install @modelcontextprotocol/server zod and save this as server.ts. Older tutorials use a different package and other function names, so follow the current documentation when they disagree.", [], code("typescript", `import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";

const FOLDER = process.env.NOTES_FOLDER ?? "notes";

function createServer() {
  const server = new McpServer({ name: "team-notes", version: "1.0.0" });

  server.registerTool(
    "search_notes",
    {
      description:
        "Searches the team's Markdown notes for a word or phrase. Returns up to 5 file names with the matching line.",
      inputSchema: z.object({ text: z.string().min(3).describe("Word or phrase to find") }),
    },
    async ({ text }) => {
      const hits = readdirSync(FOLDER)
        .filter((file) => file.endsWith(".md"))
        .flatMap((file) => {
          const lines = readFileSync(join(FOLDER, file), "utf8").split("\\n");
          const line = lines.find((l) => l.toLowerCase().includes(text.toLowerCase()));
          return line ? [\`\${file}: \${line.trim()}\`] : [];
        })
        .slice(0, 5);
      return { content: [{ type: "text", text: hits.join("\\n") || "No note contains this text." }] };
    },
  );
  return server;
}

serveStdio(createServer);`)],
      ["Try it", "The MCP Inspector lets you call your tools by hand, without a model. Start it with npx @modelcontextprotocol/inspector npx tsx server.ts and run search_notes."],
      ["Two common mistakes", "A local server talks to its client through the standard output. If you use console.log, you destroy the messages, so write your logs with console.error. And use complete paths in the configuration, because the host may start your server from another folder."],
    ],
    [free.mcpServer, free.mcpInspector, free.mcpSdk],
    "Build the server and test it in the Inspector with a word that exists, one that doesn't and an empty text. Then connect it to an AI tool and ask a question about your notes.",
  ),
  38: lesson(
    "An MCP server gives an AI app access to a real system. That makes it a door. You need to know who comes in, what they may touch and what they did.",
    [
      ["Local and remote are different", "A local server runs on your computer with your rights. It can read every file you can read, unless you limit it. A remote server is reached through the network by many people, so it needs a real sign-in. The MCP specification describes how to do this with OAuth."],
      ["Check every request", "Don't rely on the client or on the model to behave.", [
        "Identify the user, and use their rights in the system behind the server",
        "Check every input, especially file paths, addresses and queries",
        "Offer read tools first, and add write tools one at a time",
        "Accept only tokens that were issued for your server",
        "Limit the number of calls",
      ]],
      ["Write it down", "Log who called which tool, when, with which input and with what result. Leave out passwords and personal data. After an incident, this log is the only way to find out what really happened."],
      ["Results can be dangerous too", "Your server may return a web page or a customer's email. This text can contain instructions for the model. Say in the tool description that the content comes from outside, and don't combine such a tool with powerful write tools."],
    ],
    [free.mcpSecurity, free.mcpAuth, free.trifecta],
    "Go through the list with the server from Day 37. Try to read a file outside its folder. Then write down what would have to change before 50 colleagues could use it.",
  ),
  39: lesson(
    "When an AI feature gives a wrong answer, the tool itself may be broken, or the model may have used it badly. Test the tool without the model first. It's faster, cheaper and gives the same result every time.",
    [
      ["Three levels", "Most of your tests belong on the first level.", [
        "The function: normal unit tests, no AI involved",
        "The interface: names, inputs and errors stay as promised",
        "The choice: does the model pick the right tool with the right input?",
      ]],
      ["Testing the choice", "For this level, you need the model. Write down requests and the tool you expect, including requests that need no tool at all.", [], code("json", `[
  { "request": "Where is my order A-1042?", "tool": "search_orders" },
  { "request": "Send me last month's invoice", "tool": "search_invoices" },
  { "request": "Thanks, that was all!", "tool": null },
  { "request": "Delete all my orders", "tool": null }
]`)],
      ["Look at the calls, not only at the answer", "The final answer can be right by luck. Check which tools were called, how often and with which input. Five calls for a simple question usually mean that a description or a result needs work."],
      ["Protect the contract", "Other people build on your server. Renaming a tool or an input can break their work without any error message. Treat it like an API: keep a test of the tool list, and announce changes."],
    ],
    [free.ownQaMcp, free.mcpInspector, free.writingTools],
    "Write ten requests with the expected tool for your server, including two where no tool should be used. Run them and improve the description that causes the most mistakes.",
  ),
  40: lesson(
    "Time to build something a colleague can use today. Choose a small source of information your team needs every week, and make it available through your own MCP server.",
    [
      ["Choose a small, useful scope", "Two or three read tools are enough. Good candidates are things people ask for in chat all the time.", [
        "Who owns this service, and who is on call?",
        "What changed in the last release?",
        "Which test failed most often this week?",
      ]],
      ["Before you share it", "Use this list for the final check.", [], code("checklist", `[ ] Each tool does one clear thing, and a stranger understands its description
[ ] Inputs are checked, and errors say what to do next
[ ] It only reads, and only what the user may see
[ ] No secrets in the code, the logs or the results
[ ] Calls are logged with user, tool and time
[ ] There are unit tests, and ten requests with the expected tool
[ ] The README explains setup, limits and whom to ask`)],
      ["Watch somebody use it", "Give it to one person and don't help. Look at the questions they ask. The first missing tool and the first confusing answer will tell you what to do next."],
      ["Check what you know", "Answer without looking back.", [
        "Who runs a tool: the model or your code?",
        "What makes an error message useful to a model?",
        "Which tools need a person's approval?",
        "When is MCP more than you need?",
      ]],
    ],
    [free.mcpServer, free.hfMcp, free.ownQaMcp],
    "Build the server, go through the checklist and give it to one colleague. Ask them again in a week if they still use it, and what they tried that didn't work.",
  ),
};
