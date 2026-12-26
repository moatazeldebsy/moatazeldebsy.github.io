import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase2Lessons: Record<number, QaLesson> = {
  11: lesson(
    "The first meeting decides how seriously the customer takes you. An hour of preparation shows respect for their time. It also stops you from asking things you could have read on their website.",
    [
      ["Learn how they earn money", "Before you look at any technology, answer three questions: who pays them, what for, and what makes a good year for them? Read their website, a recent annual report or news article, and two or three job adverts. Adverts often tell you which systems they use."],
      ["Know who will be there", "Ask your contact for names and roles. For every person, write down what they probably care about and one question only they can answer."],
      ["Prepare one page", "Bring it to the meeting and correct it there. A wrong guess is useful, because people love to correct it.", [], code("template", `FIRST MEETING:                          Date:

What they do, and how they earn money
What we think the problem is          (a guess, to be corrected)
Who is in the room, and their role
Five questions, most important first
What we already know from sales       Promises, dates, worries
What I want at the end                e.g. a visit to the team next week`)],
      ["Talk to your own colleagues", "Someone in sales or support has already spoken with this customer. Ask what was promised. You don't want to hear about it for the first time from the customer."],
    ],
    [free.govDiscovery, free.stakeholderInterviews, free.fdePosthog],
    "Choose a company you know little about and fill in the page in 45 minutes. Then ask someone who works in that industry what you got wrong.",
  ),
  12: lesson(
    "\"Would you use this?\" gets a friendly yes that means nothing. People are polite, and nobody can predict their own future. Ask about the past instead, because it has already happened.",
    [
      ["Ask for a real example", "The best opening is: \"Tell me about the last time that happened.\" You will hear about details, detours and feelings that no general question brings up.", [
        "Weak: \"Is reporting a problem for you?\"",
        "Better: \"How did you make last month's report?\"",
        "Weak: \"Would automatic alerts help?\"",
        "Better: \"When did you last find out too late? What happened then?\"",
      ]],
      ["Follow the trail", "The first answer is often the official one. Go one step further with short questions: \"And then?\", \"Why this way?\", \"Who else is involved?\", \"Can you show me?\""],
      ["Be quiet", "Leave a pause after the answer. Many people add the most important part after three seconds of silence. If you talk more than a quarter of the time, you are presenting and not listening."],
      ["Money and time show what matters", "Ask what they have already tried and what it cost them. If someone has never spent an hour on the problem, it may not be a real one, even if they agree that it's terrible."],
    ],
    [free.momTest, free.interviews, free.govInterviews],
    "Interview a colleague for 15 minutes about something that annoys them at work. Use only questions about the past. Afterwards, write down what you would never have guessed.",
  ),
  13: lesson(
    "People can't tell you everything they do, because they no longer notice it. The note on the monitor, the second spreadsheet, the call to a friend in accounting: you only see these when you are there.",
    [
      ["Ask to watch", "Explain that you want to understand the work and that you aren't judging anyone. Ask the person to work as usual and to think aloud. One or two hours are enough for a start. If you can't be there, watch over a shared screen."],
      ["Look for workarounds", "Each one is a hint about what the official system can't do.", [
        "Copying and pasting between two programs",
        "Private spreadsheets and paper notes",
        "Steps that are skipped, or done \"just to be safe\"",
        "People others go to because \"only Kim knows how\"",
      ]],
      ["Separate facts from ideas", "Write down what you see and what you think in two columns. Your ideas will change, and the facts will stay.", [], code("example", `SEEN                                      THOUGHT
9:10 opens order, copies number to Excel  Why? Is a report missing?
9:12 calls warehouse, waits 4 min         Is stock not visible online?
9:17 writes result on a yellow note       Ask what happens with the notes`)],
      ["Say thank you", "People took time for you while their work was waiting. Tell them what you learned, and come back later to show what became of it."],
    ],
    [free.contextual, free.govObservation],
    "Watch somebody do a routine task for 30 minutes and take notes in two columns. Count the workarounds. Ask about the strangest one at the end.",
  ),
  14: lesson(
    "Everyone knows their own part of the work. Almost nobody knows all of it. When you draw the whole process, the people involved are often as surprised as you are.",
    [
      ["Draw it together", "Take a wall or a whiteboard and invite one person from each step. Follow one real case from the start to the end. Ask at every point: who does it, with which tool, and what do they wait for? The numbers are invented.", [], code("example", `Customer     sends complaint by email
   | waits 1 day
Support      reads it, types it into the ticket system     5 min
   | waits 2 days for the warehouse
Warehouse    checks photos, answers by phone               10 min
   | waits 1 day
Finance      approves the refund in a third system         5 min

Work: 20 minutes      Waiting: 4 days`)],
      ["Look at the waiting", "In this example, making the work twice as fast saves ten minutes. Removing one handover saves two days. Most processes look like this, and most requests are about making the work faster."],
      ["Ask about the exceptions", "\"What happens if the photo is missing?\" Exceptions often take more time than the normal case. Ask how frequent they are, because a process map without exceptions shows a world that doesn't exist."],
      ["Check it", "Send the map to everyone who helped and ask for corrections. Compare it with data from the systems. What people believe about waiting times is often wrong."],
    ],
    [free.blueprints, free.journeyMaps],
    "Draw a process from your own company with at least three people or teams. Write the work time and the waiting time on every step, and find the longest wait.",
  ),
  15: lesson(
    "\"We need a dashboard\" isn't a problem. It's a solution somebody has already chosen. Maybe it's the right one. You only know when you understand what the dashboard is supposed to change.",
    [
      ["Walk back from the solution", "Ask gently, or it feels like an exam: \"If you had this dashboard tomorrow, what would you do differently?\" If the answer is \"I'd know earlier which deliveries are late\", you have found something better than a dashboard."],
      ["Ask why more than once", "This well-known method is called the five whys. You may need three or seven.", [], code("example", `We need a dashboard for late deliveries.
Why?  Customers complain, and we don't know about it.
Why?  The driver reports a delay only in the evening.
Why?  The app needs ten fields for each report.
Why?  It was made for accidents, not for delays.
->    A "15 minutes late" button may solve more than a dashboard.`)],
      ["Write a problem statement", "Keep the solution out of it. A good one names the people, the situation and the damage: \"Dispatchers learn about late deliveries hours after the driver does. So customers call first, about 40 times a day.\""],
      ["Check it with the customer", "Read the sentence aloud and ask: \"Is this the problem? What is missing?\" If two people from the same company disagree, solve this first. It is much cheaper now than after the pilot."],
    ],
    [free.problemStatements, free.momTest],
    "Take a feature request from your own work. Ask why until you reach a problem without a solution in it, and write it as one sentence with a number.",
  ),
  16: lesson(
    "The person who asked for you isn't always the person who decides, uses or blocks the result. Find out early who these people are. Many good projects fail because somebody was forgotten.",
    [
      ["Different people, different interests", "One person can have several of these roles.", [
        "Sponsor: wants the result and protects the project",
        "Budget owner: pays, and compares you with other plans",
        "Daily users: have to work with it",
        "IT and security: have to run it and answer for it",
        "Quiet opponents: lose something if you succeed",
      ]],
      ["Make a map", "Keep it private, factual and respectful. Write it as if the person could read it one day.", [], code("template", `Name / role      Wants                  Worries about        Influence   Next step
_____________    ____________________   __________________   high/low    __________`)],
      ["Take worries seriously", "Someone who has built the old system by hand for ten years won't enjoy your visit. Ask for their advice and mean it. They know why things are as they are, and they can become your strongest supporter or your biggest problem."],
      ["Don't depend on one person", "If your sponsor changes jobs, the project may end with them. Build a relationship with at least two people who want the result."],
    ],
    [free.stakeholders, free.stakeholderInterviews],
    "Make the map for a current project. Find one person with high influence you haven't spoken to yet, and ask them for 20 minutes.",
  ),
  17: lesson(
    "Today it's a hospital, and in three months it's a port. You will never know as much as the people who work there. You can still learn enough in two weeks to ask good questions and to avoid embarrassing mistakes.",
    [
      ["Start with the words", "Each industry has its own language. Keep a list from the first day, and ask when you don't know a word. Watch out for familiar words with another meaning: a \"case\" is something different for a lawyer, a doctor and a warehouse.", [], code("template", `Word     What it means here      Who told me    In which system
______   _____________________   ____________   ______________`)],
      ["Learn in this order", "Look for the shape first and the details later.", [
        "How does money move through this industry?",
        "What is the worst thing that can happen?",
        "Which rules and authorities matter, and what do they check?",
        "What does a normal day look like for the people you help?",
      ]],
      ["Find a teacher", "One patient expert is worth more than ten articles. Ask for half an hour a week and bring concrete questions. Repeat in your own words what you understood, and let them correct you."],
      ["Know your limits", "You are the expert for software. Don't pretend to know their field, and be especially careful with health, law, money and safety. Say \"I'd like to check this with you\" often."],
    ],
    [free.interviews, free.fdePosthog],
    "Choose an industry you don't know. Learn 15 of its words in one hour, explain how it earns money in three sentences and have an insider correct you.",
  ),
  18: lesson(
    "\"It saves a lot of time\" convinces nobody in the end. If you measure the situation before you change it, you can show the difference later. If you forget it, you can never go back and do it.",
    [
      ["Choose a number people already care about", "Look for one that exists in their reports or in their complaints.", [
        "Time: from the customer's question to the answer",
        "Amount: cases handled per day",
        "Mistakes: cases that have to be done again",
        "Money: penalties, overtime, lost orders",
      ]],
      ["Measure in a simple way", "Use system data where it exists. Otherwise, take a sample: 30 cases from last week, or a tally sheet for five days. A rough number that you can explain is better than an exact one nobody understands."],
      ["Do the calculation together", "Let the customer give you the numbers. Then it is their calculation, and they will defend it. The numbers are invented.", [], code("example", `Emails asking "Where is my delivery?"      300 per day
Time for each                              4 minutes
Total                                      20 hours per day
Share we could answer automatically        50% (to be tested!)
Possible saving                            10 hours per day`)],
      ["Be honest with it", "Saved minutes are not automatically saved money. Ten people who each win half an hour won't disappear from the payroll. Ask what they will do with the time. That answer is often the real benefit."],
    ],
    [free.govMeasure, free.fdeFirstRound],
    "Measure one repeated task in your team for three days with a simple tally. Calculate the hours per month and compare them with what people guessed before.",
  ),
  19: lesson(
    "After two weeks at a customer, you know things nobody else in your company knows. If they stay in your head, the next person has to ask all the same questions again. Good notes are a gift to the customer, your team and yourself.",
    [
      ["Write on the same day", "Half of what you heard will be gone tomorrow. Take 15 minutes after each conversation and write down facts, quotes, open questions and what surprised you."],
      ["The discovery report", "Two pages are enough. Write it so that the customer can read it too.", [], code("template", `DISCOVERY REPORT                         Status:

1. What we heard and saw       People we met, days on site
2. The problem                 One sentence, with a number
3. How it works today          Process map, systems, data
4. What we recommend           The first step, and why this one
5. What we don't know yet      Question, who can answer, by when
6. What we decided not to do   And the reason`)],
      ["Keep it easy to find", "Use one place for each customer, with the same structure every time. PostHog keeps the lessons of its field engineers in a shared folder of simple text files that both people and AI tools can read."],
      ["Protect confidential things", "Mark what is confidential, and keep customers strictly apart. Personal remarks about people don't belong in a report. When you use notes for other projects, take out everything that points to the customer."],
    ],
    [free.fdeWrong, free.techWriting, free.problemStatements],
    "Write a discovery report about a problem in your own team, two pages at most. Give it to someone who wasn't involved and ask what they would do next.",
  ),
  20: lesson(
    "You have learned to prepare, ask, watch, draw and measure. Now do it for real with a process you don't know. You don't need a customer for this. A sports club, a doctor's office or the finance team next door is perfect.",
    [
      ["Your task", "Plan about six hours over one week.", [
        "Prepare one page about the organisation",
        "Interview two people with different roles",
        "Watch one of them at work for an hour",
        "Draw the process with work time and waiting time",
        "Write the problem in one sentence with a number",
        "Finish the report and discuss it with both people",
      ]],
      ["Typical mistakes", "Everyone makes these at first. Read them again after your first interview.", [
        "You talk about your solution after ten minutes",
        "You accept the first explanation",
        "You speak only with the boss",
        "You draw the process as it should be, and not as it is",
      ]],
      ["Check what you know", "Answer without looking back.", [
        "Why is \"Would you use it?\" a bad question?",
        "What can you see by watching that nobody tells you?",
        "What is usually longer: work or waiting?",
        "Which people can stop a project?",
      ]],
      ["The best sign of success", "When you present your report, listen for this sentence: \"Yes, exactly, and there's something else.\" It means that people feel understood and trust you with more."],
    ],
    [free.govDiscovery, free.interviews, free.contextual],
    "Finish your report and ask both people what was new for them. If the answer is \"nothing\", go back and watch the process once more.",
  ),
};
