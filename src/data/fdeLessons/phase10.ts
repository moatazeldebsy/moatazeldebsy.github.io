import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase10Lessons: Record<number, QaLesson> = {
  91: lesson(
    "Your work leads to contracts or prevents them. You don't have to become a salesperson. But if you understand how buying and selling works, you'll make better decisions and be surprised less often.",
    [
      ["How a large company buys", "It takes months, and many people are involved.", [
        "Somebody has a problem and looks around",
        "Comparison, demo, perhaps a pilot",
        "Security, data protection and legal review",
        "Purchasing negotiates",
        "Signature, introduction and, a year later, the renewal",
      ]],
      ["Words you should know", "Ask a colleague in sales to explain them with a real contract.", [], code("example", `Annual contract   What the customer pays per year
Renewal           Do they stay? Decided long before the date
Expansion         More users, more products
Churn             A customer leaves
Margin            What is left after the costs, including your working days
Statement of work What exactly we deliver for a fixed price`)],
      ["Think about your own days", "Your working time costs a lot of money. A customer who pays 20,000 a year and needs you for three months isn't good business, unless you're learning something that helps many others. Know in which case you are."],
      ["The renewal starts on the first day", "At the end of the year, one question counts: was it worth it? Your measured result from Day 76 is the best answer there is. Make sure that sales knows about it."],
    ],
    [free.fdeFirstRound, free.fdePragmatic],
    "Ask someone in sales to explain the last contract they won and the last one they lost. Which part did technology play in each?",
  ),
  92: lesson(
    "Sales wants the signature, and you want something that works in the end. You need each other. The relationship works if you're honest with each other before the customer is in the room.",
    [
      ["Prepare together", "Ten minutes before a meeting are enough.", [], code("checklist", `[ ] What does the customer want to decide today?
[ ] What has already been promised?
[ ] Which question are we afraid of, and who answers it?
[ ] What must we not say? (prices, roadmap, other customers)
[ ] Who leads, who listens and who writes?`)],
      ["When you're asked \"Can it do that?\"", "There are more answers than yes and no.", [
        "\"Yes, today. I'll show you.\"",
        "\"Yes, with a setting that takes about a day.\"",
        "\"Not today. This is how others solve it.\"",
        "\"I don't know. You'll have an answer tomorrow.\"",
      ]],
      ["Never correct a colleague in front of the customer", "If something was wrong, say: \"Let me add a detail to that.\" Speak openly afterwards. There's one exception: if it's about security, law or a promise that can't be kept, clear it up immediately and politely."],
      ["Say no early", "If the product doesn't fit, say so before the contract. A customer who was persuaded costs everyone more than they bring in. Good salespeople know this and will value your judgement."],
    ],
    [free.fdePragmatic, free.sayingNo, free.stakeholderInterviews],
    "Write honest answers to the five questions about your product that you least like to hear. Practise them aloud with a colleague.",
  ),
  93: lesson(
    "A leader has eleven minutes between two meetings and opens your message on the phone. If the first sentence doesn't say what it's about, the rest won't be read.",
    [
      ["Start with the end", "First the recommendation, then the reasons, then the details for those who want them. The numbers are invented.", [], code("example", `BEFORE
"Over the last few weeks, we've been analysing various aspects of the
order process together with the operations team..."

AFTER
"I recommend that we extend the pilot to all three locations in May.
- It cut the time to answer from 3 hours to 25 minutes.
- It costs 1,200 EUR a month. The team saves about 10 hours a day.
- Biggest risk: the old order system. IT needs 2 weeks for it.
I need your yes by Friday so that we can keep the date."`)],
      ["One picture, one message", "The title of a slide says the result: \"Answers are seven times faster\" and not \"Results\". If you need three minutes to explain a diagram, it's the wrong diagram."],
      ["Prepare for the questions", "They're often the same: What does it cost? What happens if we do nothing? What's the biggest risk? Who else is doing it? Who is responsible? Have a sentence ready for each."],
      ["Follow their lead", "If someone wants to talk about page 7, go to page 7. If they've already decided, stop presenting. Say at the end what was decided, who does what and by when, and send it on the same day."],
    ],
    [free.executives, free.techWriting],
    "Rewrite your last long email so that the first two sentences contain the recommendation and the decision. Send it to someone and ask what they remember an hour later.",
  ),
  94: lesson(
    "The project is late, a user is angry, or you have to say no to somebody important. These conversations are unpleasant for everybody. With preparation, they become shorter and better, and sometimes they even improve the relationship.",
    [
      ["Prepare four sentences", "If you're nervous, they carry you through the beginning.", [], code("example", `Fact        "We won't be ready on 1 May. It will be 20 May."
Reason      "We underestimated the data from the old system."
Effect      "For you, this means that the training has to move."
Way forward "I suggest that Hamburg starts on 6 May with the finished
             part. Does that help you, or is something else important?"`)],
      ["Let the anger out", "Don't explain anything while someone is angry. Listen, repeat what you understood and ask if that's right. Most people become calmer when they notice that somebody takes them seriously. Solutions come afterwards."],
      ["Apologise properly", "\"I'm sorry if you feel that way\" isn't an apology. \"We told you too late, and that was our mistake. From now on, you'll hear from me every Tuesday\" is one."],
      ["Protect yourself and others", "You don't have to accept insults. Say calmly: \"I'd like to solve this with you, but not in this tone. Shall we take a break of ten minutes?\" Tell your manager about it. They should support you, and they can only do it if they know."],
    ],
    [free.feedback, free.candor, free.deskMoves],
    "Write the four sentences for a conversation you're avoiding at the moment. Hold it this week.",
  ),
  95: lesson(
    "Two teams want something from you, you travel a lot, and there's always one more thing you could do for the customer. FDEs like to help, and that's why they burn out easily. Set your limits before you need them.",
    [
      ["The typical traps", "Which ones do you know?", [
        "You're available in the evening, because the customer is",
        "You belong to two teams and to none of them completely",
        "You do things yourself because it's faster than explaining them",
        "You carry the customer's problems home with you",
      ]],
      ["Agree on it openly", "Talk to your manager and the customer about it at the start of a project.", [], code("template", `Working hours          ______   Emergencies: ______ (what counts as one?)
On site                ___ days a month, planned ___ weeks ahead
After travel           One quiet day without meetings
Projects at once       No more than ___
Stand-in               ______ knows the customer and can take over
Back at the office     Regular day with my own team: ______`)],
      ["Never be the only one", "Every customer should know a second person. It protects your holidays and the project. Introduce the person in the first weeks and not when you're already ill."],
      ["Take signs seriously", "Bad sleep, cynicism, no energy for things you normally enjoy: these aren't weaknesses, they're warnings. Speak early to your manager, somebody you trust or a doctor. No project is worth your health."],
    ],
    [free.doraWellbeing, free.burnout, free.voltron],
    "Fill in the agreement for yourself and discuss it with your manager. Name your stand-in and introduce them to one customer this month.",
  ),
  96: lesson(
    "You don't get an FDE job with a list of technologies. You get it with stories that show how you understood a problem, built something and changed something for people. You've collected these stories during the last 95 days.",
    [
      ["Rewrite your experience", "Many engineers have done FDE work without calling it that. The numbers are invented, so only use your own real ones.", [], code("example", `BEFORE
"Developed REST interfaces with Node.js and PostgreSQL"

AFTER
"Worked with the warehouse team for two weeks, found out that delays
were reported only in the evening, and built a report button for the
drivers. Delays are now visible after 10 minutes instead of 6 hours."

Only use numbers and results that are true and that you can explain.`)],
      ["What they'll test", "The details differ from company to company. Prepare for these four.", [
        "Programming: usually practical, with an API or untidy data",
        "A case: \"A hospital wants to shorten waiting times. How do you begin?\"",
        "A presentation: explain something technical to a manager",
        "Your behaviour: a conflict, a failure, an unclear task",
      ]],
      ["In the case, ask first", "The biggest mistake is to draw a solution after two minutes. Ask who's affected, what it costs and what has been tried. Then choose one small first step, say how you'd measure it and name the risk."],
      ["Ask your own questions", "Take the list from Day 3 with you: how much is programming, who owns the system afterwards, which feature came from the field? You're also choosing them."],
    ],
    [free.behavioral, free.fdePragmatic, free.salary],
    "Write three stories with a situation, your decision and a result. Tell one of them aloud in two minutes, and have somebody ask follow-up questions.",
  ),
  97: lesson(
    "Perhaps you'll build an FDE team yourself one day. The most important question comes first: does your company need one? The team is expensive, and it only pays off for certain customers and at certain times.",
    [
      ["Good reasons to start", "At least two of these should be true.", [
        "The product is powerful but difficult to introduce",
        "Single customers bring enough revenue",
        "You need to learn from the field where the product should go",
        "Large customers fail because of integration or security",
      ]],
      ["Bad reasons", "\"The product isn't finished, so people have to make up for it\" or \"Everyone has FDEs now\". In the first case, repair the product. In the second one, wait."],
      ["Start small and with a goal", "Two or three experienced people, two or three customers. Decide in advance how you'll recognise after six months that it works. The numbers are invented.", [], code("example", `Purpose        Large customers go live in 8 weeks instead of 20
Reports to     Engineering, with a fixed meeting with product and sales
People         Strong engineers who like to talk to customers
Rule           Every project leaves something behind for the product
Measured by    Time to first use, FDE days per project, reuse, renewal
We stop if     After a year, each project still costs the same effort`)],
      ["Look after the people", "Give them a clear career path, contact with the product team and a limit on travel. If FDEs are treated as second-class engineers, the good ones leave first."],
    ],
    [free.fdeFirstRound, free.fdeLatent, free.ownEm],
    "Decide for your own company: would an FDE team make sense? Write half a page with your recommendation and the strongest argument against it.",
  ),
  98: lesson(
    "The last three days are a complete engagement, small but real. Look for an organisation with a real problem: a club, a school, a small company, a department next door. Ask for permission and agree on limits.",
    [
      ["Find your customer", "It should be somebody who has the problem every week and gives you two hours of their time. Avoid sensitive data. Say clearly that it's a learning project, what you offer and when it ends."],
      ["Discover", "You know how it's done from Phase 2: talk to two people, watch one of them, draw the process and measure the starting point."],
      ["Agree on one page", "Both sides should keep a copy.", [], code("template", `CAPSTONE WITH:                              From ______ to ______

Problem          One sentence, with today's number
Goal             Number, measured how, by when
I will do        ______
I won't do       ______
I need           People, access, time
Data             Which, where, deleted when
After the end    Who owns it? What if it breaks?
We stop if       ______`)],
      ["Keep it tiny", "Two or three weeks at most, next to your job. A form that saves someone two hours a week is a perfect project. If you're thinking about a platform, start again."],
    ],
    [free.govDiscovery, free.interviews, free.shapeUpBoundaries],
    "Write to three possible customers today: who you are, what you're learning and what you're offering. Take the first one who shows you a real problem.",
  ),
  99: lesson(
    "Now you build, and the customer sees something every few days. Resist the wish to surprise them with something finished. Show the ugly first version. It brings the best feedback.",
    [
      ["Your rhythm", "Adapt it to the time you have.", [], code("example", `Day 1-2    The thinnest slice with real data. Show it
Day 3-5    Correct what they noticed. One person uses it for a real task
Day 6-8    Errors, limits, a short guide. Everyone uses it
Day 9-10   Watch, measure, remove what nobody needs`)],
      ["Think of the rest", "Go through the phases once more, in small.", [
        "Simple technology that somebody else can look after",
        "Data checked at the entrance, and safe to run again",
        "Access and secrets handled cleanly",
        "If AI is included: 20 test cases and a person who checks",
        "A way back to the old process",
      ]],
      ["Keep a diary", "Five lines a day: what did I do, what surprised me, what did I decide, what did they say, what's next? On Day 100, it's worth gold, and nobody can reconstruct it from memory."],
      ["Talk if something goes wrong", "If you can't keep the date, say it today. If the idea doesn't work, use the stop rule. Even that is a complete capstone, if you explain well what you found out."],
    ],
    [free.doraBatches, free.twelveFactor, free.ownAi],
    "Show your customer the first slice within two days. Write down their first sentence word for word.",
  ),
  100: lesson(
    "Day 100. You measure what has changed, hand over your work and tell the story. After that, you can show in one conversation that you know this job, because you've done it.",
    [
      ["Hand over", "Your customer should be able to manage without you.", [
        "They can use it, change a setting and find help",
        "Access and data are cleaned up as agreed",
        "Both of you have looked at the numbers together",
        "They know what happens if it breaks one day",
      ]],
      ["Write the case study", "Ask for permission, and make it anonymous if they prefer.", [], code("template", `CASE STUDY:                                     1 to 2 pages

The situation     Who are they, and what did they struggle with?
What I found      What they asked for, and what the problem really was
What I built      One picture. And what I left out on purpose
The result        Before and after. What didn't get better
What went wrong   And how I dealt with it
What others can use  A template, a script, a lesson
In their words    One sentence from the customer, with permission`)],
      ["Look back", "Take the story you wrote on Day 1 and tell it again today. What do you see in it now that you didn't see then? Compare your self-assessment from Day 5 with today as well."],
      ["What comes next", "Technologies in this job change every few months. What stays is that you listen, understand the real problem, build something small that helps and leave it in good hands. Thank you for learning with me, and good luck with your first customer."],
    ],
    [free.fdePragmatic, free.fdeWrong, free.ownAi, free.ownEm],
    "Publish your case study or present it to colleagues. Then help someone who is on Day 1, and ask your customer in three months if they still use it.",
  ),
};
