import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase9Lessons: Record<number, QaLesson> = {
  81: lesson(
    "One team with an AI feature can do everything by itself. With ten teams, ten people are solving the same problems: keys, costs, tests, privacy. A platform solves them once and lets the teams get on with their own work.",
    [
      ["Signs that you need one", "If several of these sound familiar, it's time.", [
        "Nobody knows which AI services the company uses, or what they cost",
        "Every team asks legal the same questions",
        "API keys are shared in chat",
        "Each team builds its own way to test and to trace",
      ]],
      ["Start with what hurts", "Don't build an AI platform because it sounds modern. Talk to five teams and write down where they lost time. Often the first need is small: a safe way to get access, and an example that works."],
      ["Treat it as a product", "Your users are engineers with other options. If the platform is slow or complicated, they will go around it. It needs an owner, good documentation, support and the courage to remove what nobody uses."],
      ["What stays with the teams", "The platform offers the road. The teams know their users, write their prompts and are responsible for the quality of their feature. If the platform team takes this over too, it becomes a bottleneck."],
    ],
    [free.platforms, free.platformPaper, free.ownPlatform],
    "Ask three teams what cost them the most time in their last AI project. Write down the answers in their words, and look for the problem all three share.",
  ),
  82: lesson(
    "An AI gateway stands between your apps and the model providers. All requests go through it. That gives you one place for keys, limits, logs and rules, and it also gives you one place that must never fail.",
    [
      ["What it can do", "Start with the first two.", [
        "Access: apps get their own key, and the real provider key stays in one place",
        "Usage: who uses which model, and what does it cost?",
        "Limits: per team, per app or per user",
        "Routing: another model or region when something fails",
        "Rules: which data may go to which provider",
      ]],
      ["Configuration as code", "Teams ask for a change with a pull request, and everybody can see what is allowed. This is a simplified example, not the format of a certain product. The numbers are invented.", [], code("yaml", `apps:
  support-assistant:
    owner: team-support
    models: [standard, small]
    data: customer-data
    monthly_budget_eur: 800
    requests_per_minute: 120

models:
  standard: { provider: provider-a, region: eu, fallback: provider-b }
  small:    { provider: provider-a, region: eu }`)],
      ["Build or use one", "There are open-source gateways, and many API gateways and cloud providers offer similar features. Write your own only if you have a need nobody covers. Check how fast a gateway supports new model features, because this is where many of them are weak."],
      ["Keep it reliable", "If the gateway is down, all AI features are down. Run more than one copy, keep it simple, measure the time it adds and don't store prompts there without a good reason."],
    ],
    [free.litellm, free.ownPlatform, free.owaspSecrets],
    "List all apps in your area that call a model, with owner, provider and place of the key. If this takes more than an hour, you have found the first argument for a gateway.",
  ),
  83: lesson(
    "A golden path is the easiest way to do something right. For AI features, this means a template that already contains testing, tracing, limits and privacy. Teams start with a working feature and not with an empty folder.",
    [
      ["What belongs in the template", "Everything a team would otherwise forget or postpone.", [], code("example", `ai-feature-template/
  src/feature.ts         one model call with schema and error handling
  prompts/feature.md     the prompt, in its own file
  evals/cases.jsonl      10 example cases, ready to replace
  evals/run.ts           the runner, already in the pipeline
  docs/feature-record.md purpose, data, owner, risks
  dashboard.json         quality, cost and speed
  README.md              from zero to running in 15 minutes`)],
      ["Good defaults, open doors", "The template decides the boring things: how to log, where the key comes from, what the limits are. Teams may leave the path if they have a reason. Then they take care of what the template did for them."],
      ["Offer it where people look", "In a developer portal such as Backstage, a team fills in a name and an owner and gets a repository with everything connected. The feature also appears in the catalog from the first day."],
      ["Test it like a user", "Ask someone new to start with it and measure the time to the first working answer. Repeat this after every larger change. A template that doesn't run is worse than none."],
    ],
    [free.backstageTemplates, free.platforms, free.ownPlatform],
    "Take your best AI project and remove everything that is specific to it. What is left is the first version of your template. Let one colleague try it.",
  ),
  84: lesson(
    "Somewhere in your company, someone has already written a good prompt for release notes. Someone else is writing it again right now. A simple catalog helps people to find what exists and whom to ask.",
    [
      ["What to share", "Share things that solve a complete task.", [
        "Prompts with test cases",
        "Tools and MCP servers",
        "Skills or instructions for coding assistants",
        "Test sets, if the data allows it",
      ]],
      ["Every entry needs an owner", "A catalog without owners becomes a graveyard. Backstage and similar tools can store entries next to your services. The numbers are invented.", [], code("yaml", `apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  name: release-notes-prompt
  description: Writes release notes for customers from merged pull requests
  tags: [ai, prompt]
  annotations:
    example.com/last-eval: "46 of 50 on 2026-11-20"
spec:
  type: ai-prompt
  lifecycle: production
  owner: team-mobile`)],
      ["Versions protect people", "If ten teams use your prompt and you improve it, you change ten products. Give it versions, write down what changed and let the teams decide when to update."],
      ["Copying is fine too", "Not everything has to be shared forever. If a team only needs a starting point, let them copy it. Shared code makes sense when a correction should reach everybody."],
    ],
    [free.backstageCatalog, free.promptfoo],
    "Ask in your company's chat: \"Which prompt do you use every week?\" Collect the five best answers on one page, each with an owner and an example.",
  ),
  85: lesson(
    "One MCP server on a laptop is easy. Forty servers from different teams, with access to real systems, are not. They need the same care as any other service in your company.",
    [
      ["Four questions for every server", "If you can't answer them, it shouldn't run.", [
        "Who owns it, and who is called when it fails?",
        "Which systems and data can it reach?",
        "How do users sign in, and whose rights are used?",
        "Which tools change something?",
      ]],
      ["Run them like services", "Local servers are fine for personal tools. For shared ones, use your normal platform: containers, health checks, logs, updates and a sign-in through your company account."],
      ["One list of approved servers", "Publish which servers people may use, with a short description and the risks. Check servers from outside like any other dependency: who writes it, how active it is and what it is able to do. Fix the version, because an update could change what a tool does."],
      ["Plan the end as well", "Tools are forgotten quickly. Look at the usage every three months. If nobody has used a server, tell its owner and switch it off. Every server you remove is one door less."],
    ],
    [free.mcpSecurity, free.mcpAuth, free.kubernetes],
    "Make a list of all MCP servers your team uses, including local ones. Answer the four questions for each and remove at least one.",
  ),
  86: lesson(
    "Most teams agree that evals are important, and most don't have any. The usual reason is effort. If the platform makes it easy, teams will start with ten cases, and that is already a big step.",
    [
      ["What the platform can offer", "Take away the boring parts.", [
        "A runner that works in every pipeline",
        "A common format for cases and results",
        "A page that shows results over time",
        "Tested judges for common questions, such as \"Is this supported by the source?\"",
        "A budget, so nobody has to ask for permission",
      ]],
      ["What only the team can do", "No platform knows what a good answer is for the insurance team. The cases and the expected results must come from the people who know the subject. Offer help: a two-hour workshop in which a team writes its first 20 cases is worth more than a long guide."],
      ["Set a small minimum", "Agree on a rule that everyone can meet, for example: before the first customer sees it, a feature has 20 cases, a target and an owner. Higher risks need more. Explain the reason and make the easy way the right way."],
      ["Don't compare teams", "A result of 80% can be excellent for a hard task and terrible for an easy one. Compare a feature with its own past and not with other features."],
    ],
    [free.evalsHamel, free.promptfoo, free.ownQa],
    "Plan a two-hour workshop with one team: 30 minutes for the goal, 60 for the cases, 30 for the first run. Invite someone who knows the subject.",
  ),
  87: lesson(
    "At the end of the month, a single large bill arrives. Who caused it, and was it worth it? If teams can see their own cost, they usually fix the biggest waste without being asked.",
    [
      ["Make the cost visible", "Every request should carry the name of the app and the team. The gateway from Day 82 is a good place for this. Without names, you can only guess."],
      ["Compare cost with benefit", "A total alone leads to the wrong discussion. The numbers are invented.", [], code("example", `Team      Feature            Cost/month   Per task   What we get
Support   Reply drafts       1,900 EUR    0.03 EUR   6 minutes saved per ticket
Mobile    Release notes         40 EUR    0.80 EUR   1 hour saved per release
Search    Query rewriting    3,200 EUR    0.01 EUR   not measured  <- ask here`)],
      ["Use budgets as a signal", "Send a message at 80% of the budget, and talk before you block anything. A hard stop in the middle of the month punishes the customers. For experiments, a small fixed amount without questions helps people to try things."],
      ["Count the whole cost", "Tokens are only one part. Think also about hosting, licences for coding assistants and the hours people spend on building and checking. Sometimes the cheapest token price leads to the most expensive solution."],
    ],
    [free.finops, free.opencost, free.pricing],
    "Create the table for your three largest AI costs, including licences. Mark each line where nobody can say what you get for it.",
  ),
  88: lesson(
    "A policy in a PDF is read once. A policy in the pipeline is checked every time. Turn the AI rules that a machine can check into code, and keep people for the questions that need judgement.",
    [
      ["Which rules fit", "Good candidates have a clear yes or no.", [
        "Only approved models and regions are used",
        "Every AI feature has an owner and a risk level",
        "Features with customer data have evals and a deletion date",
        "No provider key in the repository",
      ]],
      ["An example with Open Policy Agent", "This policy checks the configuration of an app. The messages say what to do, not only what is wrong.", [], code("rego", `package ai.features

import rego.v1

approved := {"standard", "small"}

deny contains msg if {
	some model in input.models
	not model in approved
	msg := sprintf("Model %q isn't approved. Use one of %v or ask the AI platform team.", [model, approved])
}

deny contains msg if {
	input.data == "customer-data"
	not input.evals
	msg := "Features with customer data need evals. The template shows how to add them."
}`)],
      ["Start with a warning", "Show the result for a few weeks before you block anything. You will find mistakes in the rule and cases nobody thought of."],
      ["Allow exceptions", "Someone will have a good reason. Give them a simple way: who decides, why, and until when. An exception without an end date becomes the new rule."],
    ],
    [free.opa, free.nist, free.ownPlatform],
    "Take your company's AI rules and mark each sentence: can a machine check this? Write the first check for the one that is broken most often.",
  ),
  89: lesson(
    "You can download open models and run them yourself. That sounds cheap and private. It can be, but you also take over the work of a provider: hardware, updates, scaling and nights on call.",
    [
      ["Good reasons", "One of them should be really strong.", [
        "Data may not leave your own systems",
        "Large, steady use of a fairly simple task",
        "You need a model adapted to a special subject",
        "It must work without internet",
      ]],
      ["Do an honest calculation", "A graphics card costs money at night too, when nobody uses it.", [], code("example", `Hosting it ourselves, per month
  Hardware for the busiest hour, plus one spare    ______
  Time to run it: updates, security, on call       ______
  Time to compare and change models                ______

Using an API, per month
  Our real tokens x price                          ______
  Gateway and contract work                        ______

Used hours of our hardware / all hours             ____ %`)],
      ["Try it in small steps", "Run a small open model on your own computer to learn the basics. For real use, special servers such as vLLM handle many requests at the same time. Use the same evals as for the API, because a model that looks good in a ranking may be weak at your task."],
      ["Check the licence", "Open doesn't always mean free for every use. Read the licence of the model, especially for commercial products."],
    ],
    [free.vllm, free.kubernetes, free.finops],
    "Fill in the calculation with rough numbers for one feature. How many requests a day would you need before hosting it yourself is cheaper?",
  ),
  90: lesson(
    "Bring the phase together: a team comes with an idea in the morning and shows a safe first version to a few colleagues in the evening. Plan this day in detail, and you will see what your platform is missing.",
    [
      ["The day", "Write down what the team does and what the platform does for them.", [], code("example", `09:00  Idea and goal            Page with good and bad use cases
10:00  Create the project       Template from the portal
10:30  Access to a model        Key and budget come automatically
11:00  First prompt             Examples from the catalog
13:00  20 test cases            Runner and format are there
15:00  Data and risk check      Short form, clear answer the same day
16:00  Release to 10 people     Pipeline, tracing, dashboard, off switch
17:00  First feedback           Link in the app`)],
      ["Find the longest wait", "In most companies, building isn't the slow part. Waiting is: for access, for an approval, for an answer. Measure the time between the steps. Your next improvement is there, and it is often a conversation and not a tool."],
      ["Measure your success", "Ask three things every quarter.", [
        "How long does it take from an idea to the first users?",
        "How many teams use the path without being told to?",
        "What did the last team that left the path need?",
      ]],
      ["Check what you know", "Answer without looking back.", [
        "Which two features of a gateway do you need first?",
        "What belongs in a template for AI features?",
        "Which rules should be code, and which not?",
        "When is hosting your own model a good idea?",
      ]],
    ],
    [free.platformPaper, free.backstageTemplates, free.ownPlatform],
    "Go through the day with a real team and a real idea. Write down every time they had to wait or ask, and choose the longest one as your next task.",
  ),
};
