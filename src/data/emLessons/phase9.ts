import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase9Lessons: Record<number, QaLesson> = {
  81: lesson(
    "You present a sensible change, and people fold their arms. It's tempting to say \"They just don't like anything new.\" But most people have nothing against change. They have something against losing something.",
    [
      ["What people can lose", "Ask yourself which of these your change touches.", [
        "Competence: I was the expert, and now I'm a beginner",
        "Control: it was decided without me",
        "Relationships: I'll lose my team or my colleagues",
        "Time: more work, while the old goals stay the same",
        "Meaning: what I built is being thrown away",
      ]],
      ["Look for the information in the resistance", "Those who object often see a problem you've overlooked. Listen before you try to convince anyone.", [], code("example", `Instead of   "Don't worry, it'll be great."

Ask          "What would get worse for you?"
             "What have we tried in the past, and why did it fail?"
             "What would have to be different so that you could go along?"
             "What must we not lose?"`)],
      ["Let people take part, honestly", "Say what's open and what isn't: \"We're switching off the old system. That's decided. You decide in which order and how.\" Asking for opinions when everything has long been decided is worse than not asking at all."],
      ["Honour the old", "The old solution was right for a long time, and someone was proud of it. Say so. Give people time, too. You've been thinking about this for three months, and they heard about it ten minutes ago."],
    ],
    [free.edmondson, free.deskMoves, free.doraExperiments],
    "Think of a change that's meeting resistance at the moment. Ask the biggest critic what they'd lose. Write down the answer without contradicting it.",
  ),
  82: lesson(
    "The company has decided something that you'd have done differently, and tomorrow you have to explain it to the team. If you pretend to be enthusiastic, people notice it. If you distance yourself from it, you leave them alone with a decision that nobody stands behind.",
    [
      ["First understand it yourself", "Ask your manager: what was the reason, which options were there, what's fixed, what may I say? You're allowed to disagree, and this is the right place for it. If you still don't understand it afterwards, ask again."],
      ["Find words that are true", "You don't have to love a decision in order to explain it fairly.", [], code("example", `Hiding behind others  "I'm against it too, but they want it like that."
False enthusiasm      "This is a fantastic opportunity for all of us!"

Honest and loyal      "The company has decided to stop our second product.
                       The reason is that it costs more than it brings in.
                       I'd hoped for a different result, and I said so.
                       I understand the reasons, and I'll do my part.
                       This is what it means for us..."`)],
      ["Prepare for questions", "Write down the ten most unpleasant ones and an honest answer to each. \"I don't know\" is a good answer if you say when you'll find out. \"I can't talk about it\" is better than an evasion that sounds like a lie."],
      ["Know your own limit", "Sometimes a decision goes against your values or against the law. Then loyalty isn't the right answer. Speak to your manager, HR or a contact point for such cases, and get advice."],
    ],
    [free.gitlabLeadership, free.candor, free.sinek],
    "Take a decision of your company you find hard to explain. Write the reason in two sentences that the person who decided it would agree with.",
  ),
  83: lesson(
    "A reorganisation costs weeks of attention, even if only the boxes change. Everybody asks: who's my manager, what am I working on and am I still needed? So do it seldom, for a good reason and then quickly.",
    [
      ["Check if you need it", "What problem should it solve? If the answer is \"People don't talk to each other\" or \"One manager is weak\", there are better ways. A new structure is right when teams can't finish anything alone or have grown too large."],
      ["Design work before names", "First clarify which responsibilities belong together. Then draw the teams, and only then think about people. Test the design with three real projects from last year: how many teams would have been needed?"],
      ["Prepare one day", "The time between the first rumour and the clear announcement should be as short as possible.", [], code("example", `Before      Speak with HR and, if there are any, employee representatives
08:30       Personal talks with everyone whose role changes a lot
10:00       All together: why, what, what stays the same, what's still open
10:30       Every new team with its manager. Questions
Same day    Everything in writing: teams, goals, contacts, date
This week   A 1:1 with every person
After 30 days   What works? What do we have to correct?`)],
      ["Follow up", "Clarify what happens to running projects, on-call and half-finished promises such as promotions. A change of manager mustn't cost anybody a year of their career. Write handover notes about each person, and show them to that person."],
    ],
    [free.conway, free.topologies, free.teamSize],
    "Take the current structure and three projects from last year. Count how many teams each of them needed. Would another cut have changed this, or was it about something else?",
  ),
  84: lesson(
    "Nobody knows if the budget will be approved, if the company will be sold or if the strategy will change. You don't know either. The team looks to you, and you don't have to have an answer. But you do have to say something.",
    [
      ["Three lists", "They work in nearly every uncertain situation.", [], code("example", `WHAT WE KNOW
  The budget will be decided on 20 March.
  Until then, nobody will be hired. Our current goals still apply.

WHAT WE DON'T KNOW
  If the second project continues.

WHEN YOU'LL HEAR MORE
  Every Tuesday at 10, even if there's nothing new.
  On 20 March, on the same day that I hear it.`)],
      ["Keep a rhythm", "Fixed dates calm people down, because they no longer have to interpret every sign. Hold the meeting even when you've nothing new to say. Silence is always read as bad news."],
      ["Give people something they can influence", "Plan in short steps. What's useful in every case? A finished customer feature, a repaired test environment, cleaned-up documentation. Small results give back a feeling of control."],
      ["Watch your own nerves", "Your mood spreads. You may say \"I'm finding this difficult too\", and it's human. But don't use the team to work through your own fears. Talk about these with your manager, other managers or people outside work. And don't speculate, because in three days it'll be quoted as a fact."],
    ],
    [free.sinek, free.deskMoves, free.edmondson],
    "Write the three lists for whatever is most uncertain in your team right now. Share them, and name the next date.",
  ),
  85: lesson(
    "Layoffs are among the hardest things in this job, and hopefully you'll never have to do it. If you do, people will remember for the rest of their lives how you treated them. Good preparation is a form of respect. This lesson isn't legal advice.",
    [
      ["Never without HR and legal", "The law decides on reasons, selection, order, deadlines, the involvement of employee representatives and even some of the words. This is different in every country. Don't improvise, don't hint at anything beforehand and don't make any promises."],
      ["The conversation", "Personal, short, with someone from HR. Say it in the first sentences.", [], code("example", `"I have bad news. Your position is being cut, and your job here ends
on 30 June. The decision is final. It's because of ______ and not
because of your work.

I'm very sorry. We don't have to clarify everything today.
Ms Nowak will explain what you'll receive and who can help you.
Would you like to take a moment?"

Not: "This is hard for me too." - "You'll surely find something."`)],
      ["Help in practical ways", "Give them time to say goodbye, if they'd like to. Offer a reference, contacts and introductions, and keep your word. Write to them again after a few weeks. Hardly anyone does this, and it's remembered."],
      ["Those who stay", "They feel relief, guilt, anger and fear, often all at once. Tell them on the same day what happened and what happens next. If you don't know whether there'll be more layoffs, say so. Don't demand full speed the next day, and reduce the work, because fewer people can't do the same amount."],
      ["And you", "You need support as well. Talk to your manager, a coach or someone else you trust. Feeling awful about it doesn't mean that you're the wrong person for the job."],
    ],
    [free.gitlabLeadership, free.deskMoves, free.burnout],
    "Ask your HR partner which rules apply to dismissals in your country and what role a manager has. You should know this before you ever need it.",
  ),
  86: lesson(
    "Burnout rarely looks like a collapse. It often hits the committed ones: they do a little more, sleep a little less and at some point only function. You aren't a doctor, and you shouldn't make a diagnosis. But you can notice changes and take away pressure.",
    [
      ["What to look out for", "The World Health Organization describes three signs in connection with work: exhaustion, growing distance or cynicism, and the feeling of no longer achieving anything. In everyday life, you see things like these.", [
        "Someone funny becomes sarcastic, someone lively becomes silent",
        "More mistakes, more short illnesses, no more breaks",
        "Messages late in the evening and at weekends",
        "\"I'm fine\" in a tone that says something else",
      ]],
      ["Speak to them", "Alone, calmly and without a diagnosis.", [], code("example", `"I've noticed that you've been online late several times and that you
seem tired. I'm not worried about your performance. I'm worried
about you. How are you really?"

"You don't have to tell me any details. What would take some of the
load off you this week?"

Then act: move a deadline, hand over on-call, cancel a project.`)],
      ["Change the causes", "A yoga course doesn't help against too much work. Look at the amount, unclear priorities, a lack of influence, missing recognition, unfairness and conflicts. If several people show signs, it's a problem of the system, and it's your job to change it or take it further up."],
      ["Involve the right help", "Point people to a doctor, the company doctor or a counselling service, if there is one. Ask HR about the rules for sick leave, confidentiality and coming back. If you're worried that somebody could harm themselves, take it seriously, don't leave them alone and call emergency help immediately."],
    ],
    [free.burnout, free.doraWellbeing, free.deskMoves],
    "Look at the last four weeks: who worked late or on holiday? Speak to one person and take something off their plate, really and by name.",
  ),
  87: lesson(
    "A kick-off with slides, a new tool, an email to everyone. Three months later, everybody works the way they did before. New habits don't come from announcements. They stay when they make the day easier.",
    [
      ["Start with a team that wants it", "Find people who have the problem and feel like trying something. Agree on a period and on how you'll recognise that it helps. A real success in the next room convinces more than any presentation."],
      ["Make the new way the easier one", "Look for each obstacle and remove it. The numbers are invented.", [], code("example", `GOAL: Small changes instead of huge ones

Announced only     "Please make smaller pull requests from now on."

Made easier        - Tests run in 6 minutes instead of 25
                   - Template with the question "Can this be split up?"
                   - Feature flags, so that unfinished work can go in
                   - Reviews for small changes on the same day
                   - The tech lead does it first, visibly`)],
      ["Find champions", "In each team, there's somebody others listen to. Win them over, ask for their criticism and let them adapt the practice. If they explain it in their own words, it belongs to the team and no longer to you."],
      ["Stay with it, and stop other things", "Ask for it every week for the first two months. Celebrate small progress, and accept that it goes back and forth. Introduce only one large change at a time, and abolish something in return. If it doesn't help after an honest attempt, stop it and say so. It makes the next attempt more believable."],
    ],
    [free.doraExperiments, free.migrations, free.teamPlays],
    "Choose a practice that hasn't stuck in your team. Watch someone trying to do it, and write down every obstacle. Remove one of them this week.",
  ),
  88: lesson(
    "Inclusion doesn't show in a poster. It shows on a Tuesday at eleven: who is interrupted, who gets the interesting project, whose joke does everyone laugh at? Many small things decide if somebody belongs.",
    [
      ["Look closely", "Observe for two weeks and take notes. You'll probably be surprised.", [], code("checklist", `Meetings   [ ] Who speaks, for how long? Who is interrupted?
           [ ] Whose idea is repeated by somebody else, and who gets
               the credit?
Work       [ ] Who gets projects that people see?
           [ ] Who writes the minutes and organises the party?
Feedback   [ ] Who gets concrete hints, and who only hears "All good"?
Everyday   [ ] Who's missing at lunch, and who isn't asked?
           [ ] Which times and places exclude someone?`)],
      ["Act in small steps", "\"Let Noor finish, please.\" \"That was Sam's idea earlier.\" \"I'd like to hear those who haven't said anything yet.\" Write first and talk afterwards. Take turns with the minutes. These sentences and habits cost nothing."],
      ["Distribute opportunities on purpose", "If you give the big project to whoever calls the loudest, always the same people will get it. Keep a list, announce interesting tasks openly and ask people who don't come forward by themselves."],
      ["Listen without defending yourself", "If somebody tells you that something hurt them, say thank you and ask what would help. \"It wasn't meant that way\" ends the conversation. Also, don't ask one person to speak for a whole group. For discrimination and harassment, there are clear rules and contact points. Bring in HR right away."],
    ],
    [free.sponsorship, free.edmondson, free.gitlabRemote],
    "Count in the next three meetings how often each person speaks. Change one thing about how you lead the conversation, and count again.",
  ),
  89: lesson(
    "You listen to everyone, solve conflicts, protect the team and answer the last messages at night. For a while, this feels important. If you're empty, though, you become impatient, make worse decisions and notice less. Looking after yourself is part of the job.",
    [
      ["Look at your calendar", "Mark the last two weeks: what gave you energy, what cost you energy, and what could someone else have done? Often it isn't the number of hours. It's the day with nine conversations and no break."],
      ["Set limits that others can see", "Your team will do what you do, and not what you say.", [], code("template", `MY RULES                                      Look at them every quarter

Working hours        ______ to ______. Exceptions: ______
Breaks               10 minutes after each hard conversation
Time to think        Two blocks of 90 minutes a week, defended
Holidays             ______ stands in for me. I don't read along
Messages             Written in the evening, sent in the morning
Warning sign         I notice that it's too much when I ______
Then I               ______ and tell ______`)],
      ["Find your people", "As a manager, you can't share everything with the team. Lara Hogan suggests a manager Voltron: several people who each give you something different, such as advice, honest criticism, encouragement or contacts. Two other managers and a lunch every month are a good start."],
      ["Ask for help early", "If you can't sleep, can no longer switch off or don't feel joy in anything for weeks, talk to a doctor or a counselling service. You'd say the same to someone in your team, in a friendly voice."],
    ],
    [free.voltron, free.doraWellbeing, free.burnout],
    "Write your rules and tell the team one of them. Ask a colleague in a similar role to have lunch with you next week.",
  ),
  90: lesson(
    "You plan a real change, small enough for eight weeks: a new way of reviewing, a different meeting structure, a new on-call rotation. Use everything you've learned in this phase about people and not only about processes.",
    [
      ["The plan", "Write it with someone who's affected by it.", [], code("template", `CHANGE:                                       8 weeks from ______

Reason             What is the problem? Example and number
What will be different  For whom, from when
What stays         ______
Who loses what     And how we take it seriously
What's open        The team decides about ______
First team         Who volunteers? For how long?
We make it easier  Obstacles we remove beforehand
We stop doing      ______
How we notice      Number and opinion, after 4 and 8 weeks
We go back if      ______
How we tell people Order, words, date for questions`)],
      ["Test the explanation", "Explain the change in one minute to somebody who isn't involved, and ask them to repeat the reason. If they only repeat what will happen, the reason isn't clear yet."],
      ["Collect feedback along the way", "Ask three questions every two weeks: what's better, what's worse, what should we adapt? Change something because of it, visibly. People support what they could influence."],
      ["Check what you know", "Answer without looking back.", [
        "What can people lose when something changes?",
        "How do you explain a decision that you didn't make?",
        "Which three lists help in uncertain times?",
        "What do you do when several people show signs of exhaustion?",
      ]],
    ],
    [free.doraExperiments, free.teamPlays, free.premortem],
    "Write the plan and discuss it with the person who'll object the most. Start only when you've changed at least one point because of them.",
  ),
};
