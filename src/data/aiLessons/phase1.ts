import type { QaLesson } from "../hundredDaysQaLessons";

// Every example is complete, so it can be copied and run. Change the model name everywhere at once
// when a newer one comes out, and check the prices on days 6 and 10.
export const phase1Lessons: Record<number, QaLesson> = {
  1: {
    intro:
      "AI engineering means building useful, reliable software on top of AI models that someone else has trained. You don't need a maths degree or a GPU. You need solid engineering habits, because the model is the least predictable part of your system.",
    sections: [
      {
        heading: "AI engineering and machine learning engineering",
        body: "Machine learning engineers train and improve models. AI engineers use finished models, usually through an API, and build everything around them. This course is about the second job.",
        points: [
          "ML engineer: training data, model design, training runs",
          "AI engineer: prompts, your own data, tools, tests, cost and security",
        ],
      },
      {
        heading: "The model is a small part of the feature",
        body: "Think of a support assistant. The call to the model is a few lines of code. The real work is finding the right help article, checking the answer, limiting what the assistant may do, and noticing when it gets worse.",
        points: [
          "Context: what the model needs to know",
          "Tools: what it is allowed to do",
          "Evals: how you know it works",
          "Operations: cost, speed, security and monitoring",
        ],
      },
      {
        heading: "When not to use AI",
        body: "If a rule, a search box or a database query solves the problem, use that. It is cheaper, faster and gives the same result every time. AI is a good fit when the input is messy language and a person can check or correct the result.",
      },
    ],
    resources: [
      { label: "Latent Space: The Rise of the AI Engineer", url: "https://www.latent.space/p/ai-engineer" },
      { label: "Anthropic: Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" },
    ],
    action:
      "Write down three tasks in your team that involve reading or writing a lot of text. For each one, note who would notice a wrong answer, and how. Keep the list: you will use it on Day 10.",
  },
  2: {
    intro:
      "A large language model does one thing: it looks at some text and predicts what comes next, one small piece at a time. This simple idea explains both why models are so capable and why they can be confidently wrong.",
    sections: [
      {
        heading: "One token at a time",
        body: "The model reads your text and calculates how likely each possible next piece is. It picks one, adds it to the text and starts again. These pieces are called tokens. A token is often a short word or part of a longer one.",
      },
      {
        heading: "Training and inference",
        body: "During training, the model learns patterns from huge amounts of text. After that, its knowledge is fixed. When you use the model, which is called inference, it doesn't learn from your request.",
        points: [
          "It doesn't know what happened after its training data ended",
          "It doesn't know your company, your code or your customers",
          "Anything it needs to know about them has to be in your request",
        ],
      },
      {
        heading: "Why models make things up",
        body: "The model aims for a likely continuation, and a likely sentence isn't always a true one. If it lacks a fact, it may produce something that only looks right, such as a function that doesn't exist. This is called hallucination. You reduce it by giving the model the facts, allowing it to say \"I don't know\", and checking the result.",
      },
    ],
    resources: [
      { label: "3Blue1Brown: Neural networks and LLMs, explained visually", url: "https://www.3blue1brown.com/?topic=neural-networks" },
      { label: "Google: Introduction to large language models", url: "https://developers.google.com/machine-learning/crash-course/llm" },
      { label: "Jay Alammar: The Illustrated Transformer (more technical)", url: "https://jalammar.github.io/illustrated-transformer/" },
    ],
    action:
      "Ask any AI assistant a detailed question about an internal tool that only your company has. Look at how convincing the answer sounds, and mark every part that is invented.",
  },
  3: {
    intro:
      "Today you call a model from your own code. The examples in this course use TypeScript and the Claude API, but the ideas are the same with other providers: you send messages, and you get content back.",
    sections: [
      {
        heading: "Set up the project",
        body: "You need Node.js and an account for the Claude Console. API calls are billed to that account, so set a low spending limit before you start. Sign in with the Anthropic command-line tool (ant auth login), or create an API key and store it in the ANTHROPIC_API_KEY environment variable. Never put a key in your code or in Git.",
        code: {
          language: "bash",
          code: `mkdir ai-course && cd ai-course
npm init -y
npm pkg set type=module
npm install @anthropic-ai/sdk
npm install --save-dev tsx typescript @types/node`,
        },
      },
      {
        heading: "Send a message",
        body: "Save this as first-call.ts and run it with npx tsx first-call.ts. The client finds your sign-in or your key by itself.",
        code: {
          language: "typescript",
          code: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const response = await client.messages.create({
  model: "claude-sonnet-5-6",
  max_tokens: 16000,
  messages: [{ role: "user", content: "Explain what an API is in two sentences." }],
});

for (const block of response.content) {
  if (block.type === "text") console.log(block.text);
}`,
        },
      },
      {
        heading: "What the parts mean",
        body: "The answer is a list of blocks, not one string, because a model can return more than text. That is why the code checks the type of each block.",
        points: [
          "model: which model answers",
          "max_tokens: the most it may write. The answer is cut off at this limit",
          "messages: the conversation so far, starting with the user",
        ],
      },
    ],
    resources: [
      { label: "Claude docs: Get started", url: "https://platform.claude.com/docs/en/get-started" },
      { label: "Claude docs: Working with messages", url: "https://platform.claude.com/docs/en/build-with-claude/working-with-messages" },
      { label: "Anthropic TypeScript SDK", url: "https://github.com/anthropics/anthropic-sdk-typescript" },
    ],
    action: "Run the example. Then print the whole response object with console.log(response), and find the token counts and the stop reason. You will need both this week.",
  },
  4: {
    intro:
      "Tokens are the unit for everything in AI engineering: what you pay, how long an answer takes, and how much a model can look at. A short time spent on them now makes the later topics much easier.",
    sections: [
      {
        heading: "What a token is",
        body: "A token is a piece of text: a word, part of a word, or a punctuation mark. Code and languages other than English often need more tokens for the same content. Each model family splits text in its own way, so counts from one provider's tool are wrong for another's.",
      },
      {
        heading: "The context window",
        body: "The context window is the most a model can handle in one request. It covers everything: instructions, conversation, documents and the answer itself. Text outside the window doesn't exist for the model.",
        points: [
          "A larger window lets you send more, but you pay for all of it",
          "More text can also hide the important part",
          "Send what the task needs, not everything you have",
        ],
      },
      {
        heading: "Count before you send",
        body: "The API can count the tokens of a request without running it. This is useful for checking a long document first. Run it with npx tsx count.ts README.md.",
        code: {
          language: "typescript",
          code: `import { readFileSync } from "node:fs";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const text = readFileSync(process.argv[2], "utf8");

const { input_tokens } = await client.messages.countTokens({
  model: "claude-sonnet-5-6",
  messages: [{ role: "user", content: text }],
});

console.log(\`\${text.length} characters, \${input_tokens} tokens\`);`,
        },
      },
    ],
    resources: [
      { label: "Claude docs: Context windows", url: "https://platform.claude.com/docs/en/build-with-claude/context-windows" },
      { label: "Claude docs: Token counting", url: "https://platform.claude.com/docs/en/build-with-claude/token-counting" },
    ],
    action: "Count the tokens of three files: a page of English text, the same text in another language, and a source file. Compare the number of characters per token.",
  },
  5: {
    intro:
      "Providers offer several models at different prices. Public rankings tell you which model is strong in general. They don't tell you which one is good enough for your task, and that is the question that matters.",
    sections: [
      {
        heading: "Three things to balance",
        body: "Most providers have a small, a medium and a large model. The larger ones handle harder problems. The smaller ones are faster and cheaper.",
        points: [
          "Quality: does it get your task right often enough?",
          "Speed: how long can the user wait?",
          "Price: what does it cost at the number of requests you expect?",
        ],
      },
      {
        heading: "Compare models on your own task",
        body: "Collect 10 to 20 real examples and decide what a good answer looks like before you run anything. Start with a strong model to find out if the task is possible at all. Then try cheaper ones and stop when the quality is no longer good enough.",
        code: {
          language: "typescript",
          code: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const models = ["claude-opus-5-6", "claude-sonnet-5-6", "claude-haiku-5-5"];
const ticket = "I was charged twice this month and nobody answers my emails!";

for (const model of models) {
  const start = Date.now();
  const response = await client.messages.create({
    model,
    max_tokens: 2000,
    messages: [
      { role: "user", content: \`Answer with one word: billing, bug or question.\\n\\n\${ticket}\` },
    ],
  });
  const text = response.content.find((block) => block.type === "text")?.text;
  console.log(model, "|", text, "|", Date.now() - start, "ms");
}`,
        },
      },
      {
        heading: "Make it easy to change your mind",
        body: "New models appear every few months, and old ones are switched off. Keep the model name in one place in your configuration, and keep your examples. Then trying a new model takes minutes.",
      },
    ],
    resources: [
      { label: "Claude docs: Models overview", url: "https://platform.claude.com/docs/en/models/overview" },
      { label: "Claude docs: Choosing a model", url: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model" },
    ],
    action: "Replace the example ticket with five real ones from your work, without personal data. Which is the cheapest model that gets all five right?",
  },
  6: {
    intro:
      "A single call often costs less than a cent, so cost is easy to ignore. It becomes a problem when a feature gets popular, or when one request quietly turns into twenty. Learn to work it out early.",
    sections: [
      {
        heading: "Input and output have different prices",
        body: "You pay for the tokens you send and the tokens you get back. Output tokens usually cost several times more. Many models also think before they answer, and that thinking counts as output, even when you don't see it.",
      },
      {
        heading: "Work out the cost of a call",
        body: "Every response tells you how many tokens it used. Prices are given per million tokens. The ones below were correct in December 2026, so check the pricing page before you rely on them.",
        code: {
          language: "typescript",
          code: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

// US dollars per million tokens. Check the current prices.
const PRICE = { input: 2, output: 10 };

const response = await client.messages.create({
  model: "claude-sonnet-5-6",
  max_tokens: 16000,
  messages: [{ role: "user", content: "Write a short product description for a blue mug." }],
});

const { input_tokens, output_tokens } = response.usage;
const cost = (input_tokens * PRICE.input + output_tokens * PRICE.output) / 1_000_000;
console.log(\`\${input_tokens} in, \${output_tokens} out: $\${cost.toFixed(5)}\`);`,
        },
      },
      {
        heading: "From one call to a month",
        body: "Multiply the cost of a call by the calls per task, the tasks per user and the number of users. Then compare the result with the value of the task. A support answer that costs two cents and saves five minutes is cheap. The same two cents on every page view may not be.",
        points: [
          "Log the tokens of every call from the first day",
          "Look at the cost per finished task, not per call",
          "Set a spending limit in your provider's console",
        ],
      },
    ],
    resources: [{ label: "Claude docs: Pricing", url: "https://platform.claude.com/docs/en/about-claude/pricing" }],
    action: "Take one idea from your Day 1 list. Estimate its cost per month for 100 users, and write down every assumption you made.",
  },
  7: {
    intro:
      "Chat assistants seem to remember what you said. The model doesn't. Each API call starts from nothing, and the app sends the whole conversation again every time. Once you know this, many strange behaviours make sense.",
    sections: [
      {
        heading: "Your code keeps the history",
        body: "To continue a conversation, add the model's answer to your list of messages, then add the next question. Add the complete content of the answer, not only its text, because it can contain other blocks the model needs.",
        code: {
          language: "typescript",
          code: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const messages: Anthropic.MessageParam[] = [];

async function ask(question: string) {
  messages.push({ role: "user", content: question });
  const response = await client.messages.create({
    model: "claude-sonnet-5-6",
    max_tokens: 16000,
    system: "You are a patient teacher. Answer in at most three sentences.",
    messages,
  });
  messages.push({ role: "assistant", content: response.content });

  const text = response.content.find((block) => block.type === "text")?.text;
  console.log(\`\\n\${question}\\n\${text}\\n(\${response.usage.input_tokens} input tokens)\`);
}

await ask("My name is Sam and I like tea. What is a token?");
await ask("What do I like to drink?");`,
        },
      },
      {
        heading: "Long conversations cost more",
        body: "Because the full history is sent each time, every new message is more expensive than the last one. You can see it in the input tokens. Real apps remove or summarise old messages, which you will learn in Phase 5.",
      },
      {
        heading: "The system prompt",
        body: "The system prompt holds your instructions for the whole conversation: the role, the rules and the tone. Users don't write it, but don't treat it as a secret or as a security measure. A user can often get the model to repeat it or ignore it.",
      },
    ],
    resources: [{ label: "Claude docs: Working with messages", url: "https://platform.claude.com/docs/en/build-with-claude/working-with-messages" }],
    action: "Run the example, then remove the line that stores the assistant's answer and the first question from the history. Ask again and see what the model still knows.",
  },
  8: {
    intro:
      "Ask a model the same question twice and you may get two different answers. For engineers who are used to exact results, this is the hardest change. You can reduce the variation, but you should design for it.",
    sections: [
      {
        heading: "Why answers differ",
        body: "The model chooses from several likely next tokens, so small differences at the start can lead to a different answer. Older tutorials tell you to set the temperature to zero. That never guaranteed identical answers, and many current models no longer accept the setting.",
      },
      {
        heading: "What helps",
        body: "The less room there is for interpretation, the more consistent the answers get.",
        points: [
          "Say exactly what you want, including the format and the length",
          "Offer a fixed list of answers when you can",
          "Show one or two examples of a good result",
          "Ask for structured data instead of free text (Day 15)",
        ],
      },
      {
        heading: "Effort: how hard the model works",
        body: "Many current models let you choose how much work goes into an answer. More effort can give better results on hard problems, but it takes longer and costs more. For simple tasks, low effort is often enough. This example asks the same question three times.",
        code: {
          language: "typescript",
          code: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

for (let run = 1; run <= 3; run++) {
  const response = await client.messages.create({
    model: "claude-sonnet-5-6",
    max_tokens: 16000,
    output_config: { effort: "low" }, // also try "medium" and "high"
    messages: [{ role: "user", content: "Suggest one name for a coffee shop. Reply with the name only." }],
  });
  const text = response.content.find((block) => block.type === "text")?.text;
  console.log(run, text, response.usage.output_tokens);
}`,
        },
      },
      {
        heading: "Test properties, not exact text",
        body: "A test that expects one exact sentence will fail for no good reason. Check what must be true instead: the answer is valid, contains the order number, and is under 50 words. Phase 6 builds on this idea.",
      },
    ],
    resources: [
      { label: "Claude docs: Effort", url: "https://platform.claude.com/docs/en/build-with-claude/effort" },
      { label: "100 Days of Quality Engineering: Testing LLM-Powered Apps", url: "https://moatazeldebsy.github.io/100-days/qa/day/84" },
    ],
    action: "Run the example three times. Then rewrite the prompt until you get names in the same style every time. Write down which change helped most.",
  },
  9: {
    intro:
      "Model calls can take many seconds, stop early or fail. A demo ignores this. A product shows progress, checks how each call ended and has a plan for errors.",
    sections: [
      {
        heading: "Show the answer as it arrives",
        body: "With streaming, you receive the text while the model is still writing. The total time stays about the same, but the user sees something much sooner. Afterwards you still get the complete message, with its usage and its stop reason.",
        code: {
          language: "typescript",
          code: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

try {
  const stream = client.messages.stream({
    model: "claude-sonnet-5-6",
    max_tokens: 16000,
    messages: [{ role: "user", content: "Explain DNS to a new developer." }],
  });
  stream.on("text", (text) => process.stdout.write(text));

  const message = await stream.finalMessage();
  if (message.stop_reason === "max_tokens") console.log("\\n[The answer was cut off]");
  if (message.stop_reason === "refusal") console.log("\\n[The model declined to answer]");
} catch (error) {
  if (error instanceof Anthropic.RateLimitError) {
    console.error("Too many requests. Try again later.");
  } else if (error instanceof Anthropic.APIError) {
    console.error("The API call failed:", error.status, error.message);
  } else {
    throw error;
  }
}`,
        },
      },
      {
        heading: "Check why it stopped",
        body: "A response can arrive without an error and still not be usable. The stop reason tells you what happened, so check it before you use the content.",
        points: [
          "end_turn: the model finished normally",
          "max_tokens: the answer hit your limit and is incomplete",
          "tool_use: the model wants your code to do something (Phase 4)",
          "refusal: the model declined, so show a helpful message",
        ],
      },
      {
        heading: "Plan for failure",
        body: "The SDK already repeats a request a few times after short problems, so don't add your own retry loop on top. Decide what the user sees when it still fails. A clear message and a way to continue without AI are better than an endless spinner.",
      },
    ],
    resources: [
      { label: "Claude docs: Streaming", url: "https://platform.claude.com/docs/en/build-with-claude/streaming" },
      { label: "Claude docs: Handling stop reasons", url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" },
      { label: "Claude docs: Errors", url: "https://platform.claude.com/docs/en/api/errors" },
    ],
    action: "Set max_tokens to 50 and run the example again. Then turn off your network and run it once more. Is each message clear enough for a user?",
  },
  10: {
    intro:
      "You now know how models generate text, what tokens cost, how conversations work and how calls can end. Today you put it together in one small tool: a chat in your terminal that shows what each answer costs.",
    sections: [
      {
        heading: "The complete program",
        body: "Read it before you run it. You should be able to explain every line. If one isn't clear, go back to the day that covers it.",
        code: {
          language: "typescript",
          code: `import { createInterface } from "node:readline/promises";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const terminal = createInterface({ input: process.stdin, output: process.stdout });

// US dollars per million tokens. Check the current prices.
const PRICE = { input: 2, output: 10 };
const LIMIT = 0.1; // stop after 10 cents

const messages: Anthropic.MessageParam[] = [];
let total = 0;

while (total < LIMIT) {
  const question = await terminal.question("\\nYou (empty line to stop): ");
  if (!question.trim()) break;
  messages.push({ role: "user", content: question });

  const stream = client.messages.stream({
    model: "claude-sonnet-5-6",
    max_tokens: 16000,
    system: "You are a helpful assistant. Keep answers short.",
    messages,
  });
  stream.on("text", (text) => process.stdout.write(text));
  const message = await stream.finalMessage();
  messages.push({ role: "assistant", content: message.content });

  const { input_tokens, output_tokens } = message.usage;
  const cost = (input_tokens * PRICE.input + output_tokens * PRICE.output) / 1_000_000;
  total += cost;
  console.log(\`\\n[\${message.stop_reason}, $\${cost.toFixed(5)}, total $\${total.toFixed(5)}]\`);
}

terminal.close();`,
        },
      },
      {
        heading: "Improve it",
        body: "Choose at least one of these before you move on.",
        points: [
          "Handle errors as on Day 9, so that a failed call doesn't end the chat",
          "Save the conversation to a file and load it again",
          "Warn the user when the history gets long and expensive",
        ],
      },
      {
        heading: "Check what you know",
        body: "Try to answer these in one or two sentences, without looking back.",
        points: [
          "Why can a model be wrong and still sound certain?",
          "Why does the tenth message in a chat cost more than the first?",
          "How would you choose between two models for your own task?",
          "What does it mean when a call stops because of max_tokens?",
        ],
      },
    ],
    resources: [
      { label: "Claude docs: Glossary", url: "https://platform.claude.com/docs/en/about-claude/glossary" },
      { label: "Anthropic TypeScript SDK", url: "https://github.com/anthropics/anthropic-sdk-typescript" },
    ],
    action:
      "Go back to your list from Day 1. Choose the idea with the clearest value and the lowest risk, and write three sentences: who it helps, what a good answer looks like, and what happens when it is wrong. You will build on it in the next phases.",
  },
};
