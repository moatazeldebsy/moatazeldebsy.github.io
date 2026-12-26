import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase8Lessons: Record<number, QaLesson> = {
  71: lesson(
    "Your manager sees about a tenth of what you do and has to decide about people, money and priorities on this basis. Managing up isn't flattery. You make sure that they have the right information in time.",
    [
      ["Find out how they work", "Ask directly: \"What are you measured by this year?\", \"What do you want to know at once, and what only once a week?\", \"Do you prefer to read or to talk?\" You save each other a lot of guessing."],
      ["No surprises", "Your manager should never hear bad news about your team from somebody else. Tell them early, even if you don't have a solution: \"I don't need anything yet. I want you to know about it.\""],
      ["Make clear requests", "Don't bring only the problem. Bring a suggestion, but leave room for a different answer. The numbers are invented.", [], code("example", `"We lose about a day a week to the old test system. (problem)
I see two ways: buy a service for 800 EUR a month, or spend three
weeks building our own. (options)
I'd buy it, because we need the three weeks for payments. (opinion)
Can you approve it by Thursday? (request)"`)],
      ["Say what you need for yourself", "Feedback, contacts, a decision, support in a conflict. Many managers assume that you're fine if you don't say anything. And if you disagree with a decision, say it once clearly and with reasons, then help to carry it out or explain where your limit is."],
    ],
    [free.managerPartner, free.executives, free.candor],
    "Ask your manager the three questions this week. Write down what they want to know at once, and what you'll stop reporting.",
  ),
  72: lesson(
    "Engineering and product argue about dates. Often, the real reason is that they never agreed on the problem. If both want the same thing for the customer, the conversation about the date becomes a joint calculation.",
    [
      ["Share the goal", "One goal for both of you, with the same number. If product is measured by new features and engineering by stability, the conflict is built in. Talk to your managers about it."],
      ["Involve each other early", "Take an engineer along to conversations with customers. Invite the product manager when you talk about technical debt. Surprises on either side cost more trust than bad news."],
      ["Agree on how you decide", "Write it down once, then you don't have to argue about it every time. The limits are only examples, so agree on your own.", [], code("example", `Product leads      Which problem, for whom, how do we notice success?
Engineering leads  How do we build it, how long, what's risky?
Together           Order, scope of the first version, when do we stop?

Every quarter      A fixed share for technical work, agreed in advance
Disagreement       First the two of us, 48 hours. Then together to our
                   managers, with both options on one page
Weekly             30 minutes, the two of us, without an agenda`)],
      ["Build trust in good times", "Explain why something takes a long time, without technical terms. Ask what pressure they're under. Defend your partner in front of the team when they aren't there. \"Product wants it like that again\" is easily said and poisons the cooperation for months."],
    ],
    [free.productTeams, free.fourRisks, free.shapeUpBoundaries],
    "Ask your product partner: \"What do we do that makes your work harder?\" Listen without explaining anything, and change one thing.",
  ),
  73: lesson(
    "Every yes to something new is a no to something you've already promised. If you don't say it, only the other person doesn't know. A good no is clear, has a reason and shows a way forward.",
    [
      ["First understand the wish", "\"What would you like to achieve with it, and by when?\" Sometimes a small part is enough, or someone else has already solved it. And sometimes the wish is really more important than your plan."],
      ["Three kinds of no", "Choose one consciously and say which one it is.", [], code("example", `Not now     "We can start in May. Until then, we're securing payments
             for the sale. Shall I put it on the list for May?"

Not all     "We can't build the whole report this month. A file with
             the numbers is possible by Friday. Would that help?"

Not at all  "We won't do this, because it isn't our area and we'd
             have to maintain it for years. The data team has a tool
             for it. I can introduce you."`)],
      ["Show the consequences", "\"We can do that. Then the sign-up moves by three weeks. Would you like to talk to Dana about it, or shall I?\" You aren't refusing. You're showing the price and leaving the decision with the right person."],
      ["Stay friendly and firm", "Don't apologise five times, and don't invent technical reasons. If someone asks for the third time, repeat your reason calmly. Protect your team from side requests: \"Please ask me, and not Kim directly.\" And keep an eye on how often you say no. If it's always no, people will stop asking and go around you."],
    ],
    [free.sayingNo, free.shapeUp, free.candor],
    "Look at your open promises and find one you can't keep. Write to the person today, with a reason and an offer.",
  ),
  74: lesson(
    "You need something from a team that doesn't report to you and has other goals. You can escalate, and sometimes you have to. But whoever only escalates will get exactly what was ordered, and never a favour.",
    [
      ["Start with their interests", "Ask before you request something: \"What's important for you this quarter?\" Then look for the overlap. \"This means fewer support requests for you\" works better than \"This is urgent for us\"."],
      ["Make it easy to help you", "The smaller the effort, the sooner you'll get a yes.", [], code("example", `Hard to help    "Can you improve your API?"

Easy to help    "We need the field 'country' in the answer of /orders.
                 I've prepared the change, 20 lines with tests.
                 Could someone look at it by Thursday? About 30 minutes.
                 In return, we'll take over the test that keeps failing."`)],
      ["Speak to people before the meeting", "If a decision needs five people, talk to each of them alone first. You'll hear objections that nobody mentions in a large group, and you can still change your proposal. In the meeting, there shouldn't be any surprises left."],
      ["Fill the account before you need it", "Help without being asked, thank people by name in front of their manager, and keep your promises. Influence comes from being reliable over a long time. It can't be ordered for Tuesday."],
    ],
    [free.stakeholders, free.daci, free.doraCulture],
    "Think of a request that has been stuck with another team for weeks. Ask them what they're working towards, and rewrite your request so that it takes them 30 minutes at most.",
  ),
  75: lesson(
    "You have 15 minutes with the management team, and you've prepared 20 slides about the history of the project. After two minutes, somebody asks: \"What do you need from us?\" Begin with this.",
    [
      ["Start with the decision", "Then the reason, then the most important number. Keep the details for questions.", [], code("template", `I need            A decision / your opinion / nothing, only for information
My recommendation  One sentence
Because            Two or three reasons, one of them with a number
It costs           Money, people, what we leave out for it
The biggest risk   And what we do about it
If we don't        What happens then?`)],
      ["Speak their language", "Customers, revenue, cost, risk, time. \"The database is reaching its limit\" becomes \"In the busiest week in November, customers may not be able to order for several hours. We can prevent this with four weeks of work\"."],
      ["Prepare for questions", "Will Larson advises you not to fight for your presentation if the conversation takes another direction. If you don't know something, say \"I don't know. You'll have the answer tomorrow at noon.\" Guessed numbers have a long life."],
      ["Send it beforehand and close it afterwards", "One page the day before saves you half of the presentation. Repeat at the end what was decided, and send it to everyone on the same day. Practise once in front of someone who doesn't know the subject."],
    ],
    [free.executives, free.gitlabMeetings, free.techWriting],
    "Take a topic you want to have approved and fill in the six lines. Read them aloud. If it takes longer than a minute, shorten it.",
  ),
  76: lesson(
    "\"We've closed 214 tickets\" impresses nobody outside your team. The company wants to know what's better now. If you don't tell the story, somebody else will, and it may well be: \"What do they actually do all day?\"",
    [
      ["From work to effect", "Ask \"So what?\" until you get to a customer, money, risk or time. The numbers are invented.", [], code("example", `We moved the search to a new system.
So what?  It answers in 0.3 seconds instead of 4.
So what?  People find products without asking support.
So what?  About 40 fewer support requests per week. (measured in March)`)],
      ["Show invisible work too", "Nobody notices the outage that didn't happen. Compare: \"Last year, we had three failures during the sale. This year, after the changes in the spring, there were none.\" Be careful with \"because\". Say it only if you can show the connection."],
      ["Collect regularly", "Once a month, write down three results with a number, a sentence from a user and the names of the people involved. You'll need it for the quarterly report, for budgets and for promotions."],
      ["Name the people", "Let the team present its own results. Write to the person's name what they did, and send it to your manager as well. Your success as a manager is visible when others shine. And mention what didn't work, or nobody will believe the rest."],
    ],
    [free.measuringOrg, free.doraResearch, free.fdeFirstRound],
    "Take three finished pieces of work and ask \"So what?\" until you reach an effect outside the team. If you can't find one, talk to your product partner about it.",
  ),
  77: lesson(
    "Your team is probably one of the more expensive things your company pays for each month. If you know what it costs and what it brings, you can take part in the discussion about it. If you don't, others will decide without you.",
    [
      ["Calculate the total", "Salaries are the largest part, but not the only one. Ask finance or your manager for realistic values and treat them confidentially.", [], code("example", `Invented numbers for a team of 7                      per year

People, including social costs, equipment, office     770,000 EUR
Cloud                                                  60,000 EUR
Tools and licences                                     28,000 EUR
Training, travel                                       14,000 EUR
Total                                                 872,000 EUR
                                          about 17,000 EUR per week`)],
      ["Use it for decisions", "If a project takes six weeks, it costs about 100,000 euros here. Is it worth that? And a tool for 5,000 euros a year that saves everybody an hour a week is probably cheap. You don't need exact numbers for this. The order of magnitude is enough."],
      ["Look at cloud and tools", "Often you can find savings without any pain.", [
        "Test environments that run at night and at weekends",
        "Machines that are much too large",
        "Data that's stored forever without a reason",
        "Licences of people who left long ago",
        "Costs that nobody feels responsible for",
      ]],
      ["Plan honestly", "Ask early when the budget round begins. Show three versions: with less, with the same and with more money, and what each would mean for the results. Whoever asks for 30% more every year as a precaution won't be believed when it matters."],
    ],
    [free.finops, free.opencost, free.fdeFirstRound],
    "Estimate the weekly cost of your team. Then look for one expense that nobody needs any more, and cancel it this month.",
  ),
  78: lesson(
    "Engineers define interfaces between systems very precisely. Between teams, there's often only \"Just ask in the chat\". Then everyone has different expectations, and people are annoyed on both sides.",
    [
      ["Decide how you work together", "Team Topologies names three ways. Each is right for a time.", [
        "Collaboration: closely together on something new, with an end date",
        "X as a service: one offers it, the other uses it without many questions",
        "Facilitating: one team helps another to learn something",
      ]],
      ["Write an agreement", "One page that both teams have signed is worth more than a big process. The limits are only examples, so agree on your own.", [], code("example", `PLATFORM TEAM <-> SHOP TEAM                      Valid until 30 June

We offer         Test environments in under 15 minutes, 7:00 to 19:00
You can rely on  Changes that break something: 4 weeks' notice
We need          One contact person, feedback every month
How to reach us  Chat for questions, answer the same day
                 On-call number only if customers are affected
Not included     Databases that you've set up yourselves
If it doesn't work  Ana and Ben talk first, then we managers`)],
      ["Agree on how to escalate", "Escalating isn't telling tales. Both teams go to their managers together, with a shared description of the problem and both options. This way, nobody loses face, and it goes faster."],
      ["Look at the number of requests", "If one team asks another for help every day, the border may be in the wrong place, or a self-service is missing. An agreement makes this visible, but it doesn't solve it. Read more about it on Day 93."],
    ],
    [free.topologies, free.doraLoose, free.platforms],
    "Choose the team you wait for most often. Fill in the agreement together in 45 minutes and look at it again after two months.",
  ),
  79: lesson(
    "Many engineers say \"I don't do politics\". But wherever people have different goals and limited money, there are interests, alliances and decisions made before the meeting. You don't have to like it. It's enough to understand it and stay decent.",
    [
      ["See interests, not intrigues", "Someone blocks your project. Before you suspect bad intentions, ask yourself: what would this person lose? What are they measured by? Which promise have they made to somebody else? Usually it makes sense from their point of view."],
      ["Fair means", "You can use these without having to hide them.", [
        "Know who really influences a decision, and ask for their opinion early",
        "Help others to look good when they've earned it",
        "Speak openly about your own interests",
        "Get decisions in writing",
        "Build relationships before you need them",
      ]],
      ["Your limits", "Don't lie, don't blame others for your mistakes and don't pass on what you were told in confidence. Never say something about a person that you wouldn't tell them yourself. You'll lose a few rounds like this, but people will trust you, and in the long run that's worth more."],
      ["What the team should know", "Protect them from noise, but not from the truth.", [], code("example", `Pass on      Decisions, real risks for the team, changed priorities
Filter       Rumours, moods, half-finished ideas, power struggles
Never        "The people up there have no idea"

If asked     "There are different opinions about it at the moment.
              Nothing has been decided. I'll tell you as soon as it has.
              Until then, our plan stays the same."`)],
    ],
    [free.stakeholders, free.candor, free.gitlabLeadership],
    "Think of a person who makes your work difficult. Write down three plausible, respectable reasons for it. Ask them in a conversation which one is closest.",
  ),
  80: lesson(
    "You now draw a map of all the people and teams that need something from your team, or that you need something from. You'll probably find someone you haven't spoken to for half a year.",
    [
      ["The map", "Begin with a list and sort it later. Keep it private and respectful.", [], code("template", `Who            Needs from us     We need from them   State    Next step
___________    _______________   _________________   1 to 5   ____________

State: 1 = we avoid each other, 3 = it works, 5 = we help without being asked

Don't forget: support, sales, finance, HR, security, data protection,
employee representatives, neighbouring teams, your manager's manager`)],
      ["Ask instead of guessing", "Speak to the five most important ones for 20 minutes each. Three questions are enough: what do you need from us, how is it going, and what should we do differently? Say thank you, and don't justify anything."],
      ["Close one gap", "Choose the connection where a small step has the greatest effect. Often it's a regular conversation, a clear contact person or an answer that somebody has been waiting for. Tell the person what you've changed because of their feedback."],
      ["Check what you know", "Answer without looking back.", [
        "What do you want to tell your manager at once?",
        "Which three kinds of no are there?",
        "How do you begin a conversation with executives?",
        "What do you pass on to the team, and what do you filter?",
      ]],
    ],
    [free.stakeholders, free.stakeholderInterviews, free.managerPartner],
    "Draw the map and have the five conversations within two weeks. Put a repeat in your calendar for three months from now.",
  ),
};
