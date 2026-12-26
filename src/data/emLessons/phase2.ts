import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase2Lessons: Record<number, QaLesson> = {
  11: lesson(
    "Someone comes to you with a problem. You can ask questions, share your experience or say what to do. All three are right, at the right moment. Many managers use only one of them, and it's usually the one they like best.",
    [
      ["Three ways to help", "Ask yourself what the person needs now.", [
        "Coaching: you ask, they find the answer. Good when they have the knowledge but not the clarity",
        "Mentoring: you tell them what you've learned. Good when the situation is new to them",
        "Directing: you say what to do. Good in an emergency, or when it isn't up for discussion",
      ]],
      ["Not sure? Ask", "\"Would you like to think it through together, or would you like my opinion?\" This one question prevents a lot of frustration on both sides."],
      ["Watch your habit", "Former experts tend to answer too quickly. It's faster today, but tomorrow the same person will be back with the next question. The opposite is just as annoying: if someone needs a date and you ask how they feel about dates, you're wasting their time."],
      ["Sponsoring is something else again", "A sponsor speaks up for people when they aren't in the room: suggests them for a project, names their work, opens a door. For someone's career, this often does more than good advice."],
    ],
    [free.sponsorship, free.leadershipStyles, free.gitlabLeadership],
    "For one week, note each time someone asks you for help: did you coach, mentor or direct? At the end, look at which one you use too little.",
  ),
  12: lesson(
    "A good question helps someone to see their problem more clearly. A bad one is an answer with a question mark: \"Don't you think we should use Kafka?\" People notice the difference at once.",
    [
      ["Questions that open", "They usually begin with what or how. \"Why\" can sound like an accusation.", [
        "What would a good result look like for you?",
        "What have you already tried?",
        "What's making it difficult at the moment?",
        "What would you do if I were on holiday?",
        "What's the smallest next step?",
      ]],
      ["A simple path through the conversation", "The GROW model has been used by coaches for decades. It gives you support without sounding like a script.", [], code("example", `Goal      "What would you like to have at the end of our talk?"
Reality   "What's happening now? What do you know, what do you assume?"
Options   "What could you do? And what else?"
Will      "What will you do, by when? How can I help?"`)],
      ["Be quiet and listen", "After the question, wait. Let the person finish, even if you already know the answer. Then say in one sentence what you understood. You'll often hear: \"Yes, and actually it's more about...\" This is where it gets interesting."],
      ["No games", "If you have a clear opinion or if something's already been decided, say so. Leading people with questions to the answer you want feels like manipulation, and that's what it is."],
    ],
    [free.leadershipStyles, free.firstQuestions, free.gitlab11],
    "In your next 1:1, give no advice for the first 15 minutes and only ask questions. Afterwards, ask the person if it was helpful.",
  ),
  13: lesson(
    "\"I expected more initiative from you.\" Did the person know? What does initiative mean to you, exactly? Most disappointments between managers and their people begin with an expectation that nobody ever said aloud.",
    [
      ["Make it concrete", "Describe behaviour you can see.", [], code("example", `UNCLEAR                    CLEAR
"Be more proactive"        "If something blocks you for more than half a day,
                            write it in the team channel."
"Take ownership"           "You decide on the design, ask the two affected
                            teams and tell me the result."
"Better quality"           "Changes to payments come with tests and a plan
                            for going back."`)],
      ["Check that you mean the same thing", "Don't ask \"Is that clear?\", because everybody says yes. Ask: \"What do you take away from this? What's the first thing you'll do?\" You'll hear immediately if something got lost on the way."],
      ["Say what is negotiable", "Some things are fixed, such as security or respect. For others, the person may find their own way. If you don't say which is which, people treat everything as fixed or nothing."],
      ["It works in both directions", "Ask what they expect from you. Write down three points for each side and look at them again after a month. If an expectation isn't met, first check if you ever really said it."],
    ],
    [free.gitlabLeadership, free.feedback, free.donuts],
    "Write down three expectations you have of one person. Have you ever told them? Do it this week and ask for theirs.",
  ),
  14: lesson(
    "Goals are supposed to give direction. In many companies, they're a form that's filled in during January and opened again in December. A goal is useful only if it changes what somebody does next week.",
    [
      ["Few and important", "Two or three goals are enough for one person. A good mix has one for the team, one for their own growth and one topic close to their heart. If a goal only describes the normal job, leave it out."],
      ["A goal, not a task", "It says what should be different, and how you'll both notice.", [], code("example", `Task   "Do a course about Kubernetes"
Goal   "By June, you can release and repair our main service without help.
        We'll notice it when you lead two releases and one incident."

Task   "Write more documentation"
Goal   "New colleagues are able to make their first change in two days
        without asking you. Today it takes a week."`)],
      ["Let the person write them", "You supply the direction: \"This is what our team needs, and this is what I see in you.\" They make the first draft. People work harder for goals they've written themselves."],
      ["Talk about them each month", "Ten minutes in a 1:1 are enough: does it still fit, what helped, what's in the way? If the world changes, change the goal. It isn't a contract. And don't tie every goal to money, or people will only choose the ones they're sure to reach."],
    ],
    [free.okrs, free.doraLeadership, free.gitlab11],
    "Look at the current goals of one person in your team. Which of them changed something last month? Discuss the others with them, and delete or rewrite them.",
  ),
  15: lesson(
    "\"Where do you see yourself in five years?\" Most people don't know, and many feel they're being tested. There are better questions, and it's worth taking a full hour for them, two or three times a year.",
    [
      ["Ask about energy, not titles", "Titles say little about what a person really wants.", [
        "When did you last lose track of time at work?",
        "Which task would you gladly never do again?",
        "Whose job do you find interesting, and what exactly about it?",
        "What would you like to be known for?",
        "What matters most outside work at the moment?",
      ]],
      ["Look for the direction", "More depth, more breadth, more people, more freedom, more money or more stability? Each of these is fine. Some people are happy where they are and want to do good work. That's an answer too, and not a lack of ambition."],
      ["Be honest about what's possible", "Don't promise a position that doesn't exist. Say: \"I can't create this role here today. But we can make sure that you're ready when it comes, here or somewhere else.\" People respect it, and many stay longer because of it."],
      ["Write down one step", "Will Larson recommends that people write their own career narrative instead of waiting for the company to offer them a path. Ask the person to write half a page. Agree on one next step for the coming three months."],
    ],
    [free.careerNarratives, free.ladder, free.notPromotion],
    "Plan a career conversation of one hour with one person. Send them three of the questions beforehand. Don't talk about current projects for the whole hour.",
  ),
  16: lesson(
    "Why is one engineer a senior and the other one isn't? If your answer is a feeling, people will call it unfair, and they'll be right. A career framework describes what's expected at each level, so that everyone can see it.",
    [
      ["What a good one looks like", "Short, with examples, and equally possible for people who manage and those who don't.", [], code("example", `            Works on             Uncertainty           Influence
Engineer    Tasks                Asks when stuck       Own work
Senior      Whole features       Clarifies it alone    The team
Staff       Problems of several  Finds the question    Several teams
            teams                worth asking`)],
      ["Collect evidence", "Compare work and not personalities. \"Led the change of the payment system with two teams\" is evidence. \"Seems very senior\" isn't. Note examples during the year, or you'll only remember the last six weeks."],
      ["Watch out for bias", "Typical traps you should talk about openly.", [
        "People who are similar to you seem more capable",
        "Those who speak a lot seem more important",
        "Quiet work such as mentoring and cleaning up is overlooked",
        "One big success or failure outshines everything else",
      ]],
      ["Compare with other managers", "Before decisions are made, discuss some cases with others: would this person have the same level in your team? It's uncomfortable and useful, and it's the only way to make the levels mean the same thing everywhere."],
      ["It isn't a checklist", "Nobody fulfils every line, and fulfilling every line doesn't lead automatically to a promotion. Say so, or people will collect points and forget the work."],
    ],
    [free.archetypes, free.gitlabFeedback, free.emResources],
    "Take the framework of your company, or the small table above, and find a real example from the last three months for each person in your team. Where can't you think of one, and why?",
  ),
  17: lesson(
    "People grow most through work that's slightly too big for them, with somebody nearby. Courses help, but nothing replaces a real task that counts. As a manager, you hand out these tasks, so you have more influence on careers than you think.",
    [
      ["Look at who gets what", "Write down who had the interesting projects during the last six months. Often it's always the same two people, because they're quick and because it's safe. The others get the rest and look less capable as a result."],
      ["Find the right size", "If it's too easy, it's boring. If it's too difficult, people lose heart. Ask: \"How sure are you that you can do it?\" An answer of about 70% is a good sign."],
      ["Stretch a safety net", "Agree on these points before the start.", [], code("example", `Task         Lead the move of the search to the new system
New to you   Planning with another team, speaking to the product manager
Your decision Order of the steps, design, when you ask for help
Safety net   Dana has done it before and is there for questions
Check-ins    Tuesdays, 20 minutes. At once if the date is at risk
If it fails  We can go back for two weeks. I take responsibility for that`)],
      ["Give credit in public, take blame yourself", "If it works, let the person present it, and not you. If it goes wrong, it was your decision to give them the task. People who've experienced this will dare to do something again."],
      ["Don't stretch everyone at once", "Someone with a newborn child or a sick parent may need a calm half-year. Ask, and don't decide it for them."],
    ],
    [free.sponsorship, free.doraSatisfaction, free.excellentTeams],
    "Make the list of the last six months. Choose one person who hasn't had an interesting task and find one for them within the next four weeks.",
  ),
  18: lesson(
    "A promotion isn't a reward for hard work or for patience. It confirms that somebody already works at the next level. Your job is to prepare it over months, and to be honest about how good the chances are.",
    [
      ["Start a year early", "Go through the framework together: what is already there, what's missing, and which task could show it? Then you both know what you're working towards."],
      ["Collect as you go", "Keep a simple list together, once a month. The numbers are invented.", [], code("example", `Date   What                               Effect                     Evidence
Feb    Led the incident on 12 Feb         Back in 40 min, 3 fixes    Report
Mar    Suggested new way of testing       2 teams use it now         Document
May    Mentored Alex through first release Alex now does it alone    Alex's words

Still missing: influence outside our area. Plan: talk at the architecture round`)],
      ["Know the process", "Who decides, when, and based on what? Which documents do they need? Is there a budget? Many good candidates fail because their manager heard about the deadline too late."],
      ["When the answer is no", "Tell the person yourself, on the same day, with the real reason.", [
        "What the group recognised",
        "What exactly was missing, with an example",
        "What you'll do about it, and when the next chance comes",
        "No comparison with colleagues and no \"I was in favour, but the others...\"",
      ]],
      ["Never promise it", "\"I'll support you, and I think that your chances are good. I can't decide it alone.\" This is true, and it protects you both."],
    ],
    [free.careerNarratives, free.staffPlus, free.gitlabFeedback],
    "Start the list together with one person today and enter the last three months. Ask them which examples you've forgotten.",
  ),
  19: lesson(
    "Recognition costs almost nothing, and most people get too little of it. \"Good job, everyone!\" is quickly said and quickly forgotten. What stays is a sentence that shows that somebody really looked.",
    [
      ["Say what and why", "Be as exact as you are with criticism.", [], code("example", `Quickly forgotten   "Great work on the release!"

Remembered          "You called the support team before the release and
                    asked what worried them. That's why we found the
                    problem with old accounts in time. Thank you."`)],
      ["The way it's given matters", "Some people love a round of applause, and others would like to disappear under the table. Ask in one of your first 1:1s: \"How do you like to be recognised?\" Lara Hogan suggests asking this long before you need the answer."],
      ["See the invisible work", "Someone looks after new colleagues, cleans up the tests or calms down a tense meeting. This holds a team together and is rarely mentioned in reports. Notice who does it, name it, and make sure that it isn't always the same person."],
      ["Celebrate", "Teams run from one goal to the next. Lara Hogan eats a donut for each career success to mark the moment. Find your own small ritual: cake, an hour off, a look back at what was hard. Praise isn't a replacement for fair pay, but without it, even good pay feels empty."],
    ],
    [free.donuts, free.firstQuestions, free.doraSatisfaction],
    "Write a specific thank-you to three people today, one of them for work that nobody else noticed.",
  ),
  20: lesson(
    "You bring the phase together: with one person from your team, you create a plan for the next six months. The important word is \"with\". A plan you write alone is homework.",
    [
      ["The conversation", "Take an hour, separate from the usual 1:1. Ask first, then add what you see. Look for the overlap of three things: what the person wants, what they're good at and what the team needs."],
      ["The plan", "One page, written by the person.", [], code("template", `GROWTH PLAN:                               For the next 6 months

Direction          Where I would like to go (it may change)
Strengths          What I want to use more, with an example
One big step       What I'll be able to do that I can't do today
The task for it    A real project, from ______
Who helps          Mentor, course, person to watch
How we'll notice   ______
What I need        From my manager: ______
Monthly look       10 minutes in the first 1:1 of the month`)],
      ["Your part", "You make sure that the task really comes, that there's time for it and that others hear about it. If you've promised something and can't keep it, say it immediately. Nothing destroys such a plan faster than a manager who forgets it."],
      ["Check what you know", "Answer without looking back.", [
        "When do you coach, and when do you direct?",
        "How do you recognise a clear expectation?",
        "Which three pieces of evidence do you have for a person's level?",
        "What does the person need when they get a task that's too big for them?",
      ]],
    ],
    [free.careerNarratives, free.sponsorship, free.emRoadmap],
    "Make the plan with one person and enter the monthly look in both calendars. If you have a manager, ask them to make one with you too.",
  ),
};
