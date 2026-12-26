import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase8Lessons: Record<number, QaLesson> = {
  71: lesson(
    "The pilot was a success, and now everyone wants it at once. But the pilot had you sitting next to it. Before 500 people depend on it, clarify what \"ready\" means and who decides.",
    [
      ["Agree on the list early", "Write it together with IT and the sponsor, some weeks before the date.", [], code("checklist", `Users        [ ] Tested by people who weren't in the pilot
             [ ] Help and a contact are visible in the tool
Technology   [ ] Runs with the expected number of users
             [ ] Backup restored once, really
             [ ] Alerts go to a person who knows what to do
Security     [ ] Review finished, open points accepted in writing
Business     [ ] Owner named, budget for operation clear
             [ ] The old way still works if necessary
Decision     [ ] Who says yes, and on which day?`)],
      ["Promise a service level you can keep", "Ask what the business really needs. \"24 hours a day\" costs far more than \"weekdays from 7 to 19\". Write down when it runs, how fast somebody reacts and what happens outside these hours."],
      ["Not everything has to be finished", "Divide the open points into three groups: must be done before, can follow within 30 days, not necessary. Without this division, either nothing starts or everything starts unfinished."],
      ["Test the bad day", "Turn off a server, let the token expire, load a broken file. Do it together with the people who will be on call later. An hour of practice shows more than any document."],
    ],
    [free.slo, free.govBeta, free.sreBook],
    "Write the list for something you want to launch soon. Mark the three points where you'd say yes today without having really checked.",
  ),
  72: lesson(
    "A good launch is boring. The exciting things happened before, in the preparation. On the day itself, everybody knows what to do, including when it goes wrong.",
    [
      ["Begin small", "One team, then one location, then everyone. Leave a few days between the steps. Avoid Fridays, the end of the month and the customer's busiest season."],
      ["Write the plan of the day", "Even for small launches, one page helps. The limits are only examples, so agree on your own.", [], code("example", `TUESDAY, 14 APRIL                                       Lead: Ms Nowak

07:30  Last check, backup                               IT
08:00  Switch on for Hamburg (12 people)                us
08:15  Three test cases by real users                   Mr Kim
08:30  Message to the team: "We're live"                Mr Kim
12:00  Look at numbers, short call                      all
16:00  Decision: continue tomorrow or go back           Ms Nowak

GO BACK IF  wrong customer data is visible, or more than 5% errors
HOW         Switch in the settings, 1 minute, tested on 10 April
CONTACT     Chat "assistant-launch", phone ______`)],
      ["Be there", "Sit with the users if you can. You'll hear the sentences nobody writes in a ticket: \"Where is it?\", \"Why is it so slow today?\" Correct small things immediately and write down the rest."],
      ["Tell people before, during and after", "Before: what changes, for whom and why. During: it's running, and here is help. After: what we heard and what we improved. Silence is filled with rumours."],
    ],
    [free.canary, free.toggles, free.incidentAtlassian],
    "Write the plan for your next release, even if it's small. Add the exact reason to go back and test the way back once.",
  ),
  73: lesson(
    "It's Thursday, 14:20, and nothing works at the customer. Everyone is looking at you. How you act in the next two hours will be remembered longer than the error.",
    [
      ["First help, then explain", "Get people working again as fast as you can: go back to the last version, switch the feature off or use the old way. You can look for the cause afterwards."],
      ["Divide the roles", "Even with two people: one repairs, the other one speaks. If the same person does both, both suffer."],
      ["Send updates at fixed times", "Also when there's nothing new. It's the silence that makes people nervous.", [], code("example", `14:35  We have a problem: since 14:10, answers are missing in the
       assistant. Please use the order system directly for now.
       We're looking for the cause. Next update at 15:00.

15:00  Cause found: a certificate has expired. We're replacing it.
       It will take about 30 minutes. Next update at 15:30.

15:25  It works again. No data was lost. Please tell us if you still
       see problems. You'll get a report with the cause by Monday.`)],
      ["Keep the promise of the report", "One page: what happened, what it meant for users, why, why nobody noticed earlier and what you're changing. Name your own share clearly. \"We forgot to monitor the date\" creates more trust than three paragraphs about unfortunate circumstances."],
    ],
    [free.incidentPagerduty, free.incidents, free.blameless],
    "Prepare your templates for the first message, the update and the end. Practise with a colleague: invent an error and send the first message within ten minutes.",
  ),
  74: lesson(
    "The software runs, the numbers are green, and after three weeks only four of twenty people are using it. That's not laziness. There's a reason for it, and you'll find it by asking and not by sending reminders.",
    [
      ["The most common reasons", "Behind \"I had no time\", there's usually one of these.", [
        "It's more work for me, and the benefit goes to somebody else",
        "I don't trust the result, so I check everything twice",
        "It's missing exactly the one case I need every day",
        "I'm afraid of making a mistake or of becoming unnecessary",
        "My manager doesn't use it and never asks about it",
      ]],
      ["Talk to those who stopped", "Look for people who tried it twice and never again. They know the obstacle exactly. Ask: \"What did you do instead the last time?\" and let them show you."],
      ["Make the first success easy", "People form their opinion in the first minutes. Give each person one task that surely works and helps them today. A complete tour of all functions can wait."],
      ["Take the fear seriously", "If people worry about their jobs, no training helps. Then their management must say honestly what is planned. You can't answer it, but you can make sure that the question reaches the right person."],
    ],
    [free.pair, free.govObservation, free.doraExperiments],
    "Think of a tool that was introduced at your company and is hardly used. Ask two people why, and assign their answers to the list.",
  ),
  75: lesson(
    "A two-hour presentation with 60 slides isn't training. People learn when they solve their own task and somebody helps them when they get stuck. Short, practical and at the right moment is better than complete.",
    [
      ["Teach the task", "Nobody wants to know what is behind the third menu. People want to know how to answer a complaint. Name each part after a task: \"Find a late delivery\", \"Correct a wrong suggestion\"."],
      ["A plan for 45 minutes", "With eight people at most, at their own workplace.", [], code("example", `05 min  Why we're doing this, told by a colleague and not by us
05 min  Show one real case from start to end
20 min  Everyone solves three cases of their own. We walk around
05 min  Show a mistake on purpose, and how to recognise it
05 min  Where do I get help? Try it once
05 min  "What will stop you from using it tomorrow?"`)],
      ["Find champions", "In each team, look for one person others like to ask. Show them more, listen to their criticism first and give them a direct line to you. After you leave, they'll be more important than any manual."],
      ["Help in the right place", "One page with five pictures next to the screen is used more often than a wiki. Even better is a short hint in the tool itself. And come back after two weeks for 20 minutes, because that's when the real questions appear."],
    ],
    [free.techWriting, free.diataxis],
    "Turn a training you know into the 45-minute plan. Leave out everything that doesn't help with one of three real tasks.",
  ),
  76: lesson(
    "You measured the starting point on Day 18 and agreed on the target on Day 22. Now you harvest. Show honestly what became better, what didn't and what you don't know.",
    [
      ["Compare fairly", "Use the same method, the same kind of cases and a similar period. December with December, and not December with July. If something else changed at the same time, write it down. The numbers are invented.", [], code("example", `                              Before        After 8 weeks   Target
Time to first answer          3 h 10 min    25 min          under 30 min   yes
Answered without a change     -             64%             50%            yes
Customer rating               4.1           4.2             not lower      yes
Complaints                    18 a week     17 a week       (hoped: fewer) no

Not certain: two new colleagues started in week 5.`)],
      ["Tell a story with it", "Numbers convince the head, and an example stays in the memory. \"On Mondays, Mr Kim used to stay until seven. Now he leaves at five.\" Ask the person first if you may tell it."],
      ["Say what didn't work", "The complaints haven't changed. Why? Maybe they are about broken parcels and not about late answers. An open point like this is the best start for the next conversation."],
      ["Look again later", "After three and six months, the picture is more honest, because the excitement is gone. Put the date in your calendar and arrange who will collect the numbers when you're no longer there."],
    ],
    [free.govMeasure, free.fdeFirstRound, free.doraFeedback],
    "Compare before and after for something you finished in the last six months. If the starting number is missing, estimate it openly and learn from it for next time.",
  ),
  77: lesson(
    "It's two in the morning, the system is down, and somebody who has never met you opens your documentation. Do they find what they need within a minute? Write for this person.",
    [
      ["Four kinds of text", "The Diátaxis model separates them, because people look for different things.", [
        "Tutorial: learn it for the first time",
        "How-to guide: solve a certain task",
        "Reference: look up a detail",
        "Explanation: understand why it's built this way",
      ]],
      ["The runbook is the most important one", "Commands that can be copied, what you should see and what to do if you don't.", [], code("runbook", `ORDERS ARE NOT UPDATED

How you notice    Alert "orders older than 2 hours"
What it means     Dispatchers see old data. Annoying, not dangerous

1. Did the import run?      Page "Jobs". Last run should be under 1 hour ago
2. File there?              Folder /in on the exchange server
     No file   -> call the shop team, 1234. Nothing else to do here
     File there -> step 3
3. Start again              Button "Repeat". It's safe to press it twice
4. Still red?               Call the on-call person: ______

Last tested: 2 April by Ms Nowak`)],
      ["Let someone else test it", "Give the text to a person who doesn't know the system, and watch without helping. Every question is a missing sentence."],
      ["Less, but correct", "Outdated documentation is worse than none, because people trust it. Keep it next to the code, give it an owner and a date, and delete what nobody needs."],
    ],
    [free.diataxis, free.writeTheDocs, free.doraDocs],
    "Write a runbook for the most frequent problem in your system. Let a colleague follow it word by word and correct it until they need no help.",
  ),
  78: lesson(
    "If the customer has to call you every week, you're not indispensable. You haven't finished. A good handover starts in the first weeks and ends on a day when nobody notices that you're gone.",
    [
      ["Hand over in four steps", "Each step takes one or two weeks.", [], code("example", `Week 1   We do it, they watch         Release, small error, question
Week 2   We do it together            They have the keyboard
Week 3   They do it, we watch         We only speak when asked
Week 4   They do it alone             We're available by phone`)],
      ["More than technology", "Many handovers forget half of it.", [
        "Knowledge: why is it built this way, and what did we try?",
        "Access: accounts, contracts, keys, licences, renewal dates",
        "Contacts: who helps with what, inside and outside",
        "Open points: known errors, risks, ideas",
        "Money: who pays for operation and changes?",
      ]],
      ["Practise the emergency", "Cause an error in the test system on purpose, and let the new team solve it alone. If it works, everybody has more confidence. If not, you've found the gap in time."],
      ["Say goodbye clearly", "Name a date. From then on, the new team is responsible, and you're only the second address. Write down how they reach your company, how fast somebody answers and what it costs. A handover without a date never ends."],
    ],
    [free.sreBook, free.diataxis, free.fdeFirstRound],
    "Imagine you win the lottery tomorrow and never come back. What would nobody know? Write down the three most important things today.",
  ),
  79: lesson(
    "The easiest new project comes from a customer who's happy with the last one. This doesn't need sales tricks. It needs a visible result, an honest interest in the next problem and good timing.",
    [
      ["Meet when it's quiet", "Suggest a short review every three months, not only when something is broken.", [], code("example", `REVIEW, 45 MINUTES
10  What was achieved? Numbers, one story
10  What annoys you? Everything that is still open
10  What's changing for you? Goals, people, plans
10  Where do we see something? One idea, with a reason
05  Who does what by when?`)],
      ["Listen for the next problem", "While you worked on site, you saw things: the monthly report that costs three people two days, or the list that's typed twice. Write them down during the project. Bring them up later as an observation: \"I noticed that... Is that still a problem?\""],
      ["Recommend what is right", "Sometimes the right advice is to change nothing, or to use another product. Give it anyway. The person will remember when a really big decision is due, and will ask you."],
      ["Ask for a reference", "The best moment is right after a visible success. Make it easy: \"May we write two sentences about it? I'll send you a draft.\" Always ask for permission before you use a name, a logo or a number."],
    ],
    [free.fdeFirstRound, free.fdePosthog],
    "Choose a finished project and write to the person: \"How is it going with ...?\" Ask one real question and don't sell anything.",
  ),
  80: lesson(
    "You plan how a customer's team takes over a system within four weeks. Choose a system you know well. You'll be surprised how much is only in your head.",
    [
      ["What to deliver", "One plan, one runbook and one practised emergency.", [], code("template", `HANDOVER PLAN:                                From ______ to ______

New owner            Name, deputy, time per week
They can do alone    [ ] release   [ ] go back   [ ] add a user
                     [ ] read the alerts   [ ] solve the top 3 problems
Documents            Overview, runbooks, decisions, contacts
Access and contracts Table with owner and renewal date
Weeks 1 to 4         Who does what (we / together / they / alone)
Practice             Date of the emergency exercise
Known problems       With our recommendation
After the end        Who helps, how fast, at what price
Finished when        ______ (something you can check)`)],
      ["Play it through", "Give a colleague the role of the new owner. They get only your documents and one task: \"Users say that the data is from yesterday.\" You may not speak. Write down where they get stuck."],
      ["Check what you know", "Answer without looking back.", [
        "Which questions decide if a launch may take place?",
        "What belongs in the first message about a problem?",
        "Why do people stop using something that works?",
        "What is usually forgotten in a handover?",
      ]],
    ],
    [free.diataxis, free.incidentAtlassian, free.govBeta],
    "Do the exercise with your colleague and correct the documents. Then hand over one real task completely, and don't take it back.",
  ),
};
