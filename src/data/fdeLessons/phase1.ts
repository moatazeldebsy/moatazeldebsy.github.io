import type { QaLesson } from "../hundredDaysQaLessons";

const PRAGMATIC = { label: "The Pragmatic Engineer: What are Forward Deployed Engineers?", url: "https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers" };
const FIRST_ROUND = { label: "First Round Review: So you want to hire a forward deployed engineer", url: "https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/" };
const LATENT_SPACE = { label: "Latent Space: Forward deployed engineer best practices", url: "https://latent.space/p/forward-deployed-engineer-best-practices" };
const PALANTIR = { label: "Palantir: Dev versus Delta", url: "https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87" };
const POSTHOG = { label: "PostHog: What FDE teams get wrong", url: "https://posthog.com/blog/what-fde-teams-get-wrong" };

export const phase1Lessons: Record<number, QaLesson> = {
  1: {
    intro:
      "A forward deployed engineer (FDE) is a software engineer who works closely with a customer, often as part of the customer's own team. The job is to make a product solve a real problem in a real company, with all its old systems, rules and habits.",
    sections: [
      {
        heading: "An engineer first",
        body: "An FDE writes code that runs in production. The difference is where the work starts. A product engineer usually starts with a plan from the product team. An FDE starts with a customer's problem that nobody has fully described yet.",
      },
      {
        heading: "What a week can look like",
        body: "No two customers are the same, but most weeks mix these activities.",
        points: [
          "Talking to users and watching how they work",
          "Connecting the product to the customer's data and systems",
          "Building and showing a first version, then improving it",
          "Explaining progress and risks to people who aren't engineers",
          "Telling the product team what you learned",
        ],
      },
      {
        heading: "Who it suits",
        body: "You may enjoy this job if you like variety, talk to people easily and care more about the result than about perfect code. It is harder if you need long, quiet periods on one problem. Many roles also include travel, so ask about it early.",
      },
    ],
    resources: [PRAGMATIC, FIRST_ROUND],
    action: "Remember a time when you helped a user or another team directly. Write down what the real problem was, how you found it, and what changed because of your work. This is your first FDE story.",
  },
  2: {
    intro:
      "The title comes from Palantir, a data software company. For years it had more forward deployed engineers than other software engineers. Today many AI companies hire for the role, for a similar reason: the product is powerful, but making it work inside a large company is hard.",
    sections: [
      {
        heading: "The idea behind it",
        body: "Palantir's customers had complicated data and unusual problems. Building from a distance didn't work, so engineers went to the customer. They built what was missing on site, and the useful parts could flow back into the main product.",
      },
      {
        heading: "Why AI companies need it",
        body: "An AI model can do many things, but it doesn't know a company's data, rules or daily work. Someone has to choose the right task, connect the systems, test the quality and help people change how they work. This is often called the last mile.",
      },
      {
        heading: "The role is still changing",
        body: "Companies use the title for quite different jobs. In some, FDEs shape the core product. In others, they mostly set it up for customers. The Pragmatic Engineer reported in 2026 that most FDEs it sees rarely contribute to the core product. Read the title with care, and look at the work behind it.",
      },
    ],
    resources: [PRAGMATIC, LATENT_SPACE, PALANTIR],
    action: "Find three job adverts for forward deployed engineers. For each one, mark what is about building, what is about customers and what is about selling. Keep them for tomorrow.",
  },
  3: {
    intro:
      "Several jobs sit between a product and its customers, and their titles overlap. What separates them is the goal: what you leave behind, and how your success is measured.",
    sections: [
      {
        heading: "Four similar roles",
        body: "These are typical descriptions. Real jobs often mix them.",
        points: [
          "Solutions engineer: shows before the sale that the product fits",
          "Consultant: delivers an agreed piece of work or advice for one customer",
          "Customer success manager: helps customers use the product well over time",
          "Forward deployed engineer: builds what is missing, in production, and brings the learning back to the product",
        ],
      },
      {
        heading: "Look for the feedback to the product",
        body: "The clearest sign of an FDE role is what happens after the project. If the work makes the product better for the next customer, it is forward deployed engineering. If every project starts from zero, it is closer to consulting. Both can be good jobs, but they aren't the same one.",
      },
      {
        heading: "Questions to ask in an interview",
        body: "The answers tell you more than the title.",
        points: [
          "Does the team report to engineering, product or sales?",
          "How much of the week is spent writing code?",
          "Which product feature came from an FDE's work last year?",
          "How is success measured, and who owns the system after launch?",
          "How much travel is expected?",
        ],
      },
    ],
    resources: [FIRST_ROUND, LATENT_SPACE],
    action: "Take your three job adverts from Day 2. Decide for each one which of the four roles it is closest to, and write down the sentence that convinced you.",
  },
  4: {
    intro:
      "A customer project is often called an engagement. Its length and details vary, but good ones follow a similar path. Knowing it helps you see where you are, and which step someone is trying to skip.",
    sections: [
      {
        heading: "Six steps",
        body: "The steps overlap, and you will sometimes go back. That is normal.",
        points: [
          "Discover: understand the people, the process and the problem",
          "Scope: agree on one goal, its limits and how to measure it",
          "Prove: show with real data that the idea works",
          "Build: make it reliable and secure, and connect it to other systems",
          "Launch: bring it into daily work and help people use it",
          "Hand over: give it to its long-term owner, and share what you learned",
        ],
      },
      {
        heading: "Where projects usually fail",
        body: "The technology is seldom the only reason. Common causes are an unclear goal, a sponsor who loses interest, data that arrives weeks late, and a pilot that never ends with a decision. You can find most of them early if you ask.",
      },
      {
        heading: "Plan the end at the beginning",
        body: "Ask in the first week who will own the system when you leave. If nobody can answer, it is a risk to the whole project. Write it down and bring it up again until there is a name.",
      },
    ],
    resources: [FIRST_ROUND, POSTHOG],
    action: "Choose a project you worked on, successful or not. Mark which of the six steps were done well, which were rushed and which were missing. What would you do differently?",
  },
  5: {
    intro:
      "Nobody is an expert in everything this job touches. You need solid basics in many areas, real depth in one or two, and the ability to learn the rest quickly.",
    sections: [
      {
        heading: "Engineering skills",
        body: "You should be able to take a small solution from an idea to production mostly on your own.",
        points: [
          "One main language, plus enough frontend to build a simple screen",
          "SQL, APIs and data cleaning, because most projects start with data",
          "Cloud basics, deployment, logs and debugging",
          "Security basics: access, secrets and personal data",
          "For AI products: prompts, retrieval, tools and evals",
        ],
      },
      {
        heading: "Customer and product skills",
        body: "These are skills like any other, and they improve with practice.",
        points: [
          "Asking good questions and listening to the answers",
          "Explaining technical topics in plain words",
          "Choosing what not to build",
          "Writing short, clear updates",
        ],
      },
      {
        heading: "Use what you already have",
        body: "Many backgrounds help. QA engineers are good at finding what can go wrong. Platform engineers know deployment, access and reliability. Developer advocates and support engineers are used to customers. Start from your strength and close the largest gap first.",
      },
    ],
    resources: [
      PRAGMATIC,
      { label: "100 Days of AI Engineering", url: "https://moatazeldebsy.github.io/100-days/ai" },
      { label: "100 Days of Platform Engineering & DevEx", url: "https://moatazeldebsy.github.io/100-days/platform" },
    ],
    action: "Rate yourself from 1 to 5 on each point in both lists. Choose the one low score that would limit you most in front of a customer, and plan two hours this week to work on it.",
  },
  6: {
    intro:
      "In many teams, work is finished when the code is merged. For an FDE, that is the middle. The work is finished when the customer's problem is smaller than before, and you can show it.",
    sections: [
      {
        heading: "Output and outcome",
        body: "Output is what you deliver. Outcome is what changes for the customer. A dashboard is output. Finding late deliveries two days earlier is an outcome. Customers pay for the second one.",
      },
      {
        heading: "Agree on a measure",
        body: "Choose one or two numbers together with the customer, and record today's value before you change anything.",
        points: [
          "Good: time to answer a supplier's question, from 3 days to 1",
          "Good: share of invoices that need manual work, from 40% to 15%",
          "Weak: number of features delivered",
          "Weak: \"users are happier\", without a way to check it",
        ],
      },
      {
        heading: "Ownership has limits",
        body: "Owning the result doesn't mean doing everything yourself or working every weekend. It means that you notice when the result is at risk, say so early and find the person who can help. Some things only the customer can decide.",
      },
    ],
    resources: [FIRST_ROUND, LATENT_SPACE],
    action: "Take the last thing you delivered at work. Write one sentence about the output and one about the outcome. If you don't know the outcome, ask a user this week.",
  },
  7: {
    intro:
      "Customers often can't tell you exactly what they need. They aren't hiding it: they are busy, they see only their part, or they already have a solution in mind. Your job is to move forward anyway, without guessing blindly.",
    sections: [
      {
        heading: "Write down your assumptions",
        body: "Every plan contains things you believe but haven't checked. List them, and mark the ones that would hurt most if they were wrong. Check those first.",
        points: [
          "\"The export contains every order\": ask for one and count",
          "\"Users work on laptops\": visit, or ask for a photo of the workplace",
          "\"Legal has approved this\": ask who, and when",
        ],
      },
      {
        heading: "Show something early",
        body: "People find it hard to describe what they want, but easy to say what is wrong with something they can see. A rough screen or a small result from their own data starts a better conversation than a long document.",
      },
      {
        heading: "Decide what can be changed later",
        body: "If a decision is easy to reverse, make it quickly and tell people. If it is hard to reverse, such as deleting data, signing a contract or changing a shared system, slow down and get agreement in writing.",
      },
    ],
    resources: [PALANTIR, FIRST_ROUND],
    action: "Take a task you are working on now and list five assumptions behind it. Check the riskiest one today with a question or a quick test.",
  },
  8: {
    intro:
      "You arrive as an outsider and ask for access, data and people's time. They will only give it to you if they trust you. Trust grows from small things you do from the first day.",
    sections: [
      {
        heading: "The first week",
        body: "Listen more than you speak. People have worked on this problem for years, and some have seen other projects like yours fail.",
        points: [
          "Learn names, roles and the words they use",
          "Ask what has been tried before, and why it didn't work",
          "Fix one small, annoying problem if you can do it safely",
          "Respect their rules, even when they slow you down",
        ],
      },
      {
        heading: "Keep small promises",
        body: "If you say you will send something on Tuesday, send it on Tuesday, even if it is only a short update. People judge your big promises by your small ones. Promise less, and be exact about it.",
      },
      {
        heading: "Bring bad news early",
        body: "Problems will happen. Tell the customer before they find out, and keep it simple: what happened, what it means for them, what you are doing and when you will report again. Don't blame your own company or theirs.",
      },
      {
        heading: "Be honest about what you don't know",
        body: "\"I don't know, but I will find out by tomorrow\" is a good answer. A confident guess that turns out to be wrong can cost you weeks of trust.",
      },
    ],
    resources: [FIRST_ROUND, POSTHOG],
    action: "Write a short message that tells a customer about a one-week delay. Include the reason, the effect on them, your plan and the time of your next update. Keep it under 100 words.",
  },
  9: {
    intro:
      "Sending engineers to customers is expensive. It pays off when the work makes the next customer easier to serve. Without that, a software company slowly turns into a service company, usually without noticing.",
    sections: [
      {
        heading: "The services trap",
        body: "In the trap, every customer gets a special solution, and every solution needs people to look after it. More customers then always means more engineers.",
        points: [
          "Each project starts from an empty folder",
          "Customers have their own copies of the product's code",
          "Only one person knows how a customer's system works",
          "The product team seldom hears what the field has learned",
        ],
      },
      {
        heading: "How to stay out of it",
        body: "After each project, ask what the next one can reuse. Write down the questions, the answers and the steps that worked. When the same need appears at several customers, propose it as a product feature.",
      },
      {
        heading: "When not to send an FDE",
        body: "Some customers only need better documentation, a short training or a simple setup. The model fits best when the problem is valuable, hard to solve from a distance and likely to appear again at other customers.",
      },
      {
        heading: "Saying no",
        body: "If a request only helps one customer and must be maintained forever, look for another way. You could offer a setting, an export or an interface they can build on themselves. Explain the reason, not only the decision.",
      },
    ],
    resources: [POSTHOG, LATENT_SPACE, FIRST_ROUND],
    action: "Think of a special solution your team built for one customer or one internal team. Who maintains it today, and what does that cost each month? Decide if it should become a feature, stay as it is or be switched off.",
  },
  10: {
    intro:
      "Today you use everything from this phase on a realistic case. The result is an engagement brief: one page that says what the problem is, what you will do and how everyone will know that it worked.",
    sections: [
      {
        heading: "The case",
        body: "A logistics company with 400 employees has bought your AI product. Its operations manager says: \"We need a chatbot for our dispatchers.\" In your first talks, you learn that 12 dispatchers answer about 300 emails a day asking where a delivery is. The answers are in two systems, and one of them is 15 years old. The IT team has two people and doesn't want another tool. The company is invented, but the situation is common.",
      },
      {
        heading: "Write the brief",
        body: "Copy this template and fill it in. Keep it to one page. If you don't know something, write down the question and who could answer it.",
        code: {
          language: "template",
          code: `ENGAGEMENT BRIEF

Problem       What is hard today, for whom, and what does it cost?
Goal          One sentence about what will be different.
Measure       The number today, the target, and how we measure it.
In scope      What we will do in the first four weeks.
Out of scope  What we will not do, and why.
People        Sponsor, daily users, IT contact, future owner.
Assumptions   What we believe but haven't checked. Riskiest first.
Risks         What could stop us, and what we will do about it.
Decision      On which date do we decide to continue or stop?`,
        },
      },
      {
        heading: "Check your brief",
        body: "Read it again as if you were the operations manager, and then as the IT team.",
        points: [
          "Does the problem mention a chatbot? Then it still describes a solution",
          "Could two people disagree about whether the goal was reached?",
          "Is there a name for the person who owns the system afterwards?",
          "Would the IT team feel that their worry was heard?",
          "What could the next customer reuse from this project?",
        ],
      },
    ],
    resources: [PRAGMATIC, FIRST_ROUND, POSTHOG],
    action: "Finish the brief in 45 minutes, then explain it to someone who isn't an engineer in two minutes. Every question they ask shows you what to make clearer.",
  },
};
