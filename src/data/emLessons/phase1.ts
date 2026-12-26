import type { QaLesson } from "../hundredDaysQaLessons";

const PENDULUM = { label: "Charity Majors: The Engineer/Manager Pendulum", url: "https://charity.wtf/p/the-engineer-manager-pendulum" };
const FIRST_QUESTIONS = { label: "Lara Hogan: Questions for our first 1:1", url: "https://larahogan.me/blog/first-one-on-one-questions/" };
const FEEDBACK = { label: "Lara Hogan: Feedback Equation", url: "https://larahogan.me/blog/feedback-equation/" };
const VOLTRON = { label: "Lara Hogan: Build a Voltron of support", url: "https://larahogan.me/blog/manager-voltron/" };
const CANDOR = { label: "Radical Candor: The framework", url: "https://www.radicalcandor.com/our-approach" };
const TEAM_SIZE = { label: "Will Larson: Sizing engineering teams", url: "https://lethain.com/sizing-engineering-teams/" };
const GITLAB = { label: "GitLab Handbook: 1-1", url: "https://handbook.gitlab.com/handbook/leadership/1-1/" };
const MAKERS = { label: "Paul Graham: Maker's Schedule, Manager's Schedule", url: "https://paulgraham.com/makersschedule.html" };
const CULTURE = { label: "DORA: Generative organizational culture", url: "https://dora.dev/capabilities/generative-organizational-culture/" };

