import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase3Lessons: Record<number, QaLesson> = {
  21: lesson(
    "Performance problems rarely come out of nowhere. First, someone becomes quieter, answers later or no longer laughs. If you ask at this point, it's a normal conversation. Three months later, it's a problem.",
    [
      ["Look for changes", "It's the difference to before that counts, and not the comparison with others.", [
        "Someone who used to discuss a lot now says nothing",
        "Small tasks take unusually long",
        "Short, irritated messages, or messages at 2 a.m.",
        "Colleagues work around the person",
        "You catch yourself checking their work more often",
      ]],
      ["Facts first, then questions", "Say what you noticed, without an explanation of your own.", [], code("example", `Not this   "You seem unmotivated lately."

But this   "I noticed that you've been quiet in the last three planning
            meetings, and the search task has been open for two weeks.
            That's unusual for you. How are you doing?"`)],
      ["Prepare for every answer", "It may be a private crisis, a conflict you know nothing about, boredom or your own behaviour. Listen first and don't solve anything yet. If it's about health, you don't need details. Ask what would help and which support your company offers."],
      ["Don't wait for certainty", "\"Maybe I'm only imagining it\" is the most common reason why managers ask too late. If you're wrong, you've shown someone that you pay attention. There are worse mistakes."],
    ],
    [free.deskMoves, free.firstQuestions, free.gitlabUnder],
    "Go through your team in your mind, person by person: what has changed in the last four weeks? If you think of something, ask about it in the next 1:1.",
  ),
  22: lesson(
    "Two people deliver too little. One doesn't know what is expected. The other knows it very well and is exhausted. If you treat them the same way, you'll help neither. First find the cause.",
    [
      ["Look at five possible causes", "Check them in this order, because the first ones are your responsibility.", [], code("example", `Clarity       Does the person know what is expected? Could they repeat it?
Conditions    Do they have time, access, support and calm for it?
Skill         Have they ever done it? Who could show them?
Motivation    Does the task mean something to them? What has changed?
Life          Is there something weighing on them that has nothing to do
              with work?`)],
      ["Ask, don't guess", "Our explanations usually say more about us than about the other person. With people we like, we blame the circumstances. With the others, we blame the character. Ask openly: \"What makes this difficult for you?\""],
      ["Look at your own share", "Ask yourself honestly: did I ever say it clearly? Did I give feedback early? Have I changed the priorities three times? If you find something, begin the conversation with it. It isn't a weakness, it makes the rest believable."],
      ["Look at the system", "If three people in a row fail at the same task, it isn't the people. Maybe the task needs two persons, the documentation is wrong or the goal can't be reached. Repair this before you replace someone."],
    ],
    [free.gitlabUnder, free.excellentTeams, free.doraCulture],
    "Think of a situation where somebody disappointed you. Go through the five causes and write down evidence for each. Which one did you overlook at the time?",
  ),
  23: lesson(
    "It's the conversation that managers postpone the longest. In the meantime, the team makes up for it, the frustration grows, and the person doesn't even know how serious it is. Being clear is the kind thing to do.",
    [
      ["Say it so clearly that it can't be misunderstood", "Many people pack the message in so much cotton wool that it isn't heard. Write down the core and say it in the first two minutes.", [], code("example", `"I want to talk with you about something serious. Three of the last
four tasks were finished more than a week late, and twice I only heard
about it on the day itself. For your level, I expect you to plan work of
this size alone and to tell me early when something slips.

That isn't the case at the moment, and it has to change. I want you to
succeed, and I'd like to find out with you what you need for it.
How do you see it?"`)],
      ["Agree on something you can check", "Small steps with dates, and help that really comes.", [
        "What will look different in four weeks?",
        "What does the person do, and what do you do?",
        "When do you talk? Once a week is the minimum",
        "Write it down and send it to the person on the same day",
      ]],
      ["Stay close", "Notice progress and say it. If something doesn't work, say it in the same week. Many people recover when they know exactly where they stand and feel that someone's really helping."],
      ["Speak to HR early", "Not to threaten someone, but to learn the rules. They differ a lot between countries and companies. Your HR partner tells you what you must document and what you should avoid."],
    ],
    [free.gitlabUnder, free.candor, free.feedback],
    "Write down the first two minutes of a conversation like this, even if you don't need it today. Read it aloud. Would you know what is at stake if you heard it?",
  ),
  24: lesson(
    "If clear conversations and support haven't changed anything, it becomes formal. Many companies use a performance improvement plan for this. It should be a real chance, and the person must be able to pass it.",
    [
      ["Never do it alone", "Talk to HR before you say or write the word. Labour law, notice periods and the rights of employee representatives are different in every country. This lesson can't replace this advice."],
      ["What a fair plan contains", "No sentence in it should come as a surprise.", [], code("template", `What is expected     Level and role, concrete
What happened        Facts with dates, from earlier conversations
What has to change   2 to 4 points that can be checked
Support              Who helps, how often, with what
Period               From ______ to ______, weekly conversations
What happens then    If it's reached / if it isn't
Agreed with          HR, own manager`)],
      ["Mean it", "If you've already decided that the person has to go, a plan is a cruel theatre. Then talk to HR about an honest separation. If you do offer the plan, really help, and be happy if it works."],
      ["Keep it confidential, but don't ignore the team", "Others often notice that something's going on. Don't comment on it. \"I don't talk about colleagues, and I wouldn't talk about you either\" is a good sentence. Also make sure that the work is fairly distributed while it lasts."],
      ["Look after yourself", "These weeks are hard for you as well. Find somebody you may talk to, such as your own manager or HR."],
    ],
    [free.gitlabUnder, free.gitlabFeedback, free.voltron],
    "Ask your HR partner to explain the formal process in your company to you in 30 minutes, before you need it.",
  ),
  25: lesson(
    "Once or twice a year, you write a text that influences somebody's salary and self-confidence. It deserves more than an hour on a Sunday evening. And it shouldn't contain a single surprise.",
    [
      ["Collect during the year", "Five minutes after each 1:1: one example, good or bad, with a date. In December, you'll thank yourself. Ask the person for their own view as well, and two or three colleagues for concrete examples."],
      ["Write about behaviour and effect", "Without evidence, praise is just as useless as criticism.", [], code("example", `WEAK
"Alex is a great team player but could be more visible."

BETTER
"Alex noticed in March that two teams were building the same thing,
brought them together and saved us about three weeks.

In design discussions, Alex's objections often come afterwards by
message. Twice, we had to change a decision because of this. The next
step: raise doubts in the meeting. We'll practise this in the smaller
architecture round first."`)],
      ["Check your text", "Read all the reviews of your team one after another.", [
        "Do you write about results for some and about character for others?",
        "Is one person \"confident\" and another one \"difficult\" for the same behaviour?",
        "Do the examples come from the whole year?",
        "Would the person recognise themselves in it?",
      ]],
      ["The conversation is more important", "Send the text a day before. Start with the most important message, then listen. Talk more about what's next than about what was. If someone's surprised, note it: you should have said it earlier, and that's your homework for next year."],
    ],
    [free.gitlabFeedback, free.feedback, free.emResources],
    "Write down one example for each person in your team today, with a date. Put a weekly reminder of ten minutes in your calendar.",
  ),
  26: lesson(
    "Money is an awkward subject, and that's why many managers talk about it vaguely. Then people hear a promise where there wasn't one. You don't need to have all the answers, but what you say has to be true.",
    [
      ["Know the rules", "Find out before somebody asks.", [
        "Are there salary bands? May you tell people where they are?",
        "When are increases decided, and by whom?",
        "What can you influence: a suggestion, a budget, nothing?",
        "How does the company deal with offers from others?",
        "Which duties to inform apply in your country? The rules on pay transparency are changing in the EU",
      ]],
      ["When someone asks for more", "Thank them for the openness, and ask what it's based on: the market, the responsibility, a comparison, private costs? Don't answer immediately if you don't know. Say when you'll come back, and keep to the date."],
      ["Be honest", "These sentences are better than an evasive answer.", [], code("example", `"I think your request is justified. I'll suggest it in March. I can't
decide it alone, and I'll tell you the result on 2 April."

"You're at the upper end of the band for your level. A larger step is
only possible with a promotion. Let's talk about what's missing."

"No, there won't be an increase this year. The reason is the budget
and not your work. I know that this is disappointing."`)],
      ["Look yourself", "Don't wait until people ask. Those who are quiet often earn less for the same work. Check once a year with HR if comparable work is paid comparably, and bring it up if it isn't."],
    ],
    [free.salary, free.gitlabLeadership],
    "Answer the five questions about your company. Whatever you don't know, ask HR or your manager this week.",
  ),
  27: lesson(
    "Two good people can't stand each other any more. Each comes to you and complains about the other. If you become the judge, you'll have this job forever. Help them to talk to each other instead.",
    [
      ["Useful dispute or harmful conflict?", "Arguing about the best design is healthy. It becomes harmful when it's about the person, when somebody stops speaking or when the others take sides. Then you have to act, and the sooner the better."],
      ["First with each one alone", "Ask what happened, how it affects their work and what they need. Repeat it in neutral words. Then ask: \"Have you told the other person?\" The answer is usually no."],
      ["Then together", "You lead the conversation, but you don't decide who's right.", [], code("example", `1. Goal       "I want you two to be able to work well together again.
               You don't have to become friends."
2. View A     What happened, what it caused. B only listens
3. Repeat     B says what they understood. A corrects
4. Then swap
5. Need       "What do you need from the other person from now on?"
6. Agreement  Two or three concrete points
7. Date       We talk again in two weeks`)],
      ["When it isn't a conflict between equals", "Insults, discrimination, threats or harassment aren't a misunderstanding for two people to sort out together. Protect the person affected, write down facts and bring in HR immediately."],
      ["Look at the cause", "Often there's an unclear responsibility behind a personal conflict. If two people are responsible for the same thing, any two people would argue sooner or later. Clear this up first."],
    ],
    [free.deskMoves, free.daci, free.workingAgreements],
    "Think of a tension you're aware of at the moment. Is it about people or about an unclear responsibility? Talk to one of those involved this week.",
  ),
  28: lesson(
    "The project is cancelled, the promotion was refused, the office is closing. Nobody likes to be the one to say it. If you do it badly, people remember the way it was said longer than the news itself.",
    [
      ["Get to the point", "A long introduction only increases the fear. Say it in the first minute and in simple words. \"I have bad news: we're stopping the project at the end of the month.\" Then pause."],
      ["Prepare five points", "Under stress, you'll forget half of it.", [], code("template", `The message        One sentence
The reason         True, short, without technical terms
What it means      For you, for the team, from when
What's still open  And when we'll know more
What happens next  Next step, who is there for questions`)],
      ["Leave room for reactions", "Some people cry, some get angry and some say nothing at all. All of it is normal. Don't fill the silence, don't defend the decision and don't say \"It isn't that bad\" or \"Others have it worse\". \"I understand that you're angry\" is enough."],
      ["Follow up", "In the first moment, people hardly take in any details. Send the most important points in writing, and speak to each affected person alone within a day or two. That's when the real questions come."],
      ["Order and time", "Those affected hear it first, personally and before any rumours. Never on a Friday at five, and never by message if a conversation is possible."],
    ],
    [free.deskMoves, free.candor, free.gitlabLeadership],
    "Think of bad news you once received. What was good about the way it was told, and what wasn't? Write your own rules from it, five at most.",
  ),
  29: lesson(
    "People leave, even good ones and even when you do everything right. How you deal with it is seen by all who stay. They'll think: this is how they'll treat me one day.",
    [
      ["When someone resigns", "Take a breath. Say thank you for telling you, and congratulate them if it's good news for them. Ask what made them decide, and listen without defending yourself. Counter-offers in a panic seldom solve the real reason."],
      ["Organise the farewell", "Agree on it together with the person and HR.", [], code("checklist", `[ ] Who tells the team, when and with which words?
[ ] Last day, remaining holidays, documents from HR
[ ] What only this person knows. Who takes it over?
[ ] Pair work in the last weeks instead of a long document
[ ] Access and devices on the last day
[ ] An honest conversation about what we could do better
[ ] A real goodbye`)],
      ["When you have to dismiss somebody", "Do it only with HR and according to the law of your country. The conversation is short, clear and respectful. The decision isn't up for discussion any more, and the person must know what happens next, including practical things such as salary, documents and contact persons. Don't leave them alone afterwards."],
      ["Talk to those who stay", "Say what you may say, and that you can't say more. Never speak badly about the person who has left. Explain how the work will be distributed, and what can wait. If you simply hand it to the others, the next resignation won't be long in coming."],
    ],
    [free.gitlabLeadership, free.doraSatisfaction, free.excellentTeams],
    "Ask yourself for each person in your team: what would we lose if they left tomorrow, and what have I done recently to make them want to stay? Act on one answer.",
  ),
  30: lesson(
    "Everyone has a conversation they've been avoiding for weeks. Today you prepare yours. After that, only one thing is missing: a date in the calendar.",
    [
      ["Prepare it in writing", "Half an hour is enough.", [], code("template", `Person, date, place (private, enough time)

What do I want to achieve?            One sentence
What have I seen?                     2 or 3 facts with dates
What does it cause?                   For whom?
What do I assume but don't know?      ______
What is my own share in it?           ______
My first two sentences                Word for word
How might they react?                 And how do I stay calm?
What do I offer? What's not negotiable?
How do we know that it has got better?`)],
      ["Practise it aloud", "Ask a manager you trust to play the other person, without names. Let them be difficult: silent, angry, in tears, with excuses. After ten minutes, your first sentences will be much clearer."],
      ["During the conversation", "Speak slowly. Stick to your first sentences. Then ask for the other person's view and really listen. You may learn something that changes everything. At the end, both repeat what was agreed."],
      ["Check what you know", "Answer without looking back.", [
        "Which five causes do you check when somebody delivers too little?",
        "When do you involve HR?",
        "What belongs in the first minute of bad news?",
        "What do you say to the team if you're not allowed to say much?",
      ]],
    ],
    [free.feedback, free.candor, free.gitlabUnder],
    "Hold the conversation within seven days. Write down afterwards what went differently from what you had feared.",
  ),
};
