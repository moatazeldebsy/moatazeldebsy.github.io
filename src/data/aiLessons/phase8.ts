import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase8Lessons: Record<number, QaLesson> = {
  71: lesson(
    "A demo has to work once, for you, with an example you chose. A product has to work on a Monday morning, for everybody, with input nobody expected. The distance between the two is most of the work.",
    [
      ["What the demo didn't show", "Ask these questions before you promise a date.", [
        "What happens when the model is slow, wrong or not available?",
        "What does it cost with ten times more users?",
        "How will we notice that quality is falling?",
        "Who gets called when it breaks?",
      ]],
      ["Define your service level", "Choose a few numbers that describe what users may expect, and include quality. AI features can be fast, available and useless at the same time. The limits are only examples, so agree on your own.", [], code("example", `Service level for the support assistant

Available   99.5% of requests get an answer or a clear message
Fast        95% start to answer within 2 seconds
Correct     90% pass the weekly quality check
Safe        0 answers with data of another customer
Affordable  under 3 cents per solved question`)],
      ["Give it an owner", "Somebody must own the feature after launch: read the samples, look at the bills and decide about changes. An AI feature without an owner slowly gets worse, and nobody notices until a customer complains in public."],
    ],
    [free.slo, free.sreBook, free.appliedLlms],
    "Write the service level for one AI feature with five lines. Mark the numbers you can't measure today. They are your next tasks.",
  ),
  72: lesson(
    "A user says \"The assistant told me something wrong yesterday\". Can you find out what it saw and did? With tracing, you can follow one request through every step, like a parcel through the post.",
    [
      ["Traces and spans", "A trace is the story of one request. A span is one step in it, with a start, an end and some details: the search, the model call, the tool."],
      ["Record what you will need", "This helper uses OpenTelemetry, an open standard that many monitoring tools understand. It measures the time of a model call and stores the numbers next to it. You also have to set up the OpenTelemetry SDK once, so that the data is sent somewhere.", [], code("typescript", `import Anthropic from "@anthropic-ai/sdk";
import { SpanStatusCode, trace } from "@opentelemetry/api";

const client = new Anthropic();
const tracer = trace.getTracer("support-assistant");

export function tracedCall(promptVersion: string, params: Anthropic.MessageCreateParamsNonStreaming) {
  return tracer.startActiveSpan("model call", async (span) => {
    try {
      const response = await client.messages.create(params);
      span.setAttributes({
        "app.prompt_version": promptVersion,
        "gen_ai.request.model": params.model,
        "gen_ai.usage.input_tokens": response.usage.input_tokens,
        "gen_ai.usage.output_tokens": response.usage.output_tokens,
        "app.stop_reason": response.stop_reason ?? "unknown",
      });
      return response;
    } catch (error) {
      span.setStatus({ code: SpanStatusCode.ERROR, message: String(error) });
      throw error;
    } finally {
      span.end();
    }
  });
}`)],
      ["Careful with the text", "The full prompt and answer are the most useful part and also the most private. Decide who may read them, remove personal data and delete them after a fixed time. The numbers can be kept longer."],
      ["Show an ID", "Put the trace ID into the error message or the feedback form. Then a complaint leads you directly to the right request."],
    ],
    [free.otel, free.langfuse, free.monitoring],
    "Take one request of your AI feature and write down everything you could find out about it a day later. What is missing to explain a wrong answer?",
  ),
  73: lesson(
    "Normal monitoring tells you if a service is up and fast. An AI feature can be both and still give bad answers. Add quality and cost to your dashboard, and keep it small enough that people look at it.",
    [
      ["Four groups of numbers", "Start with one or two from each.", [
        "Health: errors, limits reached, answers that were cut off",
        "Speed: time to the first word, time to the end",
        "Cost: per solved task and per day",
        "Quality: failed checks, repeated questions, answers changed by users",
      ]],
      ["Look at the slow and expensive end", "An average hides the pain. If most tasks cost one cent and a few cost two dollars, the average looks fine. Show the 95th percentile, which is the value that only 5% of requests exceed."],
      ["Alerts need an action", "Wake somebody up only if they can do something about it now. For everything else, a daily report is enough. The limits are only examples, so agree on your own.", [], code("example", `ALERT NOW
- Errors above 5% for 10 minutes          -> use the fallback, check provider
- Cost today is three times the normal day -> find the user or the loop
- Any answer with data of another customer -> switch the feature off

LOOK AT IT TOMORROW
- Failed quality checks up by 5 points this week
- Average answer 30% longer than last month`)],
      ["Watch for slow changes", "Users change, documents get old and new topics appear. Compare this week with last month, and look at a sample of real answers when a line moves."],
    ],
    [free.monitoring, free.langfuse, free.slo],
    "Sketch your dashboard on paper with at most eight numbers. For every alert, write down who receives it and what they do first.",
  ),
  74: lesson(
    "Waiting feels longer than it is, especially in front of an empty screen. First make the waiting pleasant, then make it shorter. Often you can do both without a different model.",
    [
      ["Find out where the time goes", "Use your traces. Many teams blame the model and then find a slow search, or three calls that wait for each other without a reason."],
      ["Make it feel faster", "Users accept a longer answer if they can see progress.", [
        "Stream the text, so people can start reading",
        "Say what is happening: \"Searching 3 documents\"",
        "Show the result of the search before the answer is written",
      ]],
      ["Make it really faster", "Try these from top to bottom, and measure each one.", [
        "Ask for shorter answers, because writing takes most of the time",
        "Run independent steps at the same time",
        "Remove calls that plain code can replace",
        "Send less text, and use prompt caching for the part that repeats",
        "Use lower effort or a smaller model for simple steps",
      ]],
      ["Check the quality again", "Every change on this list can make answers worse. Run your evals before and after. A fast wrong answer helps nobody."],
    ],
    [free.latency, free.caching, free.effort],
    "Measure the time to the first word and the total time for ten requests. Find the longest step in the slowest one, and try one idea from the list.",
  ),
  75: lesson(
    "Many apps send the same long text again and again: instructions, tool descriptions, a handbook. With prompt caching, the provider remembers this part for a short time and charges much less for it when it is used again.",
    [
      ["The beginning must be identical", "The cache works from the start of the request up to the first difference. One changed character near the top makes everything after it new.", [
        "First: things that never change, such as rules and tools",
        "Then: things that rarely change, such as documents",
        "Last: things that always change, such as the question",
      ]],
      ["Use it and check it", "Run this twice within five minutes with a long file. The first call writes to the cache, and the second one should read from it. Very short texts aren't cached.", [], code("typescript", `import { readFileSync } from "node:fs";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const handbook = readFileSync("handbook.md", "utf8");

const response = await client.messages.create({
  model: "claude-sonnet-5-6",
  max_tokens: 16000,
  system: [
    { type: "text", text: "Answer questions about our handbook. Say so if it has no answer." },
    { type: "text", text: handbook, cache_control: { type: "ephemeral" } },
  ],
  messages: [{ role: "user", content: process.argv[2] ?? "How many holidays do I have?" }],
});

const { cache_creation_input_tokens, cache_read_input_tokens, input_tokens } = response.usage;
console.log({ written: cache_creation_input_tokens, read: cache_read_input_tokens, normal: input_tokens });`)],
      ["Why it often doesn't work", "If the number of read tokens stays at zero, look for something that changes: today's time in the instructions, a random ID, tools in a different order or the user's name in the first line."],
      ["Does it pay off?", "Writing to the cache costs a little more than normal input, and reading costs only a small part of it. So it helps when the same text is used again before the cache expires. For a text you send once a day, it doesn't."],
    ],
    [free.caching, free.pricing],
    "Look at the start of your requests and find everything that changes from call to call. Move it to the end, switch on caching and compare the usage numbers.",
  ),
  76: lesson(
    "AI costs grow quietly. The bill gets bigger because the feature is popular, and also because of a loop, a long history or a prompt that nobody cleaned up. Find out which one it is.",
    [
      ["Sort before you save", "List your features by total cost per month. Usually one or two cause most of it. Work on these and ignore the rest."],
      ["What usually helps", "The first ones cost you no quality.", [
        "Cache the parts that repeat",
        "Send less: fewer documents, shorter history, smaller tool results",
        "Stop loops early with a budget",
        "Use batch processing for work that can wait. Many providers offer it at a lower price",
        "Then test a smaller model or lower effort with your evals",
      ]],
      ["Work that can wait", "Summaries for tomorrow's report don't need an answer in two seconds. This example sends many texts in one batch.", [], code("typescript", `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const reviews = ["Great app, but the login is slow.", "I can't find my invoices."];

const batch = await client.messages.batches.create({
  requests: reviews.map((review, i) => ({
    custom_id: \`review-\${i}\`,
    params: {
      model: "claude-sonnet-5-6",
      max_tokens: 2000,
      messages: [{ role: "user", content: \`Name the main topic in one or two words: \${review}\` }],
    },
  })),
});

console.log("Started", batch.id, "- get the results later with client.messages.batches.results(id)");`)],
      ["Look at the cost of a finished task", "A cheaper model that needs three attempts isn't cheaper. And if a task saves someone 20 minutes, a cost of ten cents may not be your problem at all."],
    ],
    [free.pricing, free.batch, free.finops],
    "Calculate the cost of one finished task for your most expensive feature. Find the biggest part of it and estimate what one idea from the list would save.",
  ),
  77: lesson(
    "Your feature depends on a service you don't control. It will be slow, full or down at some point. Decide now what your users will see on that day.",
    [
      ["Three different problems", "Each one needs its own reaction.", [
        "You send too much: slow down, wait and use a queue",
        "The service is overloaded: try again a little later",
        "Your request is wrong: don't repeat it, fix it",
      ]],
      ["Wait sensibly", "Wait a little longer after each attempt and add some randomness, so that not all clients return at the same second. Many SDKs do this for you. Check what yours does before you add your own loop, or five attempts in one place and five in another become 25."],
      ["Protect the important work", "When capacity is limited, a customer's question should go before a nightly report. Use separate queues, and set a limit for each user, so that one person can't use everything."],
      ["Prepare a plan B", "Choose what fits, and test it.", [], code("example", `PLAN B, from best to simplest

1. Another model or region, already tested with our evals
2. A saved answer, if the question is a common one
3. Normal search results without a written answer
4. "The assistant isn't available. Write to us here."

Never: an endless spinner, or an invented answer`)],
      ["Try it once", "Block the provider in a test environment and use your app. A plan B that nobody has tried is only a hope."],
    ],
    [free.retries, free.rateLimits, free.cascading],
    "Turn off the connection to the model in your test environment. Write down what users see after 5, 30 and 120 seconds, and improve the worst moment.",
  ),
  78: lesson(
    "A new prompt or model changes the behaviour for all users at once. Treat it like a risky release: test it, show it to a few people, watch and be ready to go back.",
    [
      ["Go step by step", "Each step finds problems the one before couldn't see.", [
        "Evals: is it better on the cases we know?",
        "Shadow run: the new version works on real requests, but nobody sees its answers",
        "Small group: 5% of users get the new version",
        "Everyone: with the old version still ready",
      ]],
      ["Keep each user on one version", "It is confusing if the assistant behaves differently on every visit. This function gives the same person the same version each time.", [], code("typescript", `import { createHash } from "node:crypto";

export function inRollout(feature: string, userId: string, percent: number) {
  const hash = createHash("sha256").update(\`\${feature}:\${userId}\`).digest();
  return (hash.readUInt32BE(0) % 100) < percent;
}

const users = Array.from({ length: 10_000 }, (_, i) => \`user-\${i}\`);
const share = users.filter((user) => inRollout("prompt-v2", user, 5)).length / users.length;
console.log(\`\${(share * 100).toFixed(1)}% get the new version\`);`)],
      ["Decide the rules first", "Write down before you start what has to be better, what must not get worse and what makes you stop. When the numbers are on the screen, everyone finds a reason to continue."],
      ["Change one thing", "New model, new prompt and new search in one release? If quality falls, you won't know why."],
    ],
    [free.canary, free.toggles, free.llmPractices],
    "Write the release plan for your next prompt change: the steps, the numbers you watch and the exact reason to go back.",
  ),
  79: lesson(
    "The model you use today will be switched off one day. Providers announce this in advance, but the date always seems to come at a bad time. If you are prepared, an upgrade is a normal week.",
    [
      ["Be ready to change", "Three things decide how hard it will be.", [
        "The model name is in one place, not in 30 files",
        "You have evals that show if the new model is good enough",
        "Someone reads the provider's announcements",
      ]],
      ["How to upgrade", "First run your evals with the new model and the old prompt. Then clean up the prompt, because rules that corrected an old model may confuse the new one. Check cost and speed as well, and release step by step as you learned yesterday."],
      ["When quality breaks", "AI incidents often have no error message. Somebody notices strange answers. Prepare a short plan.", [], code("runbook", `THE ASSISTANT GIVES BAD ANSWERS

1. How bad?      Wrong, harmful or private data? Private data: switch off now
2. Since when?   Compare with releases: prompt, model, documents, tools
3. Who?          Everyone, one language, one customer?
4. Go back       To the last good version, even without knowing the cause
5. Tell people   What happened, what it means for them, next update
6. Learn         Add the cases to the evals, write the review`)],
      ["Review without blame", "Ask how the problem could reach the users and why nobody noticed earlier. The answer is usually a missing test or a missing number, and not a careless person."],
    ],
    [free.deprecations, free.postmortem, free.incidentAtlassian],
    "Search your code for model names. Move them to one place, find out when your model will be retired and put a reminder in your calendar.",
  ),
  80: lesson(
    "You end the phase with one page that shows how your AI feature is doing. You don't need a big platform for the first version. A log file and a short script already answer the most important questions.",
    [
      ["Log one line per task", "Write down the numbers you will need, without the text. The numbers are invented.", [], code("json", `{"time":"2026-12-01T09:12:04Z","feature":"triage","version":"v7","ms":1840,"cost":0.004,"ok":true}
{"time":"2026-12-01T09:12:09Z","feature":"triage","version":"v7","ms":5210,"cost":0.019,"ok":false}`)],
      ["Turn it into a summary", "Run it with npx tsx report.ts log.jsonl. When this isn't enough any more, send the same numbers to Grafana or another tool.", [], code("typescript", `import { existsSync, readFileSync } from "node:fs";

type Entry = { feature: string; version: string; ms: number; cost: number; ok: boolean };

const file = process.argv[2] ?? "log.jsonl";
const log: Entry[] = existsSync(file)
  ? readFileSync(file, "utf8").trim().split("\\n").map((line) => JSON.parse(line))
  : [
      { feature: "triage", version: "v7", ms: 1840, cost: 0.004, ok: true },
      { feature: "triage", version: "v7", ms: 5210, cost: 0.019, ok: false },
      { feature: "triage", version: "v8", ms: 1500, cost: 0.003, ok: true },
    ];

const p95 = (values: number[]) => values.toSorted((a, b) => a - b)[Math.ceil(values.length * 0.95) - 1];
const groups = Object.groupBy(log, (entry) => \`\${entry.feature} \${entry.version}\`);

console.table(
  Object.entries(groups).map(([name, entries = []]) => {
    const passed = entries.filter((entry) => entry.ok).length;
    const cost = entries.reduce((sum, entry) => sum + entry.cost, 0);
    return {
      name,
      tasks: entries.length,
      "passed %": Math.round((passed / entries.length) * 100),
      "p95 ms": p95(entries.map((entry) => entry.ms)),
      "cost per success": passed ? (cost / passed).toFixed(4) : "no success",
    };
  }),
);`)],
      ["Use it every week", "Look at the page together for ten minutes. Ask one question: what changed, and do we know why?"],
      ["Check what you know", "Answer without looking back.", [
        "Which numbers does an AI feature need beyond errors and speed?",
        "Why does the order of text matter for caching?",
        "What is a shadow run?",
        "What do you do first when answers suddenly get worse?",
      ]],
    ],
    [free.monitoring, free.langfuse, free.otel],
    "Create the summary for one feature with real or invented numbers. Show it to the owner of the feature and ask which decision it would help with.",
  ),
};
