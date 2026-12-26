import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase6Lessons: Record<number, QaLesson> = {
  51: lesson(
    "Customers often ask for AI because their boss asked them for AI. Your first job is to find out what kind of problem it is. Sometimes the best answer is a form with one field less.",
    [
      ["Four kinds of solution", "Use the simplest one that works.", [
        "A rule: \"If the amount is under 50 euros, approve it\"",
        "A search: the answer already exists somewhere",
        "A model: the input is messy language, and small mistakes are acceptable",
        "A person: it needs responsibility, sympathy or a difficult judgement",
      ]],
      ["Ask about the cost of a mistake", "A wrong tag on an email is annoying. A wrong dose of medicine is a disaster. Ask: \"What happens if this is wrong and nobody notices?\" The answer decides how much checking you need, and sometimes that AI is the wrong idea."],
      ["Mix the parts", "Most good solutions combine all four.", [], code("example", `Email arrives
  Rule     Automatic reply? Ignore it
  Model    What does the customer want? Which order number?
  Search   Find the order and the current status
  Model    Write a short answer with these facts
  Person   Checks and sends it. Complaints go directly to a person`)],
      ["Say it if you don't need AI", "\"You could solve this with a rule in two days\" may cost your company a sale. It also makes you the person they trust when it comes to the next, bigger question."],
    ],
    [free.pair, free.rulesOfMl, free.ownAi],
    "Take three AI ideas you have heard lately. Split each one into rule, search, model and person. How much AI is really left?",
  ),
  52: lesson(
    "A normal program does the same thing each time. AI is right most of the time. Customers need to understand this before they see their first mistake, or that mistake will feel like a broken promise.",
    [
      ["Turn percentages into cases", "\"95% correct\" sounds excellent. With 300 emails a day, it means 15 wrong suggestions daily. Say both numbers, and then talk about what happens with those 15."],
      ["Compare with people", "Ask how often things go wrong today. Usually nobody knows, and the honest answer is \"more often than we thought\". Check 100 old cases together. Now you have a fair comparison instead of the idea of perfection."],
      ["Show a mistake yourself", "In the first demo, show a case where it fails and what the user sees then. It takes the fear out of the subject, and nobody will discover it as a scandal later. The numbers are invented.", [], code("example", `What it does well     Finds the order in 92 of 100 emails
Where it struggles    Several orders in one email, photos, handwriting
What happens then     It says "I'm not sure", a person takes over
What it never does    Send something without a click by a person
How we watch it       Weekly check of 50 answers, report on Mondays`)],
      ["Words to avoid", "\"The AI understands\", \"it learns by itself\", \"fully automatic\". They create pictures in people's heads that you can't fulfil. Say what goes in, what comes out and who checks it."],
    ],
    [free.pair, free.hallucinations, free.fdeLatent],
    "Write the five lines from the example for an AI tool you know. Show them to somebody without a technical background and ask what still worries them.",
  ),
  53: lesson(
    "Nobody at the customer can describe exactly what a good answer is. But the experts recognise one when they see it. Collect these judgements early, because they are the foundation of everything that follows.",
    [
      ["Two hours with an expert", "Bring 30 real cases. Let the expert solve them and speak aloud. Ask \"Why?\" often. The reasons are more valuable than the answers, because they become your rules."],
      ["Write down the reason", "A simple table is enough, and the customer can continue it without you.", [], code("example", `Case   Input                        Right result            Why
12     "Where is A-1042??"          Status with date        Normal case
13     "Still nothing here"         Ask for the number      Never guess the order
14     "Late again, I'll cancel"    To a person at once     Risk of losing the customer
15     "A-1042 and A-1050?"         Status of both          Often forgotten`)],
      ["Look for the difficult ones", "Ask directly: \"Which cases do new colleagues get wrong?\" and \"Which ones do you discuss among yourselves?\" Ten of these are worth more than a hundred simple ones."],
      ["Protect the people in the data", "Real cases contain names and private stories. Clarify what you may use, replace names and keep the cases in the customer's environment if that is required."],
    ],
    [free.evalsHamel, free.developTests, free.interviews],
    "Sit down with an expert for an hour and go through ten cases. Write down each \"it depends\". Behind it, there is a rule nobody has written down yet.",
  ),
  54: lesson(
    "You have a number that says 91%. The customer's manager asks: \"Is that good?\" An eval helps you only if it speaks the language of the business, and if the customer believes in it.",
    [
      ["Let the customer define quality", "Take the experts' reasons from yesterday and make three to five yes-or-no questions out of them. \"Is the date right?\", \"Would you send this without a change?\" The second question works especially well for drafts."],
      ["Report in three lines", "Nobody outside your team needs more in the first moment. The numbers are invented.", [], code("example", `RESULT, WEEK 3                                 100 real emails, checked by A. Kim

Could be sent without a change      71    (last week: 58)
Small correction needed             22
Wrong                                7    5 x several orders, 2 x wrong date
Dangerous (data of someone else)     0

Next step: recognise several orders in one email`)],
      ["Let them do the checking", "If the experts judge the answers themselves each week, they know the limits and trust the result. Thirty minutes for 30 answers is a fair request. They will also find problems that no automatic check would notice."],
      ["Agree when it's good enough", "Remember Day 22. \"If 70 of 100 can be sent without a change and none is dangerous, we start with the whole team.\" Now everyone looks at the same number and wants the same thing."],
    ],
    [free.evalsHamel, free.fieldGuide, free.judge],
    "Write the three-line report for a feature with 20 checked cases. Ask a manager which decision they would make based on it.",
  ),
  55: lesson(
    "The answers are in the customer's documents: 40,000 files, five systems, some of them wrong and some of them confidential. The search is a technical problem. Knowing what is right and who may see it is the real work.",
    [
      ["Start with one source", "Ask the users where they look first and which source they trust. Start with this one, even if it is small. A reliable answer from 200 good pages is better than a doubtful one from 40,000."],
      ["Take over the permissions", "If somebody may not open a document, they must not get an answer from it either. This has to happen in the search, for every question, with the rights of the person who asks. Test it with two accounts: one from the management and one from an intern."],
      ["Find out who takes care of the content", "Ask these questions for each source.", [], code("template", `Source ______________________   Owner ______________________

How many documents, in which formats and languages?
When was the last one changed? How do we notice changes?
Who may read what, and where is this stored?
Which documents contradict each other? Which one is right?
What must never be used? (drafts, personnel files, contracts)`)],
      ["Show the source", "Each answer should link to the document it came from. People can check it, and you'll quickly see which documents are outdated. For many customers, this list is a valuable result on its own."],
    ],
    [free.contextualRetrieval, free.citations, free.owaspLlm],
    "Choose a source of information in your company and answer the five questions. Then find two documents that contradict each other and ask the owner which one is right.",
  ),
  56: lesson(
    "A new AI tool in a new window is opened with interest for one week. Then it's forgotten. If the help appears where people already work, nobody has to remember it.",
    [
      ["Go where the work is", "Look at your process map. In which program is the person when they need help? Put the suggestion there: in the ticket, in the email program, in the chat. One click less is often more important than a slightly better answer."],
      ["Choose what starts it", "Each kind fits a different situation.", [
        "The person asks: for questions and unusual tasks",
        "An event: a new ticket arrives, and the draft is already waiting",
        "The clock: every morning a list of late deliveries",
      ]],
      ["Give the agent few, clear tools", "The more an agent can do, the harder it is to test and to protect. Start with reading and one harmless action. If the customer's systems already offer MCP servers, you may be able to use them. The limits are only examples, so agree on your own.", [], code("example", `Agent: delivery questions

May       Read orders, read tracking, save a draft in the ticket
May not   Send, change orders, see prices, open other customers
Starts    When a ticket gets the label "delivery"
Stops     After 10 steps or 60 seconds, then "Please check by hand"
Shows     Which order and which source it used`)],
      ["Prepare for a day without AI", "What do people do when the service is down? The old way must still work. If nobody remembers it after half a year, that is a risk you should talk about."],
    ],
    [free.effectiveAgents, free.mcpIntro, free.blueprints],
    "Watch someone use an AI tool and count the clicks and the changes of window. Sketch how the same help could appear in the place where they already are.",
  ),
  57: lesson(
    "\"A person checks everything\" sounds safe. After 200 correct suggestions, though, the person clicks without reading. If you want people to stay in control, you must design the check so that it's easy and makes sense.",
    [
      ["Let people check the important part", "Show the suggestion next to the facts it's based on. Highlight what could be wrong: the date, the amount, the name. If somebody has to open three systems to check it, they won't."],
      ["Different risks, different checks", "Agree on the levels with the people who are responsible. The limits are only examples, so agree on your own.", [], code("example", `Level     Example                         Check
Low       Set a label                     Random sample each week
Medium    Answer with delivery date       Person reads and sends
High      Refund over 100 EUR             Second person approves
Never     Close an account                Only people, without AI`)],
      ["Make saying no easy", "The button for \"wrong\" must be as big as the one for \"send\", with a quick way to give the reason. Never measure people only by how many suggestions they accept, or they'll accept everything."],
      ["Test the attention", "Put a wrong suggestion into the list from time to time, and tell people beforehand that you'll do this. If nobody notices it, the check doesn't work, and you should change the process and not blame the people."],
    ],
    [free.pair, free.trifecta, free.aiAct],
    "Look at a place where people approve something at your company. How long do they take for it? Would they notice a mistake in this time? Suggest one improvement.",
  ),
  58: lesson(
    "Ten users in the pilot, ten thousand after the rollout. The system reacts more slowly, the bill gets longer and at 9 o'clock on Monday morning, everything happens at once. Calculate this before the contract is signed.",
    [
      ["Do the calculation on one page", "Use the measured values from the pilot and not the ones from the brochure. The numbers are invented.", [], code("example", `                          Pilot      Rollout
Emails per day            40         3,000
Cost per email            0.02 EUR   0.02 EUR
Cost per month            16 EUR     1,200 EUR     (20 working days)
Busiest hour              10         600           Monday, 9 to 10
At the same time          1          about 3       600 per hour x 20 seconds
Provider limit reached?   no         check it!`)],
      ["Look at the extremes", "The average email costs two cents. The one with 80 pages attached costs two euros. Find the most expensive 1% in your data and set a limit, or take another way for it."],
      ["Save in the right place", "First remove what is unnecessary: repeated text, documents that don't help, a model call that a rule could replace. Work that can wait goes into the night. Only then try a smaller model, and use your cases to see if the quality is still good enough."],
      ["Say who pays", "Is the use included in the price, or does the customer pay per case? What happens if they use three times as much? This belongs in the contract and not in a surprised email in May."],
    ],
    [free.pricing, free.batch, free.rateLimits],
    "Fill in the table for a small tool you know, for a hundred times more users. Which line breaks first: cost, speed or limits?",
  ),
  59: lesson(
    "After the launch, the system will change even if you don't touch it: new products, new words, new documents, a new model version. Notice it before the customer calls you.",
    [
      ["Watch four things", "They fit on one small page.", [
        "Is it running? Errors, waiting time, cost per day",
        "Is it used? People per week, share of suggestions accepted",
        "Is it good? Weekly sample, corrected answers",
        "Is something new? Topics that go to \"other\", questions without an answer",
      ]],
      ["Corrections are a gift", "When someone changes a draft before they send it, they show you exactly what was wrong. Save both versions, if you may, and read the biggest differences every week. You don't have to ask for feedback any more."],
      ["Agree on who does what", "Write it down before you leave.", [], code("example", `Daily     Automatic alert for errors and cost     -> IT, Ms Nowak
Weekly    Check 30 answers, 30 minutes            -> Support, Mr Kim
Monthly   Look at the numbers, choose one change  -> both, with us
On change New product or price list               -> run the 60 test cases first`)],
      ["Have an off switch", "A person at the customer must be able to turn the feature off in one minute, without calling you. Show them how, and try it together."],
    ],
    [free.langfuse, free.monitoring, free.fieldGuide],
    "Write the plan with four lines for a feature that already runs. Find out who would notice today if the answers got worse.",
  ),
  60: lesson(
    "Now you build a small AI workflow for a realistic case, and you prove how good it is. Use the logistics company from Day 10, or better a real problem from someone you know.",
    [
      ["Your task", "The result doesn't need a nice screen. It needs evidence.", [
        "Collect 30 cases with the right result and the reason",
        "Split the task into rule, search, model and person",
        "Build the shortest version that works from start to end",
        "Measure, improve the largest group of mistakes, measure again",
        "Let an expert judge 20 answers: \"Would you send this?\"",
      ]],
      ["Write the report", "One page for someone who has to decide.", [], code("template", `AI PILOT:

Problem and today's number
What we built               One picture, without technical words
Result                      Before / after, number of cases, who checked
Where it fails              Three examples
What a person still does
Cost per case and per month with normal use
Risks, and what we did about them
Recommendation              Roll out / improve / stop, and why`)],
      ["Go deeper", "This phase was about the customer. If you want to learn the technical side step by step, with code, the AI Engineering track covers prompts, search, tools, agents, evals and security."],
      ["Check what you know", "Answer without looking back.", [
        "When is a rule better than a model?",
        "How do you explain 95% to a manager?",
        "Why does a check by people often fail, and what helps?",
        "Who watches the quality after you have left?",
      ]],
    ],
    [free.ownAi, free.evalsHamel, free.cookbooks],
    "Present the report to someone who could be the customer. Ask them for a decision, and for the sentence that convinced or worried them most.",
  ),
};