export const phase1Lessons: Record<number, QaLesson> = {
  1: {
    intro:
      "An engineering manager is responsible for a team: the people in it, the work it delivers and the direction it takes. You may still understand every line of code, but your result is now what the whole team achieves.",
    sections: [
      {
        heading: "Three parts of the job",
        body: "The balance changes from week to week, but all three parts need attention. If you ignore one for long, the other two suffer.",
        points: [
          "People: hiring, coaching, feedback, careers and wellbeing",
          "Delivery: priorities, planning, risks and removing blockers",
          "Direction: why the work matters, and what the team won't do",
        ],
      },
      {
        heading: "What changes for you",
        body: "As an engineer, you often see results the same day. As a manager, you may wait months to see if a hire, a conversation or a decision was right. Many new managers feel they did nothing all day. They did, but the results look different.",
      },
      {
        heading: "What the job isn't",
        body: "You aren't the best engineer who approves everything. You aren't a messenger between the team and the company. And you don't need an answer to every question. Often your job is to make sure the right people find one.",
      },
    ],
    resources: [PENDULUM, TEAM_SIZE],
    action: "Look at your calendar from last week. Mark each entry as people, delivery, direction or none of these. Which part got too little time?",
  },
  2: {
    intro:
      "Many engineers become managers because it looks like the only way up. It is a different job with different skills. Finding out what you really want saves you, and your future team, a lot of trouble.",
    sections: [
      {
        heading: "Good reasons and weak reasons",
        body: "Be honest with yourself. You don't have to share the answers.",
        points: [
          "Good: you enjoy it when someone else succeeds because of your help",
          "Good: you are drawn to problems between people and teams",
          "Weak: you want the final say on technical decisions",
          "Weak: it seems to be the only way to a better salary",
        ],
      },
      {
        heading: "You can go back",
        body: "Moving between engineering and management isn't a failure. Charity Majors describes it as a pendulum and argues that people who have done both are often better at each. Ask how your company handles it before you say yes, because not every company makes the way back easy.",
      },
      {
        heading: "Try parts of the job first",
        body: "You can test much of the work without the title. Mentor a new colleague, lead a project with several people, run the retrospectives or join the hiring interviews. Notice which of these give you energy and which only drain you.",
      },
    ],
    resources: [PENDULUM],
    action: "Write down the last three times you felt proud at work. Were you proud of something you built, or of something another person did? If you are already a manager, ask yourself what you would miss most if you stopped.",
  },
  3: {
    intro:
      "New managers often want to prove themselves with quick changes. In the first month, you don't yet know why things are the way they are. Listening is the fastest way to find out, and it builds the trust you will need later.",
    sections: [
      {
        heading: "Talk to everyone",
        body: "Meet each person in the team alone, then your manager, your product partner and the teams you depend on. Ask everyone similar questions, so that you can compare the answers.",
        points: [
          "What is going well and should stay as it is?",
          "What slows you down most?",
          "What would you change first in my place?",
          "What do you need from me?",
        ],
      },
      {
        heading: "Learn how work flows",
        body: "Follow one small change from the idea to production. Join the meetings, read the last incident reports and look at the plan. Write down what surprises you. After two months, you will stop noticing it.",
      },
      {
        heading: "Change little, but keep your word",
        body: "Fix one or two small things that annoy everyone and are safe to change. Leave the big changes until you understand the causes. There is one exception: if someone is being treated badly, or there is a serious risk, act at once.",
      },
      {
        heading: "Share what you heard",
        body: "At the end of the month, tell the team the main themes, without names, and what you plan to do first. People see that talking to you leads to something.",
      },
    ],
    resources: [FIRST_QUESTIONS, CULTURE],
    action: "Write your own list of five questions for the first conversations. If you have led your team for years, ask them anyway, and tell people why. The answers may have changed.",
  },
  4: {
    intro:
      "Being promoted inside your own team has a big advantage: you know the work and the people. It is also awkward. Yesterday you complained about management together, and today you are management.",
    sections: [
      {
        heading: "Name the change",
        body: "Everyone feels it, so say it. Talk to each person alone in the first days. Tell them what stays the same, what will be different and that you are learning too. If someone else wanted the job, speak to them first and listen more than you explain.",
      },
      {
        heading: "What has to be different now",
        body: "You can still be friendly, and you can still have lunch together. But some habits need to change.",
        points: [
          "Don't share what you hear in confidence, not even as a hint",
          "Don't complain to the team about other people or other teams",
          "Give interesting work and flexibility by the same rules for everyone",
          "Remember that a casual comment from you can now sound like an order",
        ],
      },
      {
        heading: "Find new people to talk to",
        body: "You still need a place for doubts and frustration, but it can't be your team any more. Look for other managers inside or outside the company. Lara Hogan suggests building a group of people who each support you in a different way, instead of expecting everything from your own manager.",
      },
    ],
    resources: [VOLTRON, FIRST_QUESTIONS],
    action: "List three people outside your team you could talk to openly about management. Ask one of them for a 30-minute conversation this week.",
  },
  5: {
    intro:
      "A 1:1 is a regular conversation between you and one person in your team. It is not a status meeting. It is where you hear about problems while they are still small, and where people find out that you listen.",
    sections: [
      {
        heading: "Make it their meeting",
        body: "Meet every week or every two weeks, for about 30 minutes, and avoid cancelling. Keep a shared document where both of you add topics. GitLab's handbook takes a useful position: if the manager brings more than half of the topics, something is wrong.",
      },
      {
        heading: "Questions that open a conversation",
        body: "\"How are you?\" usually gets \"fine\". Try something more specific, and then wait. Silence is allowed.",
        points: [
          "What took more energy than it should have this week?",
          "Which decision do you disagree with at the moment?",
          "What would you like to do more of, or less of?",
          "What should I know that I probably don't?",
        ],
      },
      {
        heading: "Remember and follow up",
        body: "Write down what you promised and do it before the next meeting. If you can't, say so. A 1:1 without follow-up teaches people not to bring up problems. Keep your notes private and stick to facts.",
        code: {
          language: "template",
          code: `1:1 NOTES                      Date:

Their topics      (first, and most of the time)
My topics         (short)
Feedback          In both directions
Growth            About once a month: goals and next steps
I promised        What, and by when
They promised     What, and by when`,
        },
      },
    ],
    resources: [FIRST_QUESTIONS, GITLAB],
    action: "In your next 1:1, ask one of the questions above and count to five before you say anything else. Afterwards, write down who spoke more.",
  },
  6: {
    intro:
      "If you keep the difficult work, you become the bottleneck and your team stops growing. If you hand it over and disappear, people feel left alone. Good delegation is somewhere between the two, and it depends on the person and the task.",
    sections: [
      {
        heading: "Hand over the problem, not the steps",
        body: "Explain what should be different at the end, why it matters and which limits are fixed, such as the date or the budget. Then let the person decide how. If you describe every step, you have only shared your to-do list.",
      },
      {
        heading: "Match your support to the task",
        body: "A senior engineer can be new to a certain kind of work. Ask how confident they feel about this task, and not in general.",
        points: [
          "New to it: agree on the approach together and check in often",
          "Some experience: they propose, you ask questions",
          "Very experienced: agree on the goal, and they call you when needed",
        ],
      },
      {
        heading: "Agree on the check-ins at the start",
        body: "Decide together when you will talk and what should make them come to you earlier. Then checking in isn't a sign of distrust. It is simply the plan.",
      },
      {
        heading: "When it goes differently",
        body: "It will not be done the way you would have done it. Ask yourself if it is wrong or only different. If it is only different, leave it. If it is wrong, talk about the risk and let them fix it. If you take the task back, both of you lose.",
      },
    ],
    resources: [GITLAB, TEAM_SIZE],
    action: "Choose one task you do every week that would help somebody else grow. Write down the goal, the limits and the first check-in, and offer it to them. They may say no.",
  },
  7: {
    intro:
      "People can't improve what nobody tells them. Many managers wait, because the conversation feels uncomfortable. The longer you wait, the bigger it gets. A simple structure makes it easier to start.",
    sections: [
      {
        heading: "Observation, impact, request",
        body: "Lara Hogan calls this the feedback equation. Start with what you saw, without judging it. Then say what it caused. End with a question or a request.",
        points: [
          "Vague: \"You need to communicate better\"",
          "Observation: \"The release moved to Thursday, and support heard about it from a customer\"",
          "Impact: \"They gave wrong answers all morning and were embarrassed\"",
          "Question: \"What happened from your side?\"",
        ],
      },
      {
        heading: "Praise needs detail too",
        body: "\"Great job\" feels nice but teaches nothing. Say what the person did and why it helped: \"You wrote down the options before the meeting, so we decided in ten minutes.\" Give praise often, and never only as wrapping for criticism.",
      },
      {
        heading: "Kind and clear at the same time",
        body: "Kim Scott's Radical Candor describes good feedback as caring about the person and challenging them directly. A common mistake is to care, but stay silent. It feels kind, but the person finds out much later, often in a review, when it is harder to change.",
      },
      {
        heading: "Ask for it yourself",
        body: "\"Do you have feedback for me?\" is hard to answer. Ask something smaller: \"What could I have done better in yesterday's planning?\" Then say thank you and don't defend yourself. How you react decides if you will hear the truth next time.",
      },
    ],
    resources: [FEEDBACK, CANDOR],
    action: "Write two pieces of feedback with observation, impact and a question: one positive and one critical. Give the positive one today and the critical one this week, in private.",
  },
  8: {
    intro:
      "A manager's day is easily filled by other people. Without a plan, you are busy from morning to evening and the important work still waits. Your calendar also shapes the calendars of your team.",
    sections: [
      {
        heading: "Two kinds of schedule",
        body: "Paul Graham described the difference in 2009. Managers work in one-hour slots. People who make things need at least half a day without interruption. A meeting at 11 may cost you an hour, but it can cost an engineer the whole morning.",
        points: [
          "Put team meetings next to each other or at the edges of the day",
          "Agree on blocks or days without meetings",
          "Send a written update when nothing needs to be discussed",
        ],
      },
      {
        heading: "Plan the important work first",
        body: "Block time for 1:1 preparation, hiring, feedback and thinking before the week fills up. Choose at most three things that must happen this week. If everything has to happen, ask your manager which one can wait.",
      },
      {
        heading: "Be available, but not always",
        body: "Your team should be able to reach you when it is urgent, so tell them how. For everything else, fixed times for questions help both sides. If you answer messages late at night, people may think they should too. Say clearly that you don't expect it, or send them in the morning.",
      },
    ],
    resources: [MAKERS],
    action: "Go through next week's calendar. Cancel, shorten or move at least two meetings, and block two hours for the most important thing that has no date yet.",
  },
  9: {
    intro:
      "You need enough technical understanding to ask good questions, notice risks and be taken seriously. You don't need to be the best engineer in the team. If you are, and everybody waits for you, the team has a problem.",
    sections: [
      {
        heading: "It depends on the team",
        body: "With three engineers, you will probably still build things. With eight, you hardly have time. Will Larson suggests six to eight engineers for each manager, and points out that managers with fewer than four usually share the design and implementation work. Talk to your own manager about what is expected of you.",
      },
      {
        heading: "Ways to stay close",
        body: "Choose work that helps you understand, but that nobody is waiting for.",
        points: [
          "Read design documents and ask about the risks",
          "Read some code reviews without having to approve them",
          "Fix a small bug or improve an internal tool",
          "Join incident reviews and listen to how the system really behaves",
          "Set up the project from zero once a year and note what is broken",
        ],
      },
      {
        heading: "Keep off the critical path",
        body: "If you take a task that others depend on, a day of urgent conversations will delay the whole team. Take small tasks without a deadline, or work together with somebody who can finish it without you.",
      },
      {
        heading: "Be careful with your opinion",
        body: "When a manager speaks first, the discussion often ends. Ask the others before you say what you think. If you do have a strong view, explain if it is a decision, a recommendation or only a thought.",
      },
    ],
    resources: [TEAM_SIZE, PENDULUM],
    action: "In the next technical discussion, speak last. Write down your opinion at the start and compare it with the result. What did the team see that you didn't?",
  },
  10: {
    intro:
      "You have looked at the job, the first weeks, 1:1s, delegation, feedback, time and technical work. Today you turn it into one page: how you work as a manager and what your team can expect from you. Some people call it a manager README.",
    sections: [
      {
        heading: "Write the page",
        body: "Use short, honest sentences. Describe what you really do, and not the manager you would like to be. If you are still working on something, say so.",
        code: {
          language: "template",
          code: `HOW I WORK

My job           What I am here for, in two sentences.
You can expect   Three things I promise to do.
I expect         Three things I ask from everyone.
1:1s             How often, how long, and who sets the topics.
Feedback         How I give it, and how I like to get it.
Decisions        What you decide, what we decide, what I decide.
Reaching me      Normal questions, urgent problems, my hours.
I'm working on   One thing I don't do well yet.`,
        },
      },
      {
        heading: "Be careful how you use it",
        body: "The page starts a conversation. It isn't a set of rules, and it isn't an excuse for bad habits. Your team will compare it with what you do, so promise only what you can keep.",
      },
      {
        heading: "Check what you know",
        body: "Try to answer these in one or two sentences, without looking back.",
        points: [
          "How do you know if you had a good week as a manager?",
          "Whose meeting is a 1:1, and how would an observer see that?",
          "What do you agree on before you hand over a task?",
          "What are the three parts of useful feedback?",
          "Which technical work should you avoid, and why?",
        ],
      },
    ],
    resources: [FIRST_QUESTIONS, FEEDBACK, GITLAB],
    action: "Show your page to one person you trust in the team and ask: \"Which sentence doesn't match what I do?\" Change the sentence, or change what you do.",
  },
};
