import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase9Lessons: Record<number, QaLesson> = {
  81: lesson(
    "You sit with the customers and see things the product team never sees. When three very different companies struggle at the same point, it's no longer a special wish. It's a hint about where the product should go.",
    [
      ["Write it down in the same way each time", "You can only find patterns if your notes can be compared. A few fields are enough.", [], code("template", `Date, customer (or code name), industry, size
Situation     What was the person trying to do?
Obstacle      What stopped them?
Workaround    What do they do instead, and what does it cost?
Quote         One sentence in their own words
Tags          import, permissions, reporting, ...`)],
      ["Look for the same obstacle", "Customers describe the same problem in different words. One wants an Excel export, another one an API, a third one a weekly email. Behind all three may be: \"I have to report to my boss, and the numbers are locked in here.\""],
      ["Don't count only the loudest", "The largest customer asks for something every week. That's one customer, not a pattern. Note how many different companies have the problem, how often and how badly it hurts."],
      ["Take an hour each month", "Read all the notes with another FDE and group them. Choose the three strongest patterns. These are the ones you take to the product team."],
    ],
    [free.fdeWrong, free.doraFeedback, free.interviews],
    "Go through your last 20 requests from customers or colleagues and group them by obstacle and not by the solution they asked for. What is the biggest group?",
  ),
  82: lesson(
    "Requests come in all the time: by email, in the corridor, on a call at six in the evening. If each one ends with \"I'll pass it on\", you'll lose the trust of the customers. Every request deserves a clear answer, and that can also be a no.",
    [
      ["Five possible answers", "Choose one within a week and tell the person.", [
        "It already exists: show it, and improve the documentation",
        "It can be configured: do it, and write down how",
        "It belongs in the product: hand it over with evidence",
        "It's special to this customer: offer a clean way with a price and an owner",
        "We won't do it: say why, and suggest another way",
      ]],
      ["Ask before you sort", "Is it a real need, a symptom of something else, or a point someone uses in a negotiation? \"What happens if you don't get it?\" usually brings clarity."],
      ["Say no properly", "A clear no is kinder than a maybe that lasts a year.", [], code("example", `"Thank you for the idea. We won't build our own chart editor,
because good tools for that already exist and we would always be
worse. You can export the numbers to your reporting tool, and I'll
help you set it up on Thursday. If that doesn't solve it, let's
look at it again together."`)],
      ["Close the circle", "When something was built, tell everyone who asked for it. It takes five minutes, and people learn that it's worthwhile to talk to you."],
    ],
    [free.sayingNo, free.fdePosthog, free.fdeWrong],
    "Take ten open requests and give each of them one of the five answers. Send the answers this week, including the uncomfortable ones.",
  ),
  83: lesson(
    "\"Customer X needs a button for Y\" is a poor message for a product team. They can only say yes or no. If you describe the problem and its cost, they can find a solution that you didn't think of.",
    [
      ["Write a problem report", "One page, with evidence. The numbers are invented.", [], code("example", `PROBLEM: New locations need two days of manual work

Who           Operations managers, at 4 of our 9 customers
Situation     A new location opens, about once a month
Today         They type 60 to 200 users by hand
Cost          2 days, about 5% errors, launch delayed twice
Quote         "We open the store on Monday and the system on Wednesday."
Workaround    I wrote a script. Used 6 times, breaks with special names
Not sure      Do small customers have this too?
My idea       Import from a file. You probably know a better way`)],
      ["Bring the people together", "Even better than any report is a product manager who sits next to the user for an hour. Organise it. After that, you don't have to convince anyone any more."],
      ["Choose your topics", "If everything is urgent, nothing is. Bring at most three topics a month, in order, and explain the order. Accept that the product team also hears other voices."],
      ["Ask what became of it", "Agree on when you'll get an answer. If you never hear anything, you'll start building your own solutions in secret, and this is how the mess begins that nobody wants."],
    ],
    [free.fourRisks, free.problemStatements, free.doraFeedback],
    "Turn a feature request into a problem report. Give it to a product manager and ask which information they are missing for a decision.",
  ),
  84: lesson(
    "The product team thinks in years and for all customers. You think in weeks and for one. Both are necessary. It gets difficult when nobody has agreed how the two fit together.",
    [
      ["Agree on simple rules", "Write them on one page with the product team.", [], code("example", `What an FDE may decide alone     Settings, scripts at the customer, reports
What we decide together          New interfaces, changes to the core
What goes through the roadmap    New features for all customers

Regular meeting     Every two weeks, 45 minutes, three topics
Answer              Within ten working days: yes, no or later, with a reason
Urgent              Only if a contract or a launch is in danger
Code from the field Same review and tests as all other code`)],
      ["Swap places for a while", "Let engineers from the product team visit a customer for a week, and work in the product team yourself for a few weeks. At Palantir, a programme like this was used to turn product engineers into FDEs. You'll understand each other's decisions much better afterwards."],
      ["Never promise the roadmap", "\"It's coming in the summer\" becomes a contract in the customer's head. Say: \"The team knows about it and is examining it. I'll tell you on the 15th what the decision is.\""],
      ["Handle disagreement", "Sometimes the product team says no, and you're sure that they're wrong. Bring new evidence and not more volume. If it stays at no, explain it to the customer as a decision of your company, and don't say \"I was for it\"."],
    ],
    [free.productTeams, free.fdeLatent, free.shapeUp],
    "Write a first version of the page for your team. Talk about the line where you expect the biggest disagreement.",
  ),
  85: lesson(
    "Your script for one customer works well, and now three others want it. Copying it would be quick. Turning it into a real feature takes longer, and it's the reason why your job exists.",
    [
      ["What has to change", "Work for one customer contains many hidden assumptions.", [], code("checklist", `[ ] Names, addresses and rules of the first customer are settings now
[ ] It works with little data, much data and none
[ ] Errors are explained to the user and not only in the log
[ ] Permissions and languages are considered
[ ] There are tests, and somebody else has read the code
[ ] Documentation for users and for support
[ ] An owner in the product team
[ ] A plan for the first customer to move to the new version`)],
      ["Wait for the third case", "With one example, you guess what is general. With two, you see a difference. With three, you know what stays the same. If you build the general version too early, it's usually the wrong one."],
      ["Take only the core with you", "Look at what all three really use. Often it's a fifth of the script. Leave out the rest, even if it hurts, or keep it as an extension for the one customer."],
      ["Bring the first customer along", "Their version must end one day. Agree on a date, help with the move and show the advantage: from now on, they'll get updates without any work. If you skip this step, you'll maintain two versions."],
    ],
    [free.migrations, free.fdeLatent, free.toggles],
    "Take a script that is used by more than one team. Go through the list and estimate how many days are missing until it's a real feature.",
  ),
  86: lesson(
    "Your first project took ten weeks. The second one is similar, and it should take six. This only happens if you leave something behind that the next one can use, and it has to be easy to find.",
    [
      ["What is worth keeping", "Look for things you've done three times.", [
        "Templates: scope, pilot plan, security package, handover",
        "Connections to systems that many customers use",
        "Test data with typical problems",
        "Scripts that check an environment before the installation",
        "Example projects that run in 15 minutes",
      ]],
      ["Small parts instead of a big framework", "A framework that can do everything is finished after a year and fits nobody. Small parts that each solve one problem can be used at once. If one of them isn't good, only this one is replaced."],
      ["Take care of them", "Each part needs a few lines that describe it.", [], code("template", `Name                 ______
Solves               One sentence
Used at              Number of projects, last time
Works with           Versions, limits
Start in 5 minutes   Commands
Owner                Name
Known problems       ______`)],
      ["Watch the rights", "Does the code belong to you or to the customer? The contract decides it. Clarify this before you take something with you, and never take over data, names or trade secrets."],
    ],
    [free.backstageTemplates, free.platforms, free.fdePosthog],
    "Find the thing you've built most often in the last year. Make a template out of it in two hours and let a colleague try it.",
  ),
  87: lesson(
    "Every customer project answers questions that someone else has asked before. PostHog's field team writes that starting each one from scratch is one of the biggest mistakes of FDE teams. A playbook collects the answers, and it grows with every project.",
    [
      ["From a question to a playbook", "PostHog describes this as a ladder. Each step is worth more than the one before.", [
        "Question: a customer asks something",
        "Reference: the answer is written down for similar cases",
        "Lesson: \"Never do X before Y\"",
        "Playbook: the proven steps for this kind of task",
        "Skill: an AI agent can carry out parts of it",
      ]],
      ["What a page looks like", "Short, with the reasons and the traps.", [], code("template", `PLAYBOOK: Move data from an old system

When to use it      ______
You need            Access, contact, time
Steps               1. ____  2. ____  3. ____
Check               How do I know that it worked?
Traps               What went wrong before, and why
Used at             Project, date, what we changed afterwards`)],
      ["Make it a habit", "Reserve one hour at the end of every project: what was new, what would have helped us, what do we change in the playbook? If it isn't in the plan, it won't happen, because the next customer is already waiting."],
      ["Text files are enough", "A folder of simple text files under version control can be read by people and by AI tools. The structure is more important than the tool. Delete old pages, or nobody will believe the good ones."],
    ],
    [free.fdeWrong, free.diataxis, free.doraLearning],
    "Write a playbook page for a task you do several times a year. Use it the next time and improve it immediately afterwards.",
  ),
  88: lesson(
    "Everyone's busy, and the customers are happy. Is the team successful? Maybe. If every new project needs just as much work as the last one, you're growing only by hiring more people. You can measure this.",
    [
      ["Follow a few numbers over time", "Compare similar projects. The direction is more important than the exact value. The numbers are invented.", [], code("example", `Project      Weeks to first use   FDE days   Reused parts   Back to product
Alpha        10                   62         0              1 feature
Beta         8                    51         2              0
Gamma        6                    33         5              2 features
Delta        9                    58         1              0   <- ask why`)],
      ["Look for the reason", "Delta took longer again. Was it a new industry, a difficult environment or did nobody know about the existing parts? The conversation about it is more valuable than the number."],
      ["Other good signs", "Watch out for these as well.", [
        "Customers solve more things without you",
        "Special versions become fewer",
        "New colleagues are useful faster",
        "Support receives fewer questions about your projects",
      ]],
      ["Don't turn it into a race", "If people are paid for the number of reused parts, they'll reuse things that don't fit. Use the numbers to learn and to decide where the next improvement brings the most."],
    ],
    [free.fdeFirstRound, free.fdeLatent, free.measuringOrg],
    "Write the table for your last three projects from memory. Which part would have saved the most time if it had already existed?",
  ),
  89: lesson(
    "Sometimes the quickest way to help all customers is to change the core product yourself. The product team will be happy about it, as long as your code doesn't cause them more work than it saves.",
    [
      ["Talk first, then build", "A short text saves you from working for the bin. Discuss it with the person who looks after this part.", [], code("template", `DESIGN NOTE                                      1 page

Problem      With evidence from the field (how many customers?)
Proposal     What changes for users and for the code
Not planned  What I'm leaving out on purpose
Options      What else is possible, and why not
Risks        Speed, security, existing customers
After that   Who will maintain it?`)],
      ["Start small", "Repair an unclear error message, add a missing test, improve the documentation. This way you learn the rules of the team, and they get to know you. The larger change will then be read with goodwill."],
      ["The same standard for everyone", "\"It's urgent for the customer\" isn't a reason to skip tests or reviews. If something can't wait, solve it for the moment at the customer and bring the clean version calmly afterwards."],
      ["Stay available", "If your feature causes problems three weeks later, help to repair it. Nobody likes code from people who disappear. This reliability is what gets your next change accepted quickly."],
    ],
    [free.codeReview, free.adr, free.openSource],
    "Find a small obstacle in your product that your customers mention often. Write the design note and discuss it with the responsible person before you write any code.",
  ),
  90: lesson(
    "You take one request from one customer and turn it into a proposal that helps many. This is the step that separates forward deployed engineering from pure services.",
    [
      ["Your task", "Take a real request, or this one: \"We need a special export for our tax adviser.\"", [
        "Find the problem behind it with two or three questions",
        "Look for the same obstacle at other customers or users",
        "Estimate the cost of the workaround",
        "Think of three solutions, from a setting to a new feature",
        "Recommend one and name what speaks against it",
      ]],
      ["Write the proposal", "Two pages at most.", [], code("template", `PROPOSAL:

Problem          For whom, how often, what does it cost?
Evidence         Customers, numbers, quotes (with permission)
Options          A small    B medium    C large
Recommendation   And why not the others
First step       What we can test in one week, and with whom
Success          The number that should change
Costs            To build and to maintain
Against it       The best argument, honestly presented`)],
      ["Present it to someone who says no", "Ask a colleague to defend the roadmap: \"What should we leave out for it?\" If you have a good answer, your proposal is ready."],
      ["Check what you know", "Answer without looking back.", [
        "When does a request become a pattern?",
        "Which five answers are there to a request?",
        "Why do you wait for the third case?",
        "How can you tell if the team is growing or only getting busier?",
      ]],
    ],
    [free.fourRisks, free.shapeUp, free.fdeLatent],
    "Give your proposal to a real product manager. Ask for an honest assessment, and ask which sentence was the strongest.",
  ),
};
