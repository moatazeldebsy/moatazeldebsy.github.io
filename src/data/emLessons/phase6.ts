import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase6Lessons: Record<number, QaLesson> = {
  51: lesson(
    "If you tell a team that five things are equally important, you haven't given it five priorities. You've left the choice to whoever starts work first in the morning. Deciding the order is one of the few things only you can do.",
    [
      ["One order, no ties", "Write down everything the team is asked to do, in a single list. Number one gets help first when something goes wrong. If two things seem equally important, ask: \"If only one could be finished this month, which one would we choose?\""],
      ["Give the reason", "People can make good decisions without you when they know why something is first.", [], code("example", `THIS QUARTER

1. Payments keep running during the sale in November
   Why: a day without payments costs more than all our projects
2. New customers can sign up without help from support
   Why: it is the most common reason for a call
3. Replace the old reporting page
   Why: it's annoying, but nobody loses money because of it

NOT NOW: the new design, dark mode, moving to another queue`)],
      ["Say what isn't going to happen", "The \"not now\" list is the hardest and most useful part. Send it to the people whose wishes are on it, with a date when you'll look at it again. Silence makes them think that it's coming."],
      ["Protect the order", "Every new urgent request needs a place in the list. Ask the person who brings it: \"What should move down for this?\" If the order changes every week, find out who changes it and talk to them."],
    ],
    [free.sayingNo, free.okrs, free.shapeUp],
    "Ask three people in your team separately what the most important work is right now. If their answers differ, write the ordered list and discuss it this week.",
  ),
  52: lesson(
    "A team of six with fourteen open tasks looks busy. Everyone's working, and almost nothing gets finished. When you start less, you finish sooner, even though it feels wrong at first.",
    [
      ["The simple maths behind it", "Little's law connects three averages: time per task = open tasks divided by finished tasks per week. It works best when the flow is fairly steady. The numbers are invented.", [], code("example", `Finished per week      3
Open at the same time  12     ->  a task takes about 4 weeks
Open at the same time   6     ->  a task takes about 2 weeks

Same people, same speed. The tasks only stop waiting for each other.`)],
      ["Look at what is waiting", "Go through the board together and ask about each card: is somebody working on it today? Often half of them are waiting for a review, an answer or another team."],
      ["Agree on a limit", "Start a little below today's number and lower it slowly.", [
        "Reviews and blocked tasks come before new work",
        "When the limit is reached, help someone to finish",
        "Work that waits for others for a week goes back or gets escalated",
        "One reserved place for real emergencies",
      ]],
      ["Bear the discomfort", "Somebody will have nothing to do for an hour and feel guilty. That's fine. The goal is that work flows, and not that everyone's busy all the time. Say this aloud, and don't hand out a new task in that moment."],
    ],
    [free.doraWip, free.wip, free.doraVisual],
    "Count the open tasks of your team and divide them by the number finished last week. Compare the result with how long your last five tasks really took.",
  ),
  53: lesson(
    "\"When will it be done?\" is a fair question. Other people have to plan too. The mistake is to answer with a single date, as if you could see the future.",
    [
      ["Estimate and promise are different", "An estimate says what you believe today. A promise says what others may rely on. Tell people which of the two they're getting. Never turn a team's estimate into a promise without asking the team."],
      ["Let your own history speak", "This small program draws random weeks from your past, 10,000 times, and shows how often the work was done by when. You only need the number of tasks finished per week. The numbers are invented.", [], code("typescript", `const finishedPerWeek = [3, 5, 2, 4, 6, 1, 4, 3]; // your last eight weeks
const remaining = 30;

const weeks = Array.from({ length: 10_000 }, () => {
  let open = remaining;
  let week = 0;
  while (open > 0) {
    open -= finishedPerWeek[Math.floor(Math.random() * finishedPerWeek.length)];
    week++;
  }
  return week;
}).sort((a, b) => a - b);

const within = (share: number) => weeks[Math.floor(weeks.length * share)];
console.log(\`50%: \${within(0.5)} weeks, 85%: \${within(0.85)} weeks\`);`)],
      ["How to say it", "\"Half of the simulated cases are done in about nine weeks, and 85% in about ten. I'd plan with ten. It assumes that the list doesn't grow.\" The last sentence matters, because the list usually does grow."],
      ["Update it regularly", "Run it again every week or two. If the range moves, tell people right away and say why. An early change is information, and a late one is a surprise."],
    ],
    [free.doraWip, free.shapeUp, free.doraBatches],
    "Collect how many tasks your team finished in each of the last eight weeks and run the program. Compare the result with the date you've promised.",
  ),
  54: lesson(
    "A project that shows its first result after nine months has nine months to go in the wrong direction. Cut it so that somebody can use something every few weeks. Then you learn early, and you can also stop early.",
    [
      ["Milestones that people can use", "\"Database finished\" isn't a milestone for anyone outside the team. Ask for each one: who can do something afterwards that they couldn't do before? The numbers are invented.", [], code("example", `PROJECT: New invoices

By layers (risky)            By use (better)
Month 1-2  Data model        Week 3   One customer gets a simple invoice
Month 3-5  Services          Week 6   All customers in one country
Month 6-7  Screens           Week 10  Corrections and refunds
Month 8    Connect it all    Week 14  Other countries, old system read only
Month 9    First user        Week 17  Old system switched off`)],
      ["Take the uncertain part first", "What do you know least about? Another team's interface, old data, a new technology? Put it in the first slice. It's tempting to begin with the easy part, because it looks like fast progress."],
      ["Plan only the near future in detail", "The next slice should be clear, the one after it roughly, and the rest may be a headline. You'll change it anyway once people have used the first version."],
      ["Include switching off", "A replacement is finished when the old system is gone. Put this milestone in the plan at the start, with a date. Otherwise you'll look after two systems for years."],
    ],
    [free.doraBatches, free.shapeUp, free.migrations],
    "Take your largest project and find a version that helps real users in three weeks. If you can't, ask an engineer and a product manager to try together.",
  ),
  55: lesson(
    "Most projects aren't stopped by something nobody could have known. Somebody in the team did know and mentioned it in passing. A short weekly habit brings these sentences to the surface.",
    [
      ["Ask a good question", "\"Are there any risks?\" gets a shrug. Try: \"If we're late, what will have been the reason?\" You can begin a larger project with a pre-mortem: everyone imagines that it has failed and writes down why."],
      ["A list with an owner and a sign", "Five to seven entries are enough. If a risk has no owner and no next step, you're only worrying in writing. The limits are only examples, so agree on your own.", [], code("example", `Risk                   Early sign             Now                       Owner
Security team has no   No date by 1 March     Book the review today,      Sam
time for the review                           send documents early
Old data is worse      More than 5% errors    Load a sample this week     Noor
than we think          in the sample
Only Lee knows the     Lee is on holiday      Two sessions with Kim       Lee
billing code           in April               before April`)],
      ["Dependencies are people", "Talk to the other team before you put their work in your plan. Ask what they need, when they can do it and what could stop them. Then agree on a small check halfway, so that you don't find out on the last day."],
      ["Look for a way around", "The best dependency is the one you remove. Can you start with test data, use the existing interface, or do the change in their code yourself and have them review it?"],
    ],
    [free.premortem, free.doraLoose, free.teamPlays],
    "Hold a 30-minute pre-mortem for your current project. Take the two most likely reasons and do something about them within three days.",
  ),
  56: lesson(
    "Most status reports list what everybody was busy with. The readers want to know something else: is it going well, do I have to worry, and do you need anything from me?",
    [
      ["A format for one minute", "Same structure, same day, same place every week. The numbers are invented.", [], code("example", `NEW INVOICES, 14 March                              YELLOW (was green)

In short     First customers get invoices. The second country moves
             from 28 March to about 11 April.
Why          Tax rules for refunds were more complicated than expected.
What we do   We start without refunds. Support handles them by hand.
Done         12 customers live, no wrong invoice so far
Next         Corrections, test with 50 customers
I need       From Dana, by Wednesday: is "without refunds" acceptable?`)],
      ["Agree on what the colours mean", "Green: we'll reach the goal as planned. Yellow: it's at risk, and we have a plan. Red: we can't solve it without help or a decision. Make clear that nobody gets punished for yellow, or every project will stay green until it suddenly turns red."],
      ["Write for the reader", "An executive needs three lines, the neighbouring team needs dates, and your own team already knows. Put the most important thing first, so that people can stop reading at any point."],
      ["Don't let it become extra work", "If the team spends hours on reports, simplify them. Use what's already on the board, and replace a status meeting with the text. Ask from time to time who reads it. If nobody does, stop writing it."],
    ],
    [free.executives, free.techWriting, free.doraVisual],
    "Rewrite your last status report with this format. Ask a reader what they'd do differently after reading it.",
  ),
  57: lesson(
    "DORA metrics show how quickly and safely a team can bring changes to its users. They're good at starting a conversation about your system. They do harm as soon as someone uses them to rate people.",
    [
      ["What they measure", "The research groups them into speed and stability.", [
        "Change lead time: from the commit to production",
        "Deployment frequency: how often you release",
        "Failed deployment recovery time: how long until it works again",
        "Change fail rate: how many releases need immediate repair",
        "Deployment rework rate: how many releases are unplanned repairs",
      ]],
      ["Follow the trail behind the number", "The number tells you where to look and not what's wrong. The numbers are invented.", [], code("example", `Change lead time: 6 days. Where does the time go?

Writing code       1.0 day
Waiting for review 2.5 days    <- start here
Review             0.5 day
Tests              0.5 day
Waiting for a slot 1.5 days    <- and then here`)],
      ["How they get misused", "Each of these has already ruined good data.", [
        "A ranking of teams with completely different systems",
        "A target such as \"ten releases a day\", linked to a bonus",
        "Numbers for single people",
        "A dashboard that nobody ever talks about",
      ]],
      ["Use them with the team", "Look at the trend every month and ask: what slowed us down, and what do we want to try? Add how the team feels about it. If the numbers rise and people are exhausted, you haven't improved anything."],
    ],
    [free.doraMetrics, free.measuringOrg, free.doraResearch],
    "Take your last five changes and write down how long each step took. Choose the longest wait and agree on one experiment with the team.",
  ),
  58: lesson(
    "\"We need time for refactoring\" sounds to others like tidying up. \"Every change to the price page takes nine days, and five of them are because of this old code\" sounds like a business problem. It's the same thing.",
    [
      ["Translate it into consequences", "Speak about time, risk and money, with examples from the last months. The numbers are invented.", [], code("example", `For engineers   "The price module is a mess, we should rewrite it."

For everyone    "We changed prices 7 times this year. Each time took about
                 9 days, and twice customers saw a wrong price.
                 With 3 weeks of work, we expect 2 to 3 days per change.
                 The next 4 price changes are already planned."`)],
      ["Not all debt has to be paid", "Ugly code that nobody touches costs nothing. Look for places that are changed often and hurt every time. Ask the team: \"Which part of the code do you hope you won't have to touch?\""],
      ["Three ways to make room", "Use all of them.", [
        "Along the way: leave each place a little better than you found it",
        "Regularly: a fixed share of the time, which the team manages itself",
        "As a project: for big pieces, with a goal, an end and a measured result",
      ]],
      ["Prove that it was worth it", "Measure before and after, and tell people about it. If the price change really takes three days now, you'll get the next request approved more easily. If nothing got better, be honest and choose better next time."],
    ],
    [free.debtQuadrant, free.strangler, free.legacy],
    "Ask the team for the three places that cost the most time. For one of them, count the hours of the last three months and write the case in five sentences.",
  ),
  59: lesson(
    "The project is late. Everyone suspects it, and no one says it. The usual reaction is to work more hours and add people. It rarely helps, because new people need explanations from exactly those who have the least time.",
    [
      ["First find out the truth", "Take one or two days. Ask everybody in the team: what's really finished, what's missing, what don't we know? Count only what works from start to end. \"90% finished\" often means that the difficult part is still to come."],
      ["Offer real options", "Usually you can change the scope, the date or the risk. The number of people helps only when a project is long enough and the work can be divided. The numbers are invented.", [], code("example", `We won't make 1 May with everything. Three options:

A  1 May, without refunds and exports. Support does 10 cases a day by hand
B  12 June, with everything
C  1 May for new customers, 12 June for existing ones

We recommend A. It helps 80% of customers, and we learn early.
We need a decision by Friday.`)],
      ["Move the date once", "Three delays of two weeks each destroy more trust than one of six weeks. Take a date you believe in, with room for surprises. Tell people yourself, before a rumour does."],
      ["Look after the team", "Clear the calendar, stop side projects and check the plan together for ten minutes each day. A few longer days at the end can be all right if people agree and get the time back. Months of it cost you people and quality. Afterwards, look at how you could have noticed it earlier."],
    ],
    [free.shapeUp, free.shapeUpBoundaries, free.deskMoves],
    "For a current project, write three options you'd offer if it were six weeks late today. Discuss the first one with your product partner before you need it.",
  ),
  60: lesson(
    "You plan the next three months on one page. A good plan shows what matters and why, and it survives contact with reality because it has room for surprises.",
    [
      ["Start with the real capacity", "Teams almost always plan with more time than they have. The numbers are invented.", [], code("example", `6 people x 12 weeks                       72 weeks
- holidays, illness, training              - 11
- on-call, support, small repairs          - 14
- meetings, interviews, helping others      - 9
- reserve for surprises                     - 8
= for planned work                          30 weeks

That's about 40%. Check it against your last quarter.`)],
      ["The page", "Write it with your product partner and the team.", [], code("template", `QUARTER:                       Team:

Goals (2 or 3)     What will be different, and how we'll measure it
Order              1. ____  2. ____  3. ____
First result       What users can do after four weeks
Technical work     What we improve, and why now
Risks              Top three, with owner and early sign
We need            From whom, what, by when
Not this quarter   ______
Looking at it      Every two weeks, 30 minutes`)],
      ["Test the plan", "Show it to the team and ask: \"How sure are you that we'll reach this, from 1 to 5?\" With an average below 3, cut something now. Then show it to the teams you depend on, before it's final."],
      ["Check what you know", "Answer without looking back.", [
        "Why does the \"not now\" list belong in the priorities?",
        "What happens to the waiting time if you halve the open work?",
        "What's the difference between an estimate and a promise?",
        "How do you explain technical debt to someone from finance?",
      ]],
    ],
    [free.okrs, free.shapeUp, free.emRoadmap],
    "Make the plan for the next quarter and compare it with what really happened in the last one. Correct your capacity before you show it to anyone.",
  ),
};
