import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase10Lessons: Record<number, QaLesson> = {
  91: lesson(
    "With one team, you knew every project. With three teams, that's impossible, and if you try, you become the obstacle. You need fewer details and better signals.",
    [
      ["Decide what you look at", "Choose a few signs per team and look at them every week.", [], code("example", `               Goal on track?   Changes flow?     People OK?     Needs me?
Payments       yes              yes               one leaves     yes  <- my week
Search         at risk          waits for data    yes            a little
Platform       yes              yes               yes            no

Once a month, deep into ONE team: read code reviews, watch a planning,
talk to three people. Then the next one.`)],
      ["Give leadership to others", "Every team needs a person who leads it day by day, a manager or a tech lead with a clear mandate. If you do it yourself, no team gets your full attention. Say clearly what they may decide without you."],
      ["Distribute your attention unevenly", "The team in difficulties needs you more. But don't forget the ones where everything's going well. Good teams are easily neglected until somebody resigns."],
      ["Create connections", "Your new task lies between the teams: common goals, shared knowledge, moving work and people. Bring the leads together every week. If each problem between them goes through you, they'll never solve one on their own."],
    ],
    [free.measuringOrg, free.excellentTeams, free.leadDev],
    "Write down which meetings of your teams you attend. Leave a third of them for four weeks and watch what happens. What do you really miss?",
  ),
  92: lesson(
    "You now lead people who lead people. When one of their team members has a problem, you know what you'd do. Hold back. Your team is now the managers, and their job is to look after their teams.",
    [
      ["Coach the leadership", "Talk about people and situations in 1:1s, and not only about projects.", [], code("example", `"Who in your team are you worried about? What are you doing about it?"
"Which conversation are you putting off at the moment?"
"Who's ready for more, and what are you giving them?"
"What did you do yourself last week that somebody else could do?"
"How would your team describe you if I asked them?"`)],
      ["Skip-level conversations", "Talk to people two levels below you regularly, a few each month. Announce it openly, and explain why: you want to listen and not to check on their manager. If you hear something critical, protect the source and help the manager to notice it themselves. In serious cases, act at once."],
      ["Don't undermine them", "If someone from the team asks you for a decision, ask: \"What does your manager say about it?\" If you correct the manager in front of the team, it takes months to repair. Say it in private."],
      ["Make it consistent", "Two people with the same performance shouldn't be judged differently only because they have different managers. Compare ratings, promotions and expectations with the whole group. New managers need especially much support in the first year, because they've changed their profession."],
    ],
    [free.gitlabLeadership, free.leadershipStyles, free.emResources],
    "Plan three skip-level conversations. Tell the managers beforehand, and ask in each conversation: \"What should I know that nobody tells me?\"",
  ),
  93: lesson(
    "In 1968, Melvin Conway wrote that organisations design systems that copy their own communication structure. If four teams build a compiler, you get one in four parts. So whoever draws teams also draws software.",
    [
      ["Look at both together", "Put the picture of the teams next to the picture of the systems. Where do the lines cross? A service that three teams change belongs to nobody. A team that needs four others for each feature is cut in the wrong place."],
      ["Good borders", "Follow the business and not the technology. The numbers are invented.", [], code("example", `By technology (many handovers)    By topic (one team can deliver)
Frontend team                     Sign-up and accounts
Backend team                      Search and products
Database team                     Orders and payments
Test team                         Platform (supports all three)

New field on the order page:
4 teams, 3 handovers              1 team`)],
      ["Think about the load", "How much can a team really understand and look after? Ask them. If the answer is \"too much\", a platform can take over the common parts, or you simplify the systems. A smaller responsibility often makes a team faster than more people do."],
      ["Change the structure in small steps", "Move a border, watch for three months, move the next one. The software takes time to follow, and until then you'll have friction. Decide early who owns the parts in between, or nobody will."],
    ],
    [free.conway, free.topologies, free.doraLoose],
    "Draw your teams and systems on one page and connect them. Mark each system with no owner or with more than one, and clarify one of them this month.",
  ),
  94: lesson(
    "The company says: \"We want to grow in the south of Europe.\" Your teams ask: \"And what do we do on Monday?\" An area strategy is the bridge between these two sentences.",
    [
      ["Translate the goal", "Ask your leadership what the goal really means, and what's more important if two things contradict each other. Then look for what has to be true in your area. The numbers are invented.", [], code("example", `Company       20% of new customers from Spain and Italy by December
What's missing Local payment methods, tax rules, support in the language
Our area      Payment works in both countries by June
              A new country takes 4 weeks instead of 5 months
Teams         Payments: two methods by May
              Accounts: tax data by April
              Platform: settings per country, no copies of the code
Not this year The new loyalty programme, moving the app`)],
      ["Focus", "If each team pursues its own five goals, you have a list and no strategy. Choose two or three things that several teams work on together, and give them the best conditions."],
      ["Measure progress early", "\"20% by December\" only tells you in December if it worked. Find signs that you can see each month: how many test customers were able to pay, how long did the second country take?"],
      ["Tell it over and over again", "When you're tired of hearing it, most people have just understood it for the first time. Link every bigger decision to the strategy. Check with a test: can someone from each team say in two sentences how their work helps?"],
    ],
    [free.engStrategy, free.okrs, free.infrastructure],
    "Take the most important goal of your company and draw the line down to the current work of one team. Where does it break off?",
  ),
  95: lesson(
    "If you're ill for a month tomorrow, who leads the team? If you can't think of a name, it's a risk for the company and a trap for you. Those who can't be replaced can't move on either.",
    [
      ["Look for signs, not titles", "Good future leaders often aren't the loudest ones. Who do others ask for advice? Who sees problems beyond their own task? Who's happy about the success of others? Ask openly if the person is interested. Not everyone wants to lead people, and that's fine."],
      ["Practise in small portions", "Increase the responsibility step by step.", [], code("example", `Month 1-2   Leads a project, runs the retrospective
Month 3-4   Looks after a new colleague, conducts interviews
Month 5     Stands in for me for two weeks. I'm really away
Month 6     We talk: what was good, what was awful? Do you want this?
From 7      First 1:1s with two people, if both sides want it
            Coaching with me every week`)],
      ["Let them make mistakes", "If you check on everything during your holiday, it was only a show. Afterwards, talk about their decisions without repairing them. \"I'd have done it differently, but yours works\" is an important sentence."],
      ["Open the way back", "Charity Majors describes switching between engineering and management as a pendulum. Say clearly that a return to engineering isn't a step down. Then more people will dare to try it, and fewer will stay in a role that makes them unhappy."],
      ["Prepare several people", "One crown prince causes disappointment and dependence. Give chances to several people, and look carefully at whom you overlook."],
    ],
    [free.pendulum, free.notPromotion, free.sponsorship],
    "Choose a week in the next two months in which somebody stands in for you completely. Agree on what they may decide, and don't answer any messages that week.",
  ),
  96: lesson(
    "You help others to grow, and who helps you? As a manager, you get less honest feedback the higher you climb. People become more careful. You have to go and get it.",
    [
      ["Ask in a way that lets people answer", "\"Do you have any feedback for me?\" gets a \"No, all good\". Ask smaller questions.", [], code("example", `"What's one thing I should do more of, and one I should do less of?"
"When did I last make your work harder?"
"What would you tell a friend about me as a manager?"
"What did I not see last quarter?"

Then: say thank you. Don't explain. Change one thing.
Say later what you changed because of it.`)],
      ["Three sources", "None of them is enough alone.", [
        "Your team, regularly and once or twice a year anonymously",
        "Peers in the same role, who know the same problems",
        "Somebody who's been where you want to go: a mentor or a coach",
      ]],
      ["Keep a journal", "Ten minutes on Friday: what was difficult, what did I decide, what did I expect? After three months, read it again. You'll find patterns that you wouldn't see in everyday life. Predictions you wrote down are especially instructive, because you can't fool yourself later."],
      ["Learn with a goal", "Choose one topic per quarter, for example difficult conversations. Read one good book about it, talk to two people who are good at it and practise it on purpose. That gets you further than thirty articles about everything."],
    ],
    [free.voltron, free.feedback, free.emResources],
    "Ask three people the first question from the example this week. Look for what appears twice, and choose it as your topic for the next quarter.",
  ),
  97: lesson(
    "In interviews for leadership roles, everyone says that they value open communication. You stand out when you can tell what you really did on a difficult Tuesday. You need true stories, well told.",
    [
      ["Build a small collection", "Six to eight stories cover most questions.", [
        "Someone grew thanks to your support",
        "Someone delivered too little, and how it ended",
        "A conflict, in the team or with another area",
        "A project in difficulties",
        "A hard decision with incomplete information",
        "A mistake of your own, and what's different today",
      ]],
      ["A clear structure", "About two minutes each. Say \"I\" for what you did and \"we\" for what the team did.", [], code("template", `Situation    Where, how big was the team, what was at stake? 2 sentences
Task         What was my responsibility?
Decision     What options did I have, and why did I choose this one?
Action       What did I actually do and say?
Result       What changed? A number, if it's true
Learned      What would I do differently today?

Leave out names and confidential details of your employers.`)],
      ["Other parts you should practise", "Often there's a technical conversation about a system you know well, a case such as \"You take over a team that's late\", and questions about how you hire and prioritise. Ask questions first and think aloud. For the first 90 days, begin with listening and not with a plan."],
      ["Check them as well", "Ask your future manager: \"What happened to the last person in this role?\", \"What would you like to see after six months?\", \"What can I decide alone?\" Ask to speak with someone from the team. Unclear answers are answers too."],
    ],
    [free.behavioral, free.salary, free.gitlabInterview],
    "Write three of the stories and tell them to someone who asks unpleasant follow-up questions. Shorten each to two minutes.",
  ),
  98: lesson(
    "The last three days form one project with your real team. First, you look at it as if you were new and had taken it over today. If you don't lead a team, ask a manager you know if you can do it with them, or take a volunteer group.",
    [
      ["Collect from three sides", "Take a week or two for it.", [], code("checklist", `PEOPLE       [ ] A conversation with each person, 30 minutes, same questions
             [ ] Health check from Day 50
             [ ] Who's growing? Who could leave? What rests on one person?
DELIVERY     [ ] What was finished in the last 3 months, and for whom?
             [ ] Where does work wait the longest?
             [ ] Which promises were kept, and which weren't?
TECHNOLOGY   [ ] Incidents, night calls, most annoying alerts
             [ ] Which part of the system is everyone afraid of?
OUTSIDE      [ ] Three partners: what works, what doesn't?`)],
      ["Questions for the conversations", "\"What should stay as it is?\", \"What would you change first?\", \"What does nobody say aloud here?\" and \"What do you need from me?\" Tell everyone beforehand what you'll do with the answers, and keep single statements confidential."],
      ["Separate facts and explanations", "\"Changes wait for a review for three days on average\" is a fact. \"People are unmotivated\" is an explanation, and possibly a wrong one. Write down at least two possible explanations for every finding."],
      ["Look for connections", "Late projects, tired people and many incidents often have a common cause. Draw arrows between your findings. What most arrows start from is a good candidate for tomorrow."],
    ],
    [free.healthMonitor, free.firstQuestions, free.doraMetrics],
    "Tell your team about the plan and set up the conversations. Write your own guess about the biggest problem on a piece of paper and put it away until tomorrow's lesson.",
  ),
  99: lesson(
    "You've probably found twelve problems. If you tackle all of them, nothing will change in 90 days except your blood pressure. Choose one that makes others smaller too.",
    [
      ["Choose", "Compare the best three candidates with four questions: how much does it hurt, can we influence it, will we see something in 90 days, and does the team want it? Then get out yesterday's piece of paper. Were you right?"],
      ["Show the team what you've found", "Present the facts and ask: \"Do you recognise yourselves in this? What's missing?\" Only then talk about solutions. A plan that the team has helped to shape needs much less convincing later."],
      ["Plan 90 days", "One page, with room for corrections. The numbers are invented.", [], code("example", `PROBLEM     Changes wait 3 days for a review. Everyone starts new work
            in the meantime, and 14 things are open at once.
GOAL        In 90 days: first answer within 4 hours, at most 7 things open
ALSO WATCH  Number of failed releases, mood in the team

Days 1-30   Team agrees on rules. Reviews twice a day at fixed times.
            I cancel two meetings to make room
Days 31-60  Limit of 9, then 7. Look at large changes together
Days 61-90  What stays as a habit? What do we drop?

Owner       Kim for the rules, me for the free time and the partners
Check       Every second Thursday, 20 minutes
We stop if  Quality drops two checks in a row`)],
      ["Get support", "Discuss it with your manager and your product partner: what will you do less of during this time, and what do you need from them? Without this conversation, the first urgent request will end your plan in week two."],
    ],
    [free.excellentTeams, free.doraExperiments, free.wip],
    "Finish the page and have it checked by the team and your manager. Enter all check dates in the calendar today.",
  ),
  100: lesson(
    "Day 100. You start your plan and share the first results. The work itself doesn't end here, and it never does in this job. But you now have a way of looking, deciding and learning that you can use again and again.",
    [
      ["Start small and visibly", "Do something this week that everyone notices: cancel the meeting, change the rule, have the first conversation. Say again why you're doing it. After two weeks, show the first numbers, even if they're modest."],
      ["Write down what happens", "In 90 days, you'll need it for yourself and for others.", [], code("template", `CASE STUDY:                                        1 to 2 pages

The team           Size, task, situation (no names)
What I saw         Facts, and what I first thought
What we chose      And what we left alone on purpose
What we did        In three steps
What changed       Before and after. What got worse?
What I did wrong   And when I noticed it
What I'd advise    To someone in the same situation`)],
      ["Look back at yourself", "Take out your notes from the first days. Which of your beliefs about leadership have changed? Which conversation would you handle differently today? Then ask your team the question from Day 96 once more: more of what, less of what?"],
      ["What stays", "Good managers aren't people who always know the answer. They ask, listen, decide when it's necessary, admit mistakes and care about whether others can do good work. You'll have bad days with it. Be as patient with yourself as you are with your team. Thank you for learning with me."],
    ],
    [free.emRoadmap, free.voltron, free.ownPlatform, free.ownFde],
    "Take the first step of your plan today. Then help somebody who's just becoming a manager, and tell them about the conversation you're most proud of.",
  ),
};
