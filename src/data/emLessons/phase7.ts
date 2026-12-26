import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase7Lessons: Record<number, QaLesson> = {
  61: lesson(
    "As an engineer, you were proud of your good decisions. As a manager, you're responsible for good decisions being made, usually by others. If the team waits for you each time, you're the bottleneck.",
    [
      ["Clarify who decides", "Name one person for every larger decision. This person collects opinions, decides and explains the result. A group without an owner discusses until somebody gets tired."],
      ["How much care does it need?", "Ask how hard it would be to undo.", [
        "Easy to undo: decide today, try it and correct it",
        "Hard to undo: compare options, write it down and ask experts",
        "Affects other teams: invite them before the decision, not after it",
      ]],
      ["Write it down briefly", "An architecture decision record (ADR) saves you from having the same discussion again in a year.", [], code("template", `DECISION 14: Where we store events                    Date, decided by

Situation      What forces us to decide now?
Options        A, B and "do nothing", each with pros and cons
Decision       We choose B, because ______
Consequences   What gets easier, what gets harder
Look again     When ______ happens, or on ______`)],
      ["Your contribution", "Ask questions: \"What would have to be true for this to be wrong?\", \"Who has to look after it at night?\", \"What's the cheapest way to find out?\" Give your opinion last. If you have to stop something, say it clearly and explain it."],
    ],
    [free.adr, free.architectureTalk, free.daci],
    "List the last five technical decisions in your team. Who made them? Hand over the next one of this kind to somebody and agree when they'll inform you.",
  ),
  62: lesson(
    "A strong staff engineer or tech lead is your most important partner. Together, you see more than either of you alone. Without an agreement, though, you'll get in each other's way, and the team will ask whoever gives the nicer answer.",
    [
      ["Different kinds of staff engineers", "Will Larson describes four patterns. Ask which one the person sees themselves in, and which one your team needs.", [
        "Tech lead: guides the work of one team or a few teams",
        "Architect: is responsible for the direction of an important area",
        "Solver: goes deep into difficult problems, one after another",
        "Right hand: extends the reach of a leader",
      ]],
      ["Agree on who leads what", "An hour at the beginning prevents months of friction.", [], code("example", `                          Tech lead     Manager       Together
Technical direction       leads         asks
Quality, reviews          leads         supports
Order of the work                                     with product
Growth, feedback, salary  gives input   leads
Hiring                    checks tech   leads
Conflicts in the team     tells early   leads
Contact with other teams                              agree each time`)],
      ["Disagree in private, agree in public", "Meet every week without a fixed topic. Say there what worries you about each other's decisions. In front of the team, support what you've agreed on. If you change your mind, tell your partner first."],
      ["Look after them too", "Senior people often get little feedback, because everybody assumes that they don't need it. Ask what they're learning, who challenges them and which work they'd like to hand over."],
    ],
    [free.archetypes, free.staffGuides, free.staffPlus],
    "Fill in the table together with your tech lead, each of you alone at first. Talk about the lines where you've put different names.",
  ),
  63: lesson(
    "\"We want to be modern, scalable and reliable\" isn't a strategy. Nobody would want the opposite. A strategy names a real problem and makes a choice that hurts somewhere.",
    [
      ["Three parts", "This structure goes back to Richard Rumelt's book Good Strategy, Bad Strategy.", [], code("example", `DIAGNOSIS   What is really going on?
  "We run four ways to deploy. Each change to security has to be
   made four times, and last year two were forgotten."

DIRECTION   Which choice do we make?
  "One way for all services. New services start there. We don't build
   exceptions. Teams with special needs talk to us first."

ACTIONS     What do we do next?
  "Q1: move the three simplest services and measure the effort.
   Q2: the ten most important ones. Q4: switch off the first old way."`)],
      ["Collect before you write", "Larson's advice is to start from real design documents and decisions: look at what your teams have already decided several times, and describe the pattern. A good strategy often sounds boring, because it says clearly what most people already suspect."],
      ["Name what you give up", "\"We won't support new languages, even if one team would be faster with it.\" If nobody disagrees with a sentence, it probably doesn't decide anything."],
      ["Make it useful", "Test it with a real question from last month: would the text have helped to answer it? If not, make it more precise. Look at it every six months, and change it when the diagnosis no longer fits."],
    ],
    [free.engStrategy, free.boringStrategy, free.architectureTalk],
    "Write the diagnosis for one technical problem in three sentences, with facts. Show it to two engineers. Work on the direction only when they agree with the description.",
  ),
  64: lesson(
    "\"QA will find it\" is an expensive sentence. The later a mistake is found, the more people have already built on it. Quality comes from many small habits during the work, and testing at the end is only one of them.",
    [
      ["Move the questions forward", "Before anyone writes code, spend 15 minutes with product, engineering and testing.", [], code("checklist", `[ ] What does the user want to achieve? One example
[ ] What happens with empty, wrong and very large input?
[ ] What mustn't break under any circumstances?
[ ] How do we test it, and at which level?
[ ] How will we notice in production that it doesn't work?
[ ] How do we switch it off?`)],
      ["Agree on a test strategy", "Many fast tests for the logic, some for the connections between parts and a few for the most important user journeys. Clarify what each level is for. A thousand slow browser tests don't make anyone feel safer. They only teach people to press \"Repeat\"."],
      ["The role of quality specialists", "They're most valuable as coaches: they ask uncomfortable questions early, build tools, explore the product and show others how to test. If they're the only ones who test, the team learns to hand over responsibility."],
      ["What you can do", "Give it time in the plan. Don't praise a release that was quick and caused three nights of repairs. Look at the last ten bugs with the team and ask for each one: at what point could we have noticed this earlier?"],
    ],
    [free.testPyramid, free.doraTests, free.ownQa],
    "Sort your last ten bugs by where they could have been found first: in the conversation, in the review, by a test or only in production. Improve the largest group.",
  ),
  65: lesson(
    "A phone rings at 3 a.m., for the third time this week, because of an alert nobody can do anything about. People put up with this for a while. Then they look for another job. Healthy on-call is a sign of respect.",
    [
      ["Every alert has to earn its place", "Go through the alerts of the last month and ask three questions: did somebody have to act, was it urgent, and did the message help? If the answer is no, change it, let it wait until the morning or delete it."],
      ["Agree on fair rules", "Write them down with the team. The limits are only examples, so agree on your own.", [], code("example", `Rotation       One week each, at least 6 people, a second person as backup
Swapping       Always possible, no reasons needed
After a night  Whoever was called starts later or takes the morning off
Workload       Whoever is on call has no other project deadline
Compensation   Paid or time off, as agreed with HR
Learning       First shift together with an experienced person
Limit          More than 2 calls per shift: repairs come before features`)],
      ["Know the law", "In many countries, there are rules about rest periods, standby time and pay, and employee representatives may have a say. Clarify this with HR before you start or change a rotation."],
      ["Look at it every week", "Whoever hands over tells the next person in 15 minutes: what happened, what's still open, what annoyed me? The most annoying thing goes into the plan. If you as a manager know the number of night calls by heart, the team will notice."],
    ],
    [free.onCall, free.incrementOnCall, free.monitoring],
    "Count how often somebody was woken last month and how often it was necessary. Delete or repair the three most useless alerts this week.",
  ),
  66: lesson(
    "Something serious is down, and 20 people are in the call. Everyone's looking for the cause, and nobody's informing the customers. In this moment, your technical knowledge isn't what's missing. Order is.",
    [
      ["Three roles", "In small teams, one person can have two of them, but never all three.", [
        "Incident lead: keeps the overview, decides and distributes tasks. Doesn't repair anything",
        "Technical people: look for a way to get it working again",
        "Communication: informs customers, support and management",
      ]],
      ["Sentences for the incident lead", "Calm, short and with a name.", [], code("example", `"I'm leading this incident. Ana looks at the database, Ben at the
last release. Report back in ten minutes, even if you've found nothing."

"What's the fastest way to help users, even if we don't know the cause?"

"I've understood: we go back to yesterday's version. Any objections?
Then please do it now, Ben."

"Chris, please write to support. Next update at 15:30."

"We've been here for four hours. Dana takes over from Ana now."`)],
      ["Your place as a manager", "If somebody else is leading, ask how you can help, and then do exactly that: keep curious executives away, organise food, find an expert, arrange a handover. Don't ask \"How much longer?\" every five minutes."],
      ["The end counts too", "Say clearly that it's over, thank people and send those who are tired home. Fix a date for the review within a few days, while everyone still remembers it."],
    ],
    [free.incidentAtlassian, free.incidentPagerduty, free.incidents],
    "Play an invented incident for 45 minutes with your team and assign the three roles. Let someone lead who has never done it before.",
  ),
  67: lesson(
    "\"Human error\" is where many investigations stop. That's exactly where it gets interesting. Why was it so easy to make this mistake, and why did no one notice? People will only tell you if they don't have to be afraid.",
    [
      ["Assume good intentions", "Everyone did what seemed sensible with what they knew at the time. Ask \"What did you see at that moment?\" and not \"Why didn't you check?\" In hindsight, everything looks obvious."],
      ["A report that helps", "One or two pages, open to everyone in the company if possible.", [], code("template", `INCIDENT:                                  Date, duration, authors

What users noticed     Who, how many, what couldn't they do?
Timeline               Facts with times, no judgements
What contributed       Several causes, seldom only one
What went well         What limited the damage?
Where we were lucky    ______
What we change         2 to 4 actions, each with owner and date`)],
      ["Dig deeper", "\"Somebody deleted the wrong table\" leads to: why did this account have the right to do it, why do the test and production environments look the same, and why did the restore take three hours? Each question leads to a better action than \"Be more careful\"."],
      ["Do what you've decided", "Most reviews fail here. Put the actions on the normal board with the other work and check them every month. Two that get done are better than twelve that are forgotten. Thank the person who reported their own mistake, in front of others."],
    ],
    [free.blameless, free.postmortem, free.doraLearning],
    "Take the last three incident reports and check how many of the actions were really carried out. Finish or delete the open ones, and talk about why they were left.",
  ),
  68: lesson(
    "Once a year, there's a security test, then a list with 80 findings and three weeks of stress. After that, it's quiet again. Security becomes manageable when it's a normal part of the work, like tests.",
    [
      ["Give it an owner and time", "Someone in the team keeps an eye on it, passes on what they learn and has time for it. This is often called a security champion. The responsibility stays with everybody."],
      ["Habits that achieve a lot", "Begin with the ones you don't have yet.", [], code("checklist", `Every day      [ ] No secrets in code, checked automatically
               [ ] Reviews ask: who may do this? Which input do we trust?
Every week     [ ] Look at updates for dependencies, install small ones
Every month    [ ] Go through findings by risk, with a date for each
Every quarter  [ ] Remove access nobody needs any more
               [ ] Restore a backup as a test
New project    [ ] One hour: what could an attacker do here?`)],
      ["Sort by real risk", "A tool that reports 400 findings paralyses people. Ask: can somebody reach this from outside, is it being exploited, and what would be lost? Agree how quickly each level must be repaired, and accept the rest consciously and in writing."],
      ["Work with the security team", "Invite them when you're planning, not just before the release. Ask them for ready-made solutions, so that the safe way is also the easiest one. And make sure that people who report a mistake of their own are thanked for it."],
    ],
    [free.doraSecurity, free.owaspThreat, free.owaspSecrets],
    "Go through the checklist with your team and tick what really happens. Choose one missing habit and enter it in the calendar for the next three months.",
  ),
  69: lesson(
    "Some people in your team use AI for everything, others don't touch it, and a few use it secretly. As long as nobody talks about it, everyone makes their own rules. Your job is to create clarity and to look at the results without hype and without fear.",
    [
      ["Agree on rules", "Keep them short, and check them with security and legal first.", [], code("example", `HOW WE USE AI TOOLS                                 Version 2, March

Allowed       Approved tools: ______. Our own code, invented data
Not allowed   Customer data, secrets, private accounts for company code
Responsible   Whoever submits the code. "The AI wrote it" isn't a reason
Reviews       Same standard for everyone. Small changes, with tests
Say it        If large parts are generated and you're unsure about them
Learning      Every second Friday: 20 minutes, one good and one bad example`)],
      ["Look at the whole system", "When code is written faster, the work moves to the reviews, the tests and the releases. DORA's research describes AI as an amplifier: it strengthens what's already there, the good and the bad. Teams with small changes and good tests get more out of it."],
      ["Measure sensibly", "Lines of code and the number of accepted suggestions say little. Watch how long changes take, how many need to be repaired and what the team says about it. Compare over months, not days."],
      ["Protect learning", "Newcomers need tasks that they solve and explain themselves. Ask in reviews: \"Why does it work this way?\" Talk openly about worries too. If you don't know what will happen to certain roles, say so, and say what you'll do so that people can keep learning."],
    ],
    [free.doraAi, free.codeReview, free.ownAi],
    "Ask in the next team meeting: where does AI help you, where does it cost you time, and what are you unsure about? Write a first version of your rules from the answers.",
  ),
  70: lesson(
    "You write a technical strategy together with your senior engineers. It fits on one page. If it needs more, you probably haven't decided yet.",
    [
      ["The page", "Work on it in two or three sessions with a few days in between.", [], code("template", `TECHNICAL STRATEGY:                          For the next 12 months

What's going on       Facts and examples, not opinions
Why it matters now    For customers, cost, risk or speed
Our choice            Two or three rules that help with decisions
What we give up       ______
First steps           This quarter, with owners
How we'll notice      Numbers or signs, in 3 and in 12 months
Look again            Date, or when ______ happens`)],
      ["Test it on a sceptic", "Find someone who disagrees with you, and ask them to look for the weakest point. Write down their best argument in the text. If you can't answer it, you have more work to do."],
      ["Try it with real cases", "Take three open technical questions. Does the page lead to the same answer when two people use it independently? Then it's clear enough."],
      ["Check what you know", "Answer without looking back.", [
        "How do you decide how much care a decision needs?",
        "What do you agree on with your tech lead?",
        "Which three questions does every alert have to pass?",
        "Why is \"human error\" not a useful cause?",
      ]],
    ],
    [free.engStrategy, free.boringStrategy, free.staffGuides],
    "Finish the page, let the sceptic read it and present it to the team. Ask everyone what they'd do differently next week because of it.",
  ),
};
