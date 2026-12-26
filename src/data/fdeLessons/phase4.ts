import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase4Lessons: Record<number, QaLesson> = {
  31: lesson(
    "You open a repository with 400,000 lines, and tomorrow someone expects your opinion. You can't read everything. You can find the main roads in a day, if you look in the right order.",
    [
      ["A plan for the day", "Go from the outside to the inside.", [
        "Run it. If this takes all morning, you have already learned something",
        "Find the entry points: pages, endpoints, jobs, messages",
        "Look at the database tables. They show what the business is about",
        "Follow one important action from the click to the database",
        "Read the tests of the most important part",
      ]],
      ["Let Git tell you the story", "The history shows where the work happens and who knows about it.", [], code("bash", `# Files changed most often in the last year
git log --since="1 year ago" --name-only --pretty=format: | grep . | sort | uniq -c | sort -rn | head -20

# Who knows the billing code?
git shortlog -sn --since="1 year ago" HEAD -- src/billing

# Why does this line exist?
git log -L 40,60:src/billing/invoice.ts`)],
      ["Use an AI assistant as a guide", "Ask it for a map, for the way of one request or for the place where a rule is implemented, and always ask for file names and lines. Then open the files. It's often right and sometimes convincingly wrong. Check first if the customer allows such tools with their code."],
      ["Draw what you found", "One page with boxes, arrows and question marks. Show it to a developer from the team. Their corrections are the fastest lesson you'll get."],
    ],
    [free.legacy, free.c4, free.claudeCode],
    "Choose an open-source project you don't know and take two hours. Draw the map and explain how one action travels through the system.",
  ),
  32: lesson(
    "At home, you have admin rights and fast internet. At the customer, you wait two weeks for a laptop that can't install anything. This isn't an accident in the project. It's part of it, so plan for it.",
    [
      ["Ask early, with a list", "Access is often the slowest step. Send your list before the project starts.", [], code("checklist", `[ ] Account, laptop or remote desktop, building pass
[ ] Repository, ticket system, chat, documentation
[ ] Test environment with useful data
[ ] Read access to: ______ (say why you need it)
[ ] Allowed tools: editor, containers, AI assistants
[ ] Way to production: who approves, how often, when not
[ ] Contact for access problems, with phone number`)],
      ["Work while you wait", "There is almost always something you can do: talk to users, draw the process, write a test with invented data or build the part that needs no access. Tell your sponsor every week what is blocked, for how long and what it costs."],
      ["Don't go around the rules", "Sending data to your private laptop \"just for today\" can end the project and your job. If a rule stops you, explain the problem and ask for an official exception. Security teams respect people who ask."],
      ["Write down the setup", "Note every step until the system runs on your machine. The next person needs hours instead of days, and the customer's own team will thank you as well."],
    ],
    [free.twelveFactor, free.doraDocs],
    "Set up one of your projects on a fresh computer or in an empty container and write down every missing step. Correct the instructions.",
  ),
  33: lesson(
    "You would love to use the new framework. In six months, you'll be gone, and two people from the customer's IT will have to repair it on a Friday evening. Choose for them.",
    [
      ["Use what is already there", "If the customer runs Java and Oracle, your small Rust service with a graph database is a burden, however elegant it is. Ask which technology the team can maintain, and start from there."],
      ["A limited amount of new things", "Dan McKinley describes it with innovation tokens: a company can only afford a few. Use yours where it brings a real advantage, such as the AI part, and keep everything around it ordinary."],
      ["Ask before you add something", "Every new part has to be learned, updated, secured and paid for.", [], code("checklist", `[ ] Does something the customer already has solve this well enough?
[ ] Who will update it in two years?
[ ] Can the team find help or hire people for it?
[ ] What happens when it fails at night?
[ ] How do we get rid of it again?`)],
      ["Write down the reason", "A short decision record explains to your successors why you did it this way, and what you decided against. Half a page is enough. Without it, somebody will rebuild it a year later and find the same problems."],
    ],
    [free.boring, free.adr],
    "Write a decision record for the last technology you introduced: the situation, the options, the decision and the consequences. Would you decide the same way today?",
  ),
  34: lesson(
    "At the customer, there is often no frontend colleague, no database specialist and nobody for the server. You don't need to master everything. You need to bring one useful thing from the idea to the user without waiting for others.",
    [
      ["The useful minimum", "Check where you'd get stuck today.", [
        "Screen: a form, a table, messages for loading and errors",
        "API: an endpoint with checked input and clear errors",
        "Data: a sensible table, a query, a safe change to the structure",
        "Sign-in: connect an existing login, check roles",
        "Operation: a container, configuration, logs, a health check",
      ]],
      ["Build one thin slice", "Go through all layers with the smallest possible feature: one field, one endpoint, one table, really deployed. You'll find the hard parts on the first day, and they are usually the connections between the layers."],
      ["Simple is fast", "An internal tool for 12 people doesn't need a design system or microservices. A server that creates simple pages and one database will carry you surprisingly far."],
      ["Know when to ask", "Get an expert for security questions, for money and personal data, and for databases with millions of rows. Prepare your question well, and you'll often need only 30 minutes of their time."],
    ],
    [free.twelveFactor, free.doraBatches, free.ownPlatform],
    "Build a thin slice in one evening: a page with one input that saves something and shows it again, running somewhere outside your laptop. Note where you lost the most time.",
  ),
  35: lesson(
    "Three months of silence followed by a big launch is the riskiest plan there is. If the customer sees something useful every few days, mistakes stay small and trust grows.",
    [
      ["Cut across the layers", "\"First the database, then the API, then the screen\" means that nobody can use anything until the end. Cut the work so that each piece helps someone.", [], code("example", `Goal: dispatchers get suggested answers

Slice 1  A list of today's delivery questions, read only       day 2
Slice 2  The matching order appears next to each email         day 4
Slice 3  A suggested answer to copy, for one kind of question  day 8
Slice 4  Send directly from the page                           day 12
Slice 5  More kinds of questions                               from day 13`)],
      ["Hide what isn't finished", "With a feature flag, new code can be in production without being visible. You switch it on for yourself, then for two users, then for all. If there's a problem, you switch it off within seconds."],
      ["Always know the way back", "Before each release, answer one question: how do we return to yesterday? For code, it's usually easy. For data, it isn't, so make database changes in small steps that work with the old and the new version."],
      ["Follow the customer's rhythm", "Some companies release every two weeks, and never in December. Respect it, but show your progress in a test environment in between. Often you can agree on a faster way for changes with a low risk."],
    ],
    [free.doraBatches, free.toggles, free.shapeUp],
    "Take a feature that is planned for several weeks. Cut it into five slices, each useful on its own. Could the first one be ready in two days?",
  ),
  36: lesson(
    "You have to change code that nobody understands and that has no tests. Writing all the missing tests is impossible, and changing it blindly is dangerous. There is a way between the two.",
    [
      ["Record what it does today", "You don't know if the behaviour is right, but you know that people depend on it. So save the current output for many inputs and compare after your change. These are called characterisation or approval tests.", [], code("typescript", `import { existsSync, readFileSync, writeFileSync } from "node:fs";

// Stands for the old function nobody dares to touch
function shippingPrice(weight: number, country: string) {
  if (country === "DE") return weight > 20 ? 14.9 : 4.9;
  return weight > 20 ? 39 : 17;
}

const results: Record<string, number> = {};
for (const country of ["DE", "FR", "", "de"]) {
  for (const weight of [0, 1, 20, 20.1, 500, -1]) results[\`\${country}|\${weight}\`] = shippingPrice(weight, country);
}

const file = "shipping.approved.json";
const current = JSON.stringify(results, null, 2);
if (!existsSync(file)) {
  writeFileSync(file, current);
  console.log("Saved the current behaviour. Read it and commit it.");
} else {
  console.log(readFileSync(file, "utf8") === current ? "No change" : "The behaviour has changed!");
}`)],
      ["Protect the important paths", "Ask the customer: \"What must never break?\" Usually it's three to five things, such as creating an order or printing an invoice. Write an end-to-end test for each. It's more useful than 200 tests for details."],
      ["Change little at a time", "Separate cleaning up from changing the behaviour, and never do both in one step. If something breaks, you'll know which change it was."],
      ["Strange isn't always wrong", "In the example, \"de\" in small letters is treated like another country. It may be a bug, or an old system may depend on it. Ask before you repair it."],
    ],
    [free.approvalTests, free.legacy, free.pact],
    "Find an old function without tests. Record its output for 20 inputs, including strange ones. Which result surprises you?",
  ),
  37: lesson(
    "It doesn't work. Your side says it's their network, their side says it's your software. Whoever has evidence ends the discussion. Try to be the one who has it.",
    [
      ["Cut the path in half", "Write down every step between the user and the data. Check in the middle: does the request arrive there correctly? Then you know in which half to look. Repeat it until only one step is left."],
      ["Ask the basic questions", "They solve more cases than you'd think.", [
        "What exactly happens, for whom and since when?",
        "What changed just before that?",
        "Does it happen always, sometimes or only once?",
        "Is there a case that works? What is different about it?",
      ]],
      ["Collect evidence", "Use one ID that travels through all systems, and compare times in the same time zone. These commands show if the problem is the name, the connection, the certificate or the answer.", [], code("bash", `# Does the name lead to the right address?
dig +short api.customer.example

# How far does the connection get, and how long does each part take?
curl -sv -o /dev/null \\
  -w 'dns %{time_namelookup}s  tls %{time_appconnect}s  first byte %{time_starttransfer}s  status %{http_code}\\n' \\
  https://api.customer.example/health

# Which change broke it?
git bisect start && git bisect bad && git bisect good v1.4.0`)],
      ["Share facts, not blame", "\"We send the request at 10:02:11 and get no answer within 30 seconds. Can you see it in your firewall log?\" This invites help. \"Your firewall is broken\" starts a fight, and it may be your mistake after all."],
    ],
    [free.bisect, free.monitoring, free.sreBook],
    "Draw the path of one request in a system you know, from the browser to the database. Write next to every step how you could prove that it works.",
  ),
  38: lesson(
    "\"Can you just add an exception for us?\" Every exception in the code is small. Fifty of them make a product that nobody can change any more. Look for a way that helps this customer and keeps the product healthy.",
    [
      ["Go down this list", "Stop at the first step that solves the problem.", [
        "Can the customer do it with an existing feature?",
        "Is a setting enough?",
        "Can they connect their own part through an API or a webhook?",
        "Would the feature be useful for many customers?",
        "Only then: a special solution, separated from the main code",
      ]],
      ["Describe the difference, not the customer", "The first version grows with each new customer. The second one doesn't.", [], code("typescript", `// Grows with every customer
export const daysToPayOld = (customer: string) =>
  customer === "acme" || customer === "globex" ? 60 : 30;

// The difference is data. Support can change it without a release
type Settings = { daysToPay: number };
const defaults: Settings = { daysToPay: 30 };

export const settingsFor = (custom: Partial<Settings>): Settings => ({ ...defaults, ...custom });

console.log(settingsFor({}).daysToPay, settingsFor({ daysToPay: 60 }).daysToPay); // 30 60`)],
      ["Settings cost something too", "Each one doubles the number of combinations you'd have to test. Add a setting when a customer really needs it, and remove those that nobody uses."],
      ["Never copy the product", "A separate copy for one customer is fast today. In a year, it has none of the new features and all of the old security holes. If you can't avoid it, agree on an owner, a price and an end date."],
    ],
    [free.toggles, free.fdeLatent, free.boring],
    "Search your code for the names of customers, countries or teams in conditions. Choose one and turn it into a setting.",
  ),
  39: lesson(
    "The customer's engineers will live with your work for years. If they only see it at the handover, they will rebuild it. If they built it with you, they will defend it.",
    [
      ["Begin with respect", "They have kept the system alive with little time and little thanks. Ask what they are proud of and what they'd change. Avoid the sentence \"Why did you do it like this?\" It always sounds like criticism."],
      ["Work together from the first week", "Put it in the plan, or it won't happen.", [
        "Program together for a few hours each week",
        "Let them review your code, and review theirs if they want",
        "Take turns: from week three, they make the changes and you watch",
        "Decide the important things together, and write them down",
      ]],
      ["Use their rules", "Follow their style, their process and their tools, even if you prefer others. If you want to improve something, show it with a small example and let the team decide."],
      ["Technical disagreements", "Ask which risk they see. Often they know something about the system you don't. If you still disagree, compare both ways with a small test or let the person decide who has to maintain it."],
    ],
    [free.codeReview, free.architectureTalk, free.doraLoose],
    "Ask an engineer from another team to program with you for one hour on their system. Write down three things you'd never have found alone.",
  ),
  40: lesson(
    "You practise the whole phase with a real, unfamiliar system: an open-source project. You'll find your way, make a small useful change and explain it to people who have never met you. It's the everyday life of an FDE.",
    [
      ["Your task", "Take one or two evenings for each step.", [
        "Choose an active project you use or like",
        "Get it running and write down what was missing in the instructions",
        "Draw a map of the code on one page",
        "Find a small task: an unclear error message, a missing test, an open beginner issue",
        "Read the rules for contributors, make the change and open a pull request",
      ]],
      ["Write a good description", "The people who maintain the project have little time, just like your customers.", [], code("template", `Problem      What goes wrong, and how to see it
Change       What I did, in two or three sentences
Why this way And what I decided against
How to test  Exact steps
Risk         What could be affected`)],
      ["Accept the answer", "Perhaps they say no, ask for changes or don't answer for weeks. Stay friendly and learn from it. A rejected change that you explained well is still a full exercise."],
      ["Check what you know", "Answer without looking back.", [
        "Where do you look first in an unknown repository?",
        "What do you do while you wait for access?",
        "How do you change code without tests?",
        "Which steps come before a special solution?",
      ]],
    ],
    [free.firstContributions, free.openSource, free.goodFirstIssue],
    "Open the pull request. If you aren't ready for it yet, send the project an improvement of its setup instructions. It's one of the most useful gifts.",
  ),
};
