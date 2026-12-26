import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase4Lessons: Record<number, QaLesson> = {
  31: lesson(
    "The team is overloaded, so you need more people. This sounds logical, but it's often wrong. A new person costs money for years, first makes everyone slower and doesn't solve an unclear priority.",
    [
      ["Look for the real problem first", "Go through these questions before you ask for a position.", [
        "What could we stop doing?",
        "How much time goes into waiting, meetings and repairs?",
        "Is somebody in the team ready for more responsibility?",
        "Could another team or a finished product take it over?",
        "Is it a permanent need or a peak?",
      ]],
      ["Calculate honestly", "From the idea to the first independent work, it often takes half a year. During the interviews and the first months, your team works on hiring and training, and not on the backlog. Whoever is drowning now won't be saved by a hire."],
      ["Write the case", "One page for the person who decides.", [], code("template", `What we can't do today      And what that costs
What we have tried          Stopped, simplified, moved
What the person will do     First year, three results
What happens without them   Which project falls away?
Costs                       Salary, equipment, time of the team
Alternatives                And why they're worse`)],
      ["Hire one after another", "Too many new people at the same time change a team completely. As a rule of thumb, the experienced ones should clearly be in the majority, or nobody can answer the questions any more."],
    ],
    [free.excellentTeams, free.teamSize, free.wip],
    "Imagine that you get no new position this year. What would you stop doing? Write down three things and check if you could stop one of them today.",
  ),
  32: lesson(
    "\"We're looking for a senior engineer with eight years of experience in...\" This describes a person's past. Better describe what they'll achieve with you. Then you'll recognise the right one, even if the CV looks different from what you expected.",
    [
      ["Start with the results", "Imagine it's a year from now, and you're very happy with your choice. What has this person done?", [], code("example", `After 1 month    Has made small changes in both services
After 3 months   Looks after the import of data and improves it
After 12 months  Errors at import have been halved. Two colleagues
                 can represent this person`)],
      ["Few must-haves", "Ask for each requirement: would I really reject somebody who's great at everything else and doesn't have this? If not, it isn't a must. Usually, three to five points are left. Anything that can be learned in three months doesn't belong on the list."],
      ["What is missing in the team?", "Don't look for a copy of your best person. If you have five fast builders, you may be missing somebody who asks questions, cleans up or explains well. Ask the team what they need."],
      ["Decide on the level and the salary first", "Agree with HR which level and which range are possible. It's unfair to discover after five interviews that your ideas are 20,000 apart."],
    ],
    [free.hiringFunnel, free.gitlabInterview, free.leadDev],
    "Take the last job description of your team and cross out everything that isn't a real must. Write the three results after 12 months above it.",
  ),
  33: lesson(
    "Many adverts read like a shopping list with 24 points and a table-football table at the end. Good people have a choice. Tell them honestly what they'd do, with whom, and what's difficult about it.",
    [
      ["A simple structure", "It fits on one screen.", [], code("template", `Title            One that people really search for
In one sentence  What this team does, and for whom
Your first year  Three results
What you bring   3 to 5 real must-haves
Good to know     What's difficult at the moment, how we work
What you get     Salary range, holidays, working hours, place, on-call
How it works     Number of interviews, content, how long it takes
Questions?       Name and email of a person`)],
      ["Name the salary", "It saves everyone time and is fairer to people who don't like to negotiate. In a growing number of countries, it's a legal duty to state it. Ask HR what applies to you."],
      ["Check your words", "Long lists of requirements, words such as \"rock star\" and \"fast-paced environment\" put people off who would fit very well. Write \"you\" and not \"the candidate\". Add that people should apply even if they don't fulfil every point, and mean it."],
      ["Honesty attracts the right people", "\"Our tests are slow, and you'll help to change that\" is more convincing than \"exciting challenges\". Some will be put off by it, and others will apply because of exactly this sentence."],
    ],
    [free.gitlabInterview, free.hiringFunnel, free.techWriting],
    "Show one of your adverts to someone outside your field and ask: \"What would I do there all day?\" Rewrite it until the answer is right.",
  ),
  34: lesson(
    "Every interview should answer a question that no other step answers. If you can't name this question, leave it out. Candidates often have a job and a family, and they're having the same conversations with five companies.",
    [
      ["From the job to the steps", "Take the must-haves from Day 32 and decide where you'll check each one.", [], code("example", `Step                 Length   Checks                          Who
Conversation         30 min   Expectations, salary, questions  Manager
Working together     75 min   Solves problems, explains        2 engineers
Design conversation  60 min   Weighs options, asks questions   Senior, one from
                                                               another team
Team and motivation  45 min   Feedback, conflicts, learning    Manager, product

Decision within 2 working days. In total: 3.5 hours, in under 3 weeks`)],
      ["Close to the real work", "The best test looks like a normal working day: a small piece of code to extend, an unclear requirement, a design to discuss. Riddles and theoretical questions mostly show who has practised riddles."],
      ["Homework is unfair if it's too long", "If you use it, then two hours at most, with clear expectations and a conversation about it afterwards. Offer an alternative. Not everyone has a free weekend."],
      ["Test the process", "Let a colleague go through it first. Is the task solvable in the time? Do two interviewers come to a similar assessment? And tell the candidates in advance what to expect. You want to see how they work, and not how they react to surprises."],
    ],
    [free.gitlabInterview, free.hiringFunnel, free.techWriting],
    "Draw your current process as a table with the column \"Checks\". Remove or combine a step that finds out nothing new.",
  ),
  35: lesson(
    "\"I had a good feeling\" often means \"This person is like me\". If each candidate gets different questions, you're comparing apples and pears. Structured interviews are less exciting and lead to better decisions.",
    [
      ["Same questions, same order", "For each must-have, prepare one or two questions, and describe beforehand what a strong and a weak answer sound like.", [], code("example", `Checks: deals well with feedback

Question    "Tell me about feedback that was hard for you. What did you do?"
Ask further "What exactly was said? What's different today?"

Weak    1   No example, or only the others were at fault
        2   Example, but nothing changed
        3   Example and a change that can be understood
Strong  4   Also: asks for feedback, helped others with it`)],
      ["Ask about real experience", "\"Tell me about a time when...\" is better than \"What would you do if...?\" Ask further until you know what this person did themselves. \"We\" is friendly, but you don't hire the whole team."],
      ["Write down facts", "Note what was said, and rate it only after the conversation, before you talk to others. \"Couldn't explain why the queue was necessary\" helps the group. \"Seemed insecure\" doesn't."],
      ["Know what you may not ask", "Pregnancy, family planning, religion, health, origin and age have no place in an interview, and in many countries, questions about them are illegal. This also applies to the small talk at the beginning."],
    ],
    [free.gitlabInterview, free.behavioral],
    "Write a question with four levels for one of your must-haves. Ask two colleagues to rate the same example answer, and talk about the difference.",
  ),
  36: lesson(
    "Candidates solve homework with AI, and some use it secretly during the call. You can fight it, or you can ask yourself: how do people work with you every day? Test this, and say openly what's allowed.",
    [
      ["Decide on the rules and write them down", "Without rules, honest people are at a disadvantage.", [], code("example", `In the invitation:

"Working together (75 min): You extend a small program. Please use the
tools you normally use, including AI assistants. We'd like to see how
you use them: what you ask, what you check and what you change.

Design conversation (60 min): Without AI. We're interested in your
own thoughts and how you talk about them."`)],
      ["Look at judgement, not typing", "With AI, almost everyone gets a result. The difference shows elsewhere.", [
        "Does the person understand the problem before they start?",
        "Do they notice the mistake in the suggested code?",
        "Can they explain why it's built this way?",
        "What do they test, and what do they leave out?",
      ]],
      ["Good tasks for this", "Give them code with a hidden mistake and ask for a review. Change a requirement halfway through. Ask: \"What would you check before this goes to production?\" You learn a lot from the conversation about it."],
      ["Be careful with AI on your side", "Software that evaluates applicants counts as high risk under the EU AI Act, and it can reinforce old prejudices. If your company uses something like this, ask HR and legal how it's checked and who decides in the end. It should be a person."],
    ],
    [free.aiAct, free.codeReview, free.doraAi],
    "Solve your own technical task with an AI assistant. What does it still tell you about a person? Change the part that has lost its value.",
  ),
  37: lesson(
    "The interviews are over, and five people are sitting in a room. If the most senior person speaks first, everyone else suddenly agrees. With a simple order, you get five opinions instead of one.",
    [
      ["Write first, then talk", "Everyone hands in their rating with reasons before the meeting. Only then can they read the others'. This way, you see where the opinions really differ."],
      ["Lead the conversation", "Thirty minutes are enough.", [], code("example", `1. Must-have by must-have, not person by person
2. Whoever saw something reports it: "What exactly did you hear?"
3. Where are the ratings far apart? Talk about these points
4. What don't we know? Is it important enough for another conversation?
5. The manager decides and explains it. It isn't a vote`)],
      ["Phrases that should make you suspicious", "Ask for the fact behind them.", [
        "\"Doesn't fit our culture\": what exactly wouldn't fit?",
        "\"I just have a feeling\": what triggered it?",
        "\"Reminds me of Kim\": in what way does that matter for this job?",
        "\"Overqualified\": have you asked why they want it?",
      ]],
      ["If in doubt?", "Many companies say no in this case, because a wrong hire is expensive. At least find out what the doubt consists of. If it can be learned and all must-haves are there, it's no reason for a no."],
      ["Say no quickly and kindly", "Within a few days, personally, and with a reason if your company allows it. Every candidate tells others how you treated them."],
    ],
    [free.gitlabInterview, free.hiringFunnel, free.daci],
    "Introduce written ratings before the conversation for your next decision. Compare: how often did somebody change their opinion, and because of what?",
  ),
  38: lesson(
    "You've found the right person. Now they decide about you, and they probably have other offers. It isn't the time for a sales show. Find out what matters to them, and answer honestly.",
    [
      ["Start in the first conversation", "Ask early: \"What would have to be true for you to change jobs?\" Write down the answer. At the end, you'll know what to talk about: the task, the team, the money, the home office, the next step in their career."],
      ["Be fast", "Days count. Clear up the salary, the level and the approval before the last interview. Call the person with the good news, before the letter arrives, and say what exactly convinced you."],
      ["Say what is difficult", "Whoever hears about the on-call duty or the coming reorganisation only after starting will leave again quickly. The numbers are invented.", [], code("example", `"Before you decide, three things that are difficult at the moment:
 - Every six weeks, you're on call for a week. On average, 1 or 2 calls
 - The old system will be with us for at least another year
 - Our area is getting a new head in the autumn
What questions do you have about this?"`)],
      ["Let them talk to the team", "Offer a conversation with someone who isn't allowed to report back to you. The candidate can ask everything there: \"What's your manager like when they're under stress?\" If you're afraid of this, you've found another subject."],
      ["Don't push", "Give them time to think, and agree on a date. If they say no, ask what made the difference, and stay in touch. Good people sometimes come back two years later."],
    ],
    [free.salary, free.hiringFunnel, free.gitlabInterview],
    "Ask the last person who joined your team: what made you say yes, and what almost stopped you? Use the answer in your next offer.",
  ),
  39: lesson(
    "Months of searching, and then on the first day there's no laptop, and nobody has time. People decide very early if they've made the right choice. A good start needs a plan and one person who feels responsible.",
    [
      ["Prepare before day one", "Accounts, devices, a place to sit, the first task, a lunch with the team. Write to the person a week before: when, where, who will meet them and what the first days look like."],
      ["A plan with goals", "Nobody has to deliver much at first. But small successes give security.", [], code("example", `Day 1        Arrive, meet the team, everything works. Nothing more
Week 1       First small change in production, together with the buddy
Week 2-4     Small tasks in different parts, talks with 6 people
Day 30       Conversation: what surprised you? What don't you understand?
Day 60       Leads a small project of their own
Day 90       Looks back with me: goals for the next 6 months`)],
      ["A buddy", "Choose somebody who likes to explain, and give them time for it. The buddy is there for the questions people don't like to ask their manager. Take some other work off them in the first weeks, or it won't happen."],
      ["Use the fresh eyes", "New people see what you no longer notice. Ask them to correct each gap in the documentation and to write down three things that seem strange. Say thank you and don't defend anything. After two months, this chance is gone."],
      ["Meet often", "Two short 1:1s a week during the first month. Say clearly how they're doing. New people often worry in silence for weeks, although everyone's happy with them."],
    ],
    [free.firstQuestions, free.doraDocs, free.gitlabRemote],
    "Ask the newest person in your team what was missing in their first two weeks. Change your plan while the memory is still fresh.",
  ),
  40: lesson(
    "You now put together everything for one real position: the role, the advert, the questions and the plan for the first weeks. If you aren't hiring at the moment, take the position you'd most like to fill.",
    [
      ["The kit", "It should be ready before the advert is published.", [], code("checklist", `[ ] Reason, alternatives, approval
[ ] Three results after 12 months
[ ] 3 to 5 must-haves, each assigned to one step
[ ] Advert with salary range and process
[ ] Questions with four levels each
[ ] Practical task, tested by a colleague, with AI rules
[ ] Interviewers chosen and trained, also from outside the team
[ ] Rules for the decision, date for the answer
[ ] Texts for yes, no and "a little more patience"
[ ] Plan for the first 90 days, buddy`)],
      ["Play it through", "Let a colleague be the candidate for an hour. Ask how it felt: were the questions clear, was there time for their own, would they want to work here?"],
      ["Learn from each round", "Look at the numbers after every position: where do people drop out, how long do they wait, who doesn't apply at all? After a year, compare the ratings from back then with reality. This is the most honest test of your process."],
      ["Check what you know", "Answer without looking back.", [
        "What do you try before you ask for a new position?",
        "How do you recognise a real must-have?",
        "Why does everybody write their rating before the discussion?",
        "What should a new person have achieved after a week?",
      ]],
    ],
    [free.gitlabInterview, free.hiringFunnel, free.emRoadmap],
    "Complete the kit for one position and have someone from another team check it. Ask in particular who might feel excluded by it.",
  ),
};
