import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase5Lessons: Record<number, QaLesson> = {
  41: lesson(
    "Eight excellent engineers aren't automatically a good team. Some teams with average people achieve more, because they know what they're working for, can rely on each other and dare to ask questions.",
    [
      ["What it takes", "Ask yourself for each point: would everyone in the team say the same thing?", [
        "A common goal that nobody could reach alone",
        "Clear roles: who decides what?",
        "Safety: I can say that I don't know something",
        "Reliability: what we promise, we do",
        "Meaning: my work changes something for somebody",
      ]],
      ["Test it with one question", "Ask each person alone: \"What's the most important thing we want to achieve this quarter?\" If you get eight different answers, you don't have a motivation problem. You have a clarity problem, and you can solve it."],
      ["Every team passes through phases", "At first, everyone's polite. Then there's friction about how to work. Later, common habits develop. If someone joins or leaves, part of it starts again. The friction isn't a sign of failure, but the team needs your support in it."],
      ["Protect the team's time together", "A team that's reorganised every six months never becomes a good one. If you can, keep people together and bring the work to the team, instead of putting together new groups for every project."],
    ],
    [free.edmondson, free.doraCulture, free.excellentTeams],
    "Ask everyone in your team the question about the most important goal this week. Collect the answers anonymously and show them in the next team meeting.",
  ),
  42: lesson(
    "Somebody has noticed for two weeks that the plan won't work, and says nothing. In the review, it comes out. The question isn't why the person was silent. The question is what they thought would happen if they spoke.",
    [
      ["What psychological safety means", "The researcher Amy Edmondson uses it to describe the shared belief that one can take risks in a team: ask, disagree, admit a mistake. It doesn't mean that everyone's always nice or that standards are low. High standards without safety create fear."],
      ["Your reaction decides", "People watch closely what happens to the first person who dares to do it.", [], code("example", `Someone says: "I deleted the wrong table yesterday."

Closes the door    "How could that happen?!"
Opens the door     "Thank you for telling us at once. What do you need
                    right now? We'll look later at how we can make sure
                    that it can't happen to anyone."`)],
      ["Small things you can do", "They work through repetition.", [
        "Admit your own mistakes and gaps: \"I was wrong about that\"",
        "Ask for disagreement: \"What speaks against it?\"",
        "Thank people for bad news, and mean it",
        "Notice who doesn't say anything, and ask them alone",
        "Stop it at once if somebody is ridiculed",
      ]],
      ["Pay attention to yourself on bad days", "You can be friendly for months and destroy a lot with one outburst. If it happens, apologise in front of the same people who saw it."],
    ],
    [free.edmondson, free.doraCulture, free.blameless],
    "Tell your team about a mistake of your own in the next meeting: what happened, and what you learned. Then ask what speaks against the current plan, and count to ten.",
  ),
  43: lesson(
    "How many people belong in a team, and what should it be responsible for? With three, everything stops when one is on holiday. With fourteen, nobody knows any longer what the others are doing.",
    [
      ["A good size", "Will Larson recommends six to eight engineers per manager and finds teams with fewer than four too fragile. These are guidelines and not laws. A new subject may start small, but not forever."],
      ["One team, one responsibility", "The best question isn't \"How many people?\" but \"What can this team decide and deliver alone?\" If each change needs three other teams, the cut is wrong, no matter how good the people are."],
      ["Four types of team", "The book Team Topologies describes four, and it helps to give each team a clear one.", [], code("example", `Stream-aligned         Delivers directly for customers. Most teams
Platform               Makes the others faster, offers self-service
Enabling               Teaches other teams something, then leaves
Complicated subsystem  Looks after something that needs rare knowledge`)],
      ["Don't overload anybody", "Every service, every tool and every customer costs attention. If a team looks after twelve systems and can only explain five of them, this is a risk. Hand something over, simplify it or switch it off."],
      ["When you divide a team", "Look for a natural border, so that both halves have their own goal and own systems. Ask the people for their opinion before you draw the lines, and explain the reason. For most of them, it's more about their colleagues than about boxes."],
    ],
    [free.teamSize, free.topologies, free.doraLoose],
    "List all systems and topics your team is responsible for. Mark which ones at least two people can really explain. What do you do about the others?",
  ),
  44: lesson(
    "One person expects an answer in chat within five minutes. The other one looks twice a day. Both are annoyed, and nobody's in the wrong. An hour for common rules saves months of silent frustration.",
    [
      ["Collect what causes friction", "Ask the team: \"What annoys you about how we work together? What do you wish for?\" Everybody writes alone first. Then you group the points and choose the five most important."],
      ["Write clear agreements", "As sentences that everyone can check.", [], code("example", `HOW WE WORK TOGETHER                            Last look: 3 March

- Chat: answer within the same day. Urgent? Call
- Reviews: first answer within 4 working hours
- Tuesday and Thursday mornings: no meetings
- We decide in writing if it affects more than two people
- Whoever goes home hands over what is on fire
- Nobody has to be reachable in the evening. On-call is the exception
- If something annoys you: say it to the person, within a week`)],
      ["Who decides what?", "Many conflicts arise because this is unclear. For larger decisions, name one person who drives it, one who decides, the people who are asked and those who are informed. The DACI method does exactly this with four letters."],
      ["Keep to it yourself", "If you write messages at midnight, the rule about evenings is dead. Look at the list together every three months, when somebody new arrives, or when a rule is broken all the time. Then it's probably the rule that's wrong."],
    ],
    [free.workingAgreements, free.daci, free.gitlabRemote],
    "Make the list with your team, seven points at most. Ask after a month which one is hardest to keep.",
  ),
  45: lesson(
    "Ten people for an hour cost more than a working day. For many decisions, nobody would spend this money without asking. For meetings, one click is enough. Be strict with other people's time.",
    [
      ["Does it need a meeting?", "Good reasons: discuss something difficult, decide, solve a conflict, get to know each other, celebrate. Bad reasons: read out the status, pass on information, or \"we always do this\". A short text is better for these."],
      ["If yes, then properly", "Without a purpose and an owner, there's no invitation.", [], code("template", `Purpose       At the end, we have ______ (a decision, a list, an understanding)
Who           Only people we need for it. Others get the notes
Read first    ______ (10 minutes; if necessary, we read it together at the start)
Order         ______
At the end    What was decided? Who does what by when?`)],
      ["Lead it", "Start on time. Collect topics that lead too far. Ask quiet people, and slow down those who talk a lot: \"Let me first hear those who haven't spoken yet.\" Finish five minutes earlier."],
      ["Clean up regularly", "Delete all recurring meetings of the team once every six months, and only bring back those that somebody misses. You'll be surprised how few there are. Give new ones an end date from the beginning."],
      ["Remote needs more structure", "If one person joins from home, everyone should be equally easy to hear and see. Write decisions in a shared document during the meeting, so that nobody depends on who was in the room."],
    ],
    [free.makers, free.gitlabMeetings, free.teamPlays],
    "Calculate for your largest recurring meeting: people x hours x weeks in the year. Ask those who take part if it's worth it, and change or end it.",
  ),
  46: lesson(
    "The team meets every two weeks, writes colourful notes and complains about the slow tests. Two weeks later, it complains about the slow tests again. A retrospective is worth only as much as the change that follows.",
    [
      ["Start with the last action", "\"What did we want to try? Have we done it? Did it help?\" If you always skip this question, people learn that nothing will come of it anyway."],
      ["A simple plan for 60 minutes", "Vary the questions now and then, but keep the structure.", [], code("example", `05  The last action: done? Helped?
10  Everyone writes alone: what helped, what slowed us down?
10  Group and vote: which ONE topic is the most important today?
20  What's behind it? Examples, causes
10  One experiment: what, who, until when, how will we notice?
05  How useful was this hour? 1 to 5`)],
      ["One thing, small and with a name", "\"We communicate better\" isn't an action. \"Kim switches off the ten slowest tests by Thursday, and we look at what breaks\" is one. Put it on the normal board with the other work, or it won't be done."],
      ["Take part, but don't dominate", "When you're in the room, some things aren't said. Let others lead it, speak last, and sometimes stay away on purpose. If a problem lies outside the team, it's your homework. Report next time what came of it."],
    ],
    [free.retroAtlassian, free.retromat, free.doraLearning],
    "Look at the actions of your last five retrospectives. How many were carried out? Show the number to the team and agree on one single action next time.",
  ),
  47: lesson(
    "In one country, \"That could be difficult\" means no. In another one, it means that somebody will try. If your team is spread over several countries, you need more explanations, more patience and fewer assumptions.",
    [
      ["Ask about habits, not nationalities", "Books about cultures give useful hints, but people aren't their country. Ask each person: how do you like to receive criticism? Do you say directly if you disagree? What does a deadline mean to you?"],
      ["Typical misunderstandings", "Talk about them openly in the team, with humour.", [
        "Directness: honest for one person, rude for another",
        "Silence: agreement, politeness or \"I didn't understand it\"",
        "Yes: \"I agree\" or \"I heard you\"",
        "Hierarchy: may I contradict my manager in front of others?",
      ]],
      ["Fair means more than equal", "Small things show if everyone belongs.", [], code("checklist", `[ ] Meetings at times that are good for everyone, or taking turns
[ ] Holidays of all countries in the team calendar
[ ] Important things in a language everyone speaks, also at lunch
[ ] Slow, simple words. No idioms that only half the team knows
[ ] Interesting projects not only at the headquarters
[ ] Visits in both directions`)],
      ["Know the differences in the rules", "Working hours, holidays, notice periods and the role of the employee representatives are different in each country. Ask HR before you promise something to the whole team that isn't possible in one country."],
      ["Create closeness on purpose", "Two or three days in the same place, once or twice a year, change more than fifty video calls. Use the time to talk and not to work through a list."],
    ],
    [free.gitlabRemote, free.firstQuestions, free.workingAgreements],
    "Ask everyone in your team: \"What do people from outside often misunderstand about the way you communicate?\" Collect the answers in a round in which you go first.",
  ),
  48: lesson(
    "In the office, much works by chance: a look, a question at the coffee machine. At a distance, you have to do on purpose what used to happen by itself. If you do it well, work often becomes calmer and clearer for everyone.",
    [
      ["Write more", "What isn't written down doesn't exist for people who weren't there. Decisions, reasons and open questions belong in a place where everyone can find them. This also helps colleagues who are on holiday or who'll join in six months."],
      ["Hybrid is the most difficult form", "If five sit in one room and two are on the screen, there are two classes. Watch out for this.", [
        "Decisions are made after the call, on the way to lunch",
        "Those who are often in the office get better tasks",
        "People at home are asked later or not at all",
      ]],
      ["Meet on purpose", "Don't bring people to the office so that they can sit in video calls there. Agree on common days with a reason: planning, getting to know each other, solving something hard, celebrating."],
      ["Judge results and not presence", "The green dot in the chat says nothing about the work. Agree on what should be finished and when, and trust people. If you feel the need to monitor someone, talk to the person. Software that watches them destroys more than it finds, and in many countries it's restricted by law."],
      ["Notice who becomes quiet", "At a distance, you see later if someone isn't well. So take more time in 1:1s for \"How are you really?\", and ask people who live alone or are new more often."],
    ],
    [free.gitlabRemote, free.gitlabMeetings, free.doraWellbeing],
    "Work from another place than the rest of your team for a day. Write down everything you only heard about late or not at all, and change one of these things.",
  ),
  49: lesson(
    "You take over a team that's exhausted, late and mistrustful. Three managers in two years have promised that everything will be different. Your first task isn't to have a vision. It's to make their everyday life a little easier.",
    [
      ["Listen, everywhere", "Talk to each person in the team, the previous manager, the product manager and two teams that depend on yours. Ask everybody: what's good, what hurts and what has been tried already?"],
      ["Find out what state the team is in", "Will Larson describes four, and each needs different help.", [], code("example", `Falling behind     The mountain grows every week
                   -> more people or less work
Treading water     Important things get done, nothing gets better
                   -> finish less at the same time, together
Repaying debt      First improvements, more air
                   -> protect the time for it
Innovating         Good work for users, little debt
                   -> keep some free capacity, defend it`)],
      ["Repair one thing at once", "Choose something small that annoys everybody and that you can solve in two weeks: a pointless report, a broken test environment, a meeting. It shows that something really can change."],
      ["Then reduce the load", "A team that's drowning can't learn to swim. Say openly to your manager and to the partners what won't be done over the next three months. It's the hardest and the most important conversation."],
      ["Be patient with trust", "People will test you. Keep small promises, bring bad news early, and don't talk badly about your predecessor. If one person poisons the atmosphere for all, deal with it soon, because everybody is waiting to see if you will."],
    ],
    [free.excellentTeams, free.wip, free.doraWellbeing],
    "In which of the four states is your team? Ask three people without telling them your opinion. What would be the right help, and are you giving it at the moment?",
  ),
  50: lesson(
    "Now you ask your team how it's doing, and do something about it. A health check isn't a grade for you or for the team. It's the start of a conversation.",
    [
      ["The questions", "Everybody answers alone and anonymously, with 1 (no) to 5 (yes).", [], code("template", `1. I know what our most important goal is, and why
2. I can say it when I think something is wrong
3. I can work for two hours without interruption on most days
4. Our tools and our code help me more than they hinder me
5. We keep our promises to each other
6. I'm learning something here
7. The amount of work is healthy
8. I know if my work is good
9. We improve the way we work
10. I would recommend this team to a friend

What should we change first?   ______
What must stay as it is?       ______`)],
      ["Talk about it together", "Show all results, also the bad ones. Look at the questions with the largest differences first. If half the team gives a 5 for work-life balance and the other half a 1, the average of 3 hides the most important thing."],
      ["Change one thing", "Choose one point together, agree on an experiment and look at it again after four weeks. If you ask and nothing happens, the next survey will be worthless, and people will be right not to take part."],
      ["Repeat it", "Every three months, with the same questions. The direction is more interesting than the value. Never compare teams with each other, and don't pass on the results as a ranking."],
      ["Check what you know", "Answer without looking back.", [
        "What does psychological safety mean, and what doesn't it mean?",
        "How many people should a team have, and why?",
        "What makes a retrospective useful?",
        "Which four states can a team be in?",
      ]],
    ],
    [free.healthMonitor, free.teamPlays, free.edmondson],
    "Run the health check with your team within two weeks, and announce at the same time when you'll talk about the results.",
  ),
};
