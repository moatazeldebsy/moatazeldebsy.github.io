import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase3Lessons: Record<number, QaLesson> = {
  21: lesson(
    "After discovery, you usually have ten possible projects. The first one has a special job: it must prove that working with you is worth it. Choose something valuable that you can finish.",
    [
      ["What a good first project looks like", "It doesn't have to be the biggest problem.", [
        "One team has the problem every week",
        "The result is visible within four to eight weeks",
        "The data exists, and you may use it",
        "A mistake is annoying but not dangerous",
        "Somebody with influence wants it",
      ]],
      ["Compare openly", "Rate the ideas together with the customer. Talk about every point where you disagree. The numbers are invented.", [], code("example", `                        Value   Effort   Data ready?   Risk     Sponsor
Delivery questions        5       2        yes           low      yes   <- first
Automatic planning        5       5        partly        high     yes
Driver scoring            2       3        yes           high     no
Monthly report            2       1        yes           low      no`)],
      ["Beware of the exciting project", "The one everybody talks about at conferences is often the hardest and has the weakest data. Put it on the list for later. After a success, you'll get more time, more access and more patience."],
      ["Check that a solution would be used", "Ask the daily users: \"If this worked tomorrow, what would you stop doing?\" If they don't know, you may solve a problem that only exists in presentations."],
    ],
    [free.fourRisks, free.govAlpha, free.fdeFirstRound],
    "List five problems in your own organisation and compare them in the table. Which one would you choose first, and which one would your boss choose?",
  ),
  22: lesson(
    "At the end of a pilot, everyone will ask if it worked. If you decide what success means only then, the answer depends on the mood in the room. Agree on it at the start, while everybody is still friendly.",
    [
      ["One main number", "Choose the number that shows if the problem got smaller. Add one or two that must not get worse, or you may solve one problem by creating another. The numbers are invented.", [], code("example", `Main number     Time to answer a delivery question
Today           3 hours 10 minutes (measured on 200 emails)
Target          under 30 minutes for half of the questions
Must not fall   Customer rating, today 4.1 of 5
Must not happen A customer sees the order of somebody else
Measured by     Report from the ticket system, every Friday
Decision        On 28 March, by the head of operations`)],
      ["Agree on what happens then", "\"If we reach the target, we roll it out to all teams in April. If we don't, we stop or change the plan.\" Without this sentence, a successful pilot can lead to nothing at all."],
      ["Be careful with the target", "Your own colleagues in sales may prefer a higher number, and the customer may too. Promise only what you can influence. If you have no experience with this kind of data, say that you'll suggest a target after the first two weeks."],
      ["Get it in writing", "A short email is enough: \"This is how I understood our agreement.\" Send it to everyone who will be in the room when the decision is made."],
    ],
    [free.govMeasure, free.okrs, free.fdeFirstRound],
    "Write the success criteria for a current project with the seven lines above. Send them to the person who will judge it, and ask if they agree.",
  ),
  23: lesson(
    "Most arguments in a project start with \"But I thought...\". A clear scope prevents them. The most useful part of it is the list of things you won't do.",
    [
      ["Say it in plain words", "Everybody at the table should understand it, including the people without a technical background.", [], code("example", `IN SCOPE
- Suggest an answer to delivery questions in English and German
- Dispatchers check and send every answer
- One location: Hamburg

OUT OF SCOPE
- Sending answers without a person
- Complaints and refunds
- Changes to the old order system

WE NEED FROM YOU
- Read access to the order database by 3 March (IT, Mr or Ms ____)
- 200 old emails with the answers by 5 March
- Two dispatchers, 3 hours a week each`)],
      ["Name what you need", "Your timeline depends on access, data and people's time. Write down each point with a name and a date, and say what happens if it comes later: \"Every week without access moves the end by one week.\""],
      ["Write down your assumptions", "\"We assume that order numbers are the same in both systems.\" If this turns out to be wrong, it's a new fact to talk about, and not your mistake."],
      ["Keep it short", "Nobody reads twenty pages. One page that both sides know by heart protects you better. Your company's contract may need more detail, so ask your legal or sales colleagues what must be in there."],
    ],
    [free.shapeUpBoundaries, free.problemStatements],
    "Write the three lists for your next project. Read the \"out of scope\" part to the customer or your boss first, and watch the reaction.",
  ),
  24: lesson(
    "\"How long will it take?\" comes before you have seen the code, the data or the access rules. You can't know the answer, but you can give a useful one.",
    [
      ["Give a range and the reason", "\"Three to six weeks. Three if the database has a normal interface, six if we need to work with file exports.\" Now the customer knows what the difference depends on and may help you to reduce it."],
      ["Reduce the biggest doubt first", "Offer a short, fixed time to find out: \"Give me three days with the data. After that, I can tell you much more.\" At the end, you deliver an answer and not a product. This is often called a spike."],
      ["Remember the invisible work", "The code is seldom the longest part.", [
        "Waiting for access, approvals and answers",
        "Cleaning data",
        "Security review and sign-in",
        "Holidays and the end of the quarter",
        "Training, corrections after the launch, handover",
      ]],
      ["Update it", "An estimate gets old. Every week, say if you are still inside the range. It's much easier to say \"It will be closer to six\" in week two than \"We're late\" in week six. The numbers are invented.", [], code("example", `Week   Range          Why it changed
1      3 to 6 weeks   Database access unclear
2      4 to 6 weeks   Access works, but dates are missing in 12% of orders
3      5 weeks        Rule for missing dates agreed with operations`)],
    ],
    [free.shapeUp, free.doraBatches],
    "Look at your last three estimates. What was missing in each of them? Write your personal list of invisible work and use it next time.",
  ),
  25: lesson(
    "A prototype isn't a small product. It's a question in the form of software. Before you build it, write the question down. If you can't, you are probably only having fun.",
    [
      ["Four kinds of doubt", "Start with the one that could kill the project.", [
        "Value: does anyone want this?",
        "Use: can people work with it?",
        "Technology: is it possible with this data?",
        "Business: may we do it, and does it pay off?",
      ]],
      ["Choose the cheapest test", "Often you need no code at all.", [], code("example", `Question                               Cheapest test
Would dispatchers use suggestions?     Write 20 by hand, show them for a day
Can we find the order for an email?    Script with 100 old emails, no screen
Is the answer clear to customers?      Show three versions to five customers
Will the security team agree?          One drawing and a 30-minute meeting`)],
      ["Say what it is", "A good-looking prototype is dangerous, because people think it's almost finished. Make it look rough, use the word test and explain what is only pretended. Otherwise you will have to run it for years."],
      ["Throw it away", "Decide at the start that the code will be deleted. Keep what you learned. If you want to use it in production after all, plan time for tests, security and error handling."],
    ],
    [free.fourRisks, free.govAlpha, free.shapeUp],
    "Write down the biggest doubt about your current project. Think of a test that takes less than one day and do it this week.",
  ),
  26: lesson(
    "People lean forward when they see their own data on the screen. A demo with invented examples shows that your product works. A demo with their data shows that it works for them.",
    [
      ["Prepare the data carefully", "Ask for permission first, and find out what you may show to whom. Remove personal data. Choose cases that everyone in the room knows, and include a difficult one, because somebody will ask for it anyway."],
      ["Tell the story of one person", "Don't walk through the menus. Show how the day of one user changes.", [], code("example", `1. The problem    "Yesterday, this customer waited three hours."    1 min
2. The new way    Show the same case, from start to end            4 min
3. The limits     "Here it gets it wrong, and this is what happens" 2 min
4. Questions      Let them suggest a case and try it                8 min
5. Decision       "Can we start with the Hamburg team on Monday?"   2 min`)],
      ["Expect that it breaks", "Have a recording or screenshots ready, and test everything in the real room with the real network. If something fails, say what happened in one sentence and go on. Nobody expects perfection, but people remember panic."],
      ["Listen to the questions", "\"Can it also do X?\" often means \"I'm afraid it can't replace what I do today.\" Ask what they need X for before you say yes. Write down every question. This is the best discovery material you will get."],
    ],
    [free.executives, free.fdeLatent],
    "Prepare a five-minute demo of something you built, using the story of one person. Show one limit on purpose. Watch when people lean forward.",
  ),
  27: lesson(
    "Some pilots never end. They are too good to stop and not good enough to buy. A pilot needs a start, an end, real users and a decision that somebody has promised to make.",
    [
      ["The plan on one page", "Four weeks are often enough to learn what you need.", [], code("example", `Week 0   Access, data, baseline measured, users chosen
Week 1   Two users, side by side with the old way. Talk every day
Week 2   Correct the three biggest problems
Week 3   Eight users, working alone. We only watch
Week 4   Measure, collect opinions, prepare the decision
28 March Decision: roll out, change or stop`)],
      ["Choose the right users", "Include one enthusiast, one sceptic and people with normal workloads. If you only invite the fans, the results will be beautiful and useless. Agree with their manager that they get time for it."],
      ["Stay close", "In the first days, sit next to the users or call them daily. Small problems, such as an extra click or a slow page, decide if people come back. Correct them quickly and tell people that you did."],
      ["Keep the promise at the end", "Prepare the decision meeting in week one. Present the numbers you agreed on, including the bad ones, and give a clear recommendation. If it's a stop, say what everyone learned from it."],
    ],
    [free.govBeta, free.fdeFirstRound, free.shapeUpStop],
    "Think of a pilot in your company that never ended. Write the email that would lead to a decision within two weeks: facts, options and your recommendation.",
  ),
  28: lesson(
    "New wishes will come, because people understand what they need when they see something real. That's a good sign. But if you say yes to everything, you'll finish nothing.",
    [
      ["Don't answer at once", "Thank the person, ask what the wish would solve and write it down where everyone can see it. \"Let me check what it means for our plan\" is a complete answer. A quick yes in the corridor becomes a promise by lunchtime."],
      ["Make the price visible", "Offer a choice and let the customer decide. The numbers are invented.", [], code("example", `"We can add French. It takes about a week. We have three options:
 1. We do it now, and the pilot ends a week later
 2. We do it now and leave out the weekly report
 3. We do it after the decision on 28 March
I'd recommend 3, because French is only 4% of the emails."`)],
      ["Know which wishes are different", "Some requests show that your plan is wrong. If users can't work without something, it isn't a new wish. You missed it. Say so openly and change the plan."],
      ["Look at the pattern", "If a new wish arrives every day, the goal probably isn't clear, or an important person was never asked. Go back to the problem statement with the group and don't fight over single points."],
    ],
    [free.shapeUpBoundaries, free.sayingNo],
    "Take the last extra wish you accepted. Write the answer with three options you could have given. Use this form for the next one.",
  ),
  29: lesson(
    "Not every project should be finished. Stopping early saves money and trust. It takes courage, because everybody has already put time and hope into it.",
    [
      ["Warning signs", "One is normal. Three at the same time are a message.", [
        "The sponsor cancels meetings",
        "The data still isn't there after several weeks",
        "Users go back to the old way when you leave",
        "The goal has changed twice",
        "You are the only one who still talks about it with energy",
      ]],
      ["Decide the limit beforehand", "Write down at the start when you would stop: \"If we can't match 70% of the emails with an order by the end of week two, the idea doesn't work with this data.\" Then it's a result, and nobody has failed."],
      ["Bring a recommendation", "Speak to your sponsor alone first, and never surprise them in a large meeting.", [], code("template", `What we wanted to find out
What we know now             With numbers
Why it won't reach the goal  Without blaming anyone
What we can still use        Data, contacts, findings
My recommendation            Stop / change to ____ / wait until ____`)],
      ["End it properly", "Delete data and access, hand over the notes, thank the users and tell them the reason. Customers remember how you behaved when it didn't work. Many of them call again because of that."],
    ],
    [free.shapeUpStop, free.fdeLatent],
    "Write a stop rule for a project that is running now. Share it with one colleague who may remind you of it.",
  ),
  30: lesson(
    "You now put the phase together in one plan for a four-week pilot. Use the process you studied on Day 20, or take the logistics company from Day 10.",
    [
      ["What to deliver", "Two pages at most.", [], code("template", `PILOT PLAN:                                   Four weeks from:

Problem           One sentence, with today's number
Success           Main number, target, what must not get worse
In / out          Three lines each
From you          Access, data, people, each with name and date
Biggest doubt     And how we test it in week 1
Weeks 1 to 4      What users see at the end of each week
Risks             Top three, with an early sign and a reaction
Stop rule         We stop if ______
Decision          Date, person, options`)],
      ["Let someone attack it", "Give the plan to a colleague and ask them to play the customer's IT manager, who has no time and has seen three failed projects. Answer their questions. Then ask: \"Imagine it has failed. What was the reason?\" This exercise is called a pre-mortem."],
      ["Check what you know", "Answer without looking back.", [
        "Why isn't the biggest problem always the best first project?",
        "What belongs in the list of things you need from the customer?",
        "Which question does your prototype answer?",
        "How do you answer a new wish during the pilot?",
      ]],
    ],
    [free.premortem, free.govAlpha, free.shapeUp],
    "Finish the plan and hold the pre-mortem. Change at least two things because of it, and write down what you would have missed.",
  ),
};
