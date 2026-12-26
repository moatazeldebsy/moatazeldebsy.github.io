import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase10Lessons: Record<number, QaLesson> = {
  91: lesson(
    "Many AI projects start with \"We need something with AI\". The better start is a problem that costs people time every week. If you can't name the people and the problem, wait.",
    [
      ["Where to look", "Watch for work with a lot of text and little fun.", [
        "People read long texts to find one small fact",
        "People write nearly the same text again and again",
        "People sort, tag or copy between two systems",
        "Questions wait for days because only one person knows the answer",
      ]],
      ["Compare your ideas", "Give each idea 1 to 5 points and talk about the differences in your answers. The discussion is worth more than the sum.", [], code("template", `Idea: ______________________________

How often does it happen?               1 rare        5 every day
How much time does it cost?             1 minutes     5 hours
How easily is a mistake noticed?        1 hardly      5 at once
How bad is a mistake?                   1 very        5 harmless
Do we have the data, and may we use it? 1 no          5 yes
Would people be happy to give it away?  1 no          5 yes`)],
      ["Say no in a friendly way", "Some ideas need a better form, a cleaner process or a simple rule. Say so. It saves everyone months, and people will trust your yes more."],
      ["The first one should succeed", "Choose a small problem with a real owner who wants it solved. One feature that people love opens more doors than a big programme with ten workshops."],
    ],
    [free.pair, free.appliedLlms, free.rulesOfMl],
    "Ask five people which task they would give away tomorrow. Rate the answers with the template and choose one. You can use it for the capstone on Day 98.",
  ),
  92: lesson(
    "Buying licences is the easy part. Whether coding assistants help depends on what happens afterwards: clear rules, time to learn and people who share what works.",
    [
      ["Start with volunteers", "Choose two or three teams that are curious and work on different things. Give them eight weeks, a contact person and a small set of questions to answer. Include some sceptics, because they notice what the fans don't see."],
      ["Rules on one page", "People need answers to a few questions before they can start.", [], code("template", `USING AI TOOLS IN OUR CODE

Allowed tools       ______
Never enter         Secrets, customer data, ______
You are responsible You must understand and be able to explain what you merge
Review              Same rules as for all other code
Tests               Come with the change
Not sure?           Ask ______ in the channel ______`)],
      ["Teach with real work", "A general training is soon forgotten. Work in pairs on a real ticket. Show how to give context, how to ask for a plan first and how to let the tool check itself with tests. Let people show what went wrong as well."],
      ["Give it time", "At first, many people get slower. Say that this is expected. After a few weeks, ask what helps, what annoys and which tasks people no longer want to do by hand."],
    ],
    [free.claudeCode, free.copilot, free.doraAi],
    "Write the one-page rules with your team in 30 minutes. Every open question gets a name and a date.",
  ),
  93: lesson(
    "AI tools can write code faster than people can read it. The review becomes the narrow point. If you don't change how you work, either quality or your reviewers will suffer.",
    [
      ["What is different", "The code often looks tidy, even when the idea behind it is wrong. Watch for these.", [
        "It solves a slightly different problem",
        "It handles cases that can never happen and misses one that can",
        "It copies a function that already exists",
        "Its tests only repeat what the code does",
        "It uses a function or package that doesn't exist",
      ]],
      ["Keep changes small", "This is the most effective rule. A tool that writes 2,000 lines in a minute is no reason to review 2,000 lines at once. Ask the author to split them, whoever or whatever wrote them."],
      ["The author stays responsible", "\"The AI did it\" isn't an answer. The person who opens the pull request has read it, tested it and can explain it. A good test: ask why it was done this way."],
      ["Let machines check first", "Types, tests, linters, security scans and an AI review can find a lot before a person looks. Then people have time for the important questions: is this the right solution, and will we still understand it in a year?"],
    ],
    [free.codeReview, free.doraBatches, free.ownQa],
    "Take your last three large pull requests and look for the points in the list. Agree with your team on a size at which a change has to be split.",
  ),
  94: lesson(
    "\"We are 40% faster with AI\" is easy to say and hard to prove. Measure honestly, and you will make better decisions than with any impressive number.",
    [
      ["What not to measure", "Lines of code, accepted suggestions and the number of prompts show activity. More code isn't a success. It's more to maintain."],
      ["What to look at", "Combine facts and opinions, and compare them with the time before.", [
        "Delivery: how long does a change take until users have it?",
        "Quality: how many changes cause problems?",
        "Reviews: how long do they wait, and how large are they?",
        "People: what do they say about focus, learning and fun?",
      ]],
      ["Ask a few good questions", "A short survey, repeated every few months, is surprisingly useful.", [], code("template", `Last week ...
1. Which task did AI help you with most?
2. Where did it cost you time?
3. How much do you trust the result?      1  2  3  4  5
4. Do you still understand our code well? 1  2  3  4  5
5. What should we change?`)],
      ["Be careful with causes", "During the same months, you also hired people, changed the process and finished a large project. Say \"Since then\" and not \"Because of\". Never use these numbers to judge single people, or you will get beautiful numbers and no truth."],
    ],
    [free.doraMetrics, free.doraAi, free.measuringOrg],
    "Collect your starting numbers now, before the next change. If AI tools are already in use, begin today and compare in three months.",
  ),
  95: lesson(
    "Every week, a new product promises to solve your problem. Some of these products will be gone in a year. A few clear questions help you to decide calmly between building, buying and waiting.",
    [
      ["A simple guide", "There are exceptions, but it's a good start.", [
        "Buy: the problem is the same in every company, such as meeting notes",
        "Build: it's part of what makes your product special, or needs your own data",
        "Wait: it's nice to have, and the big providers are likely to add it soon",
      ]],
      ["Test with your own cases", "Demos are made with friendly examples. Take your 20 cases from Phase 6 and run them during the trial. This takes half a day and answers more questions than ten sales calls."],
      ["Ask before you sign", "Get the answers in writing.", [], code("checklist", `[ ] What happens to our data, and where is it processed?
[ ] Which model is used, and are we told when it changes?
[ ] What does it cost with ten times more users?
[ ] Can we export our data, prompts and results?
[ ] How do sign-in, roles and logs work?
[ ] What happens if the company is sold or closed?`)],
      ["Keep the way out open", "You will change your mind, so keep the important things in your own hands: your data, your test cases and your prompts. With these, you can move. Prefer short contracts while the market is changing so fast."],
    ],
    [free.boring, free.finops, free.dpa],
    "Take one AI product you pay for or want to buy. Go through the checklist and write down how you would leave it within a month.",
  ),
  96: lesson(
    "A small group of AI experts can't build everything for everyone. Their best contribution is to make other teams able to do it. In the long run, AI is a skill for every team and not a department.",
    [
      ["A path that often works", "Move on when the need is there, and not because a plan says so.", [
        "One team tries it and learns",
        "A few experts help other teams, one after another",
        "A platform offers the common parts, and teams work alone",
      ]],
      ["Helping without taking over", "An expert joins a team for four to six weeks. They build together, and the team does more every week. At the end, the team can explain, test and change everything. If the expert is still needed after three months, something went wrong."],
      ["What people should be able to do", "Not everyone needs the same depth.", [], code("example", `Everyone      Use AI tools safely, recognise typical mistakes
Engineers     Prompts, structured output, evals, basic security
Product       Find use cases, define quality, explain limits
A few people  Search, agents, operations, model choice
Leaders       Decide on risk, budget and priorities`)],
      ["Make learning part of the job", "A free course on Friday evening isn't a strategy. Plan the time, let people work on real problems and ask them to show their results. A monthly hour with two short demos, including failures, costs almost nothing."],
    ],
    [free.anthropicCourses, free.hfAgents, free.doraLearning],
    "Mark in the table where your team is today. Choose one gap and plan the next step with a person, a real task and a date.",
  ),
  97: lesson(
    "Some people expect magic, and others expect a disaster. Your job is to explain what the system does, how often it is wrong and what happens then, in words everyone understands.",
    [
      ["Say it simply", "Avoid technical terms and big promises. The numbers are invented.", [], code("example", `INSTEAD OF
"Our RAG pipeline reaches 91% accuracy."

SAY
"It answers nine out of ten questions correctly. For the tenth, it
gives a wrong or incomplete answer. Each answer shows its source, so
people can check it. Contract questions still go to the legal team."`)],
      ["Talking to leaders", "Leaders need to make decisions. Give them the benefit, the cost, the biggest risk and your recommendation. Show a real mistake from the system yourself. It builds more trust than a perfect demo, and nobody is shocked later."],
      ["Talking to people who worry", "Many people fear for their jobs. Don't promise what you can't know. Say what is planned, what isn't decided and how they can influence it. Involve the people who do the work today, because they know best what must not go wrong."],
      ["Talking to users", "Tell them that they are talking to an AI, what it's good at and how to reach a person. Admit mistakes quickly. Trust is lost in one afternoon and takes months to return."],
    ],
    [free.pair, free.aiAct, free.executives],
    "Explain one AI feature in four sentences to someone outside IT: what it does, how often it's wrong, what happens then and who is responsible. Ask them to repeat it.",
  ),
  98: lesson(
    "The last three days belong to your own project. Choose a real problem, small enough to finish and useful enough that someone will miss it when it's gone. Today you design it, and you don't write code yet.",
    [
      ["Choose the problem", "Take an idea from Day 91 or one of these.", [
        "Answers about your team's documentation, with sources",
        "Sorting of incoming bug reports, with a suggested owner",
        "A draft of the release notes from merged changes",
        "An agent that finds outdated pages and suggests corrections",
      ]],
      ["Write one page", "Every line comes from a phase of this course. If a line stays empty, look at that phase again.", [], code("template", `CAPSTONE:

Problem       Who has it, how often, what does it cost today?
Result        What will be different?
Good enough   Main number, must never happen, speed, cost
Design        One call, chain, search or agent? Why not simpler?
Data          What do we send, and are we allowed to?
Tools         Read or write, and what needs approval?
Worst case    What is the worst that can happen, and what limits it?
First users   Three names
Not included  What I will not build`)],
      ["Collect the cases first", "Write at least 20 test cases before the first line of code. They show you if you have really understood the problem. Let one of your first users check them."],
      ["Make it smaller", "Now cut the plan in half. What is the smallest version that would help one of your three users next week? Build that one."],
    ],
    [free.effectiveAgents, free.developTests, free.owaspThreat],
    "Fill in the page and show it to one of your first users. Ask: \"Would you use this next week? What is missing?\" Change the plan before you start.",
  ),
  99: lesson(
    "Today you build. Work in small steps, and let the evals tell you what to do next. Don't start with the interesting part. Start with the shortest way from input to result.",
    [
      ["A good order", "After each step, you have something that runs.", [
        "One prompt, one model call, the result on the screen",
        "The eval runner with your 20 cases. Write down the first result",
        "The largest group of mistakes. Fix it and measure again",
        "Checks, error messages and limits",
        "Logging of version, time, cost and result",
        "Ten attacks from Phase 7, if it reads text from outside",
      ]],
      ["Write down what you tried", "A short log stops you from going in circles, and it's the best material for your presentation. The numbers are invented.", [], code("example", `Version  Change                          Passed   Cost     Decision
v1       First prompt                    11 / 20  0.4 ct   -
v2       Added definitions of the topics 15 / 20  0.4 ct   keep
v3       Larger model                    16 / 20  1.1 ct   go back, too little gain
v4       Three examples for hard cases   18 / 20  0.5 ct   keep`)],
      ["Know when to stop", "You set a goal on Day 98. When you reach it, stop improving and show it to people. If you are far away after several tries, look at the design: is it the right problem, is information missing, or should a person do this part?"],
      ["Clean up", "Remove what you don't need. Put the prompt in its own file, take secrets out of the code and write a README that a stranger can follow."],
    ],
    [free.cookbooks, free.evalsFaq, free.fieldGuide],
    "Reach your goal, or know exactly why you can't. Either way, you should have a table with at least three versions and their results.",
  ),
  100: lesson(
    "You have made it to Day 100. Today you give your project to real people, look at what happens and tell others what you learned. This last step is the one that most projects never reach.",
    [
      ["Release it to a few people", "Start with your three users. Tell them what it can do, what it can't and how to reach you. Watch one of them without helping. Look at the log at the end of the day."],
      ["Tell the story", "Write one page or give a ten-minute talk. Include the problems, because they are the part others learn from.", [], code("template", `WHAT I BUILT AND WHAT I LEARNED

The problem       Who had it, and what it cost
The solution      One picture, in plain words
The results       Before and after, with the number of cases
What went wrong   And what I changed because of it
What it costs     Per task and per month
What I'd do next  And what I would not do again`)],
      ["Look back", "Read your notes from Day 1. Then answer these questions for yourself.", [
        "Which of your early ideas would you no longer build?",
        "What do you check today that you didn't think of on Day 1?",
        "Which phase do you want to repeat with a second project?",
      ]],
      ["Keep going", "The models will change, and your habits will stay useful: understand the problem, give the right context, measure, limit the risk and watch what happens. Follow a few good sources instead of all the news, and build something small every month. Thank you for learning with me."],
    ],
    [free.appliedLlms, free.karpathy, free.ownFde, free.ownPlatform],
    "Publish your page or give your talk, and share it with someone who is on Day 1. Teaching is the best test of what you know.",
  ),
};
