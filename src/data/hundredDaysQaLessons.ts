export interface QaLesson {
  intro: string;
  sections: { heading: string; body: string; points?: string[]; code?: { language: string; code: string } }[];
  resources: { label: string; url: string }[];
  action: string;
}

export const qaLessons: Record<number, QaLesson> = {
  1: {
    intro: "Quality Assurance traditionally meant checking software after it was built. Quality Engineering flips this: quality is designed in from the start, owned by the whole team, and supported by engineers who build tools, pipelines and feedback loops.",
    sections: [
      { heading: "QA vs. QE", body: "QA focuses on detecting defects. QE focuses on preventing them by shaping how software is built.", points: ["QA: test after build, gatekeeper role", "QE: enable the team, build quality into the process", "QE engineers write code, build frameworks and improve pipelines"] },
      { heading: "Quality is a team sport", body: "Developers, product, design and ops all influence quality. A quality engineer's job is to make good quality the easy default for everyone." },
      { heading: "Prevention over detection", body: "Clear requirements, testable designs, fast feedback and good observability prevent more bugs than any test suite can find." },
    ],
    resources: [{ label: "Ministry of Testing", url: "https://www.ministryoftesting.com" }, { label: "Google Testing Blog", url: "https://testing.googleblog.com" }],
    action: "Write down who owns quality in your team today and three places where defects are usually found. Keep it — you will revisit it on Day 10.",
  },
  2: {
    intro: "A bug found while writing requirements costs minutes. The same bug found in production can cost days of work, lost customers and damaged trust.",
    sections: [
      { heading: "The cost curve", body: "The later a defect is found, the more people, rework and coordination it takes to fix.", points: ["Requirements: a conversation", "Development: a code change", "Production: incident, hotfix, customer impact"] },
      { heading: "Escaped defects", body: "Track bugs that reach users. They are the clearest signal of where your quality process has gaps." },
      { heading: "Making the business case", body: "Translate quality into money and time: support tickets, incident hours, churn and delayed releases." },
    ],
    resources: [{ label: "DORA research", url: "https://dora.dev" }],
    action: "Pick one recent production bug. Estimate the total hours spent on it across all roles, and where it could have been caught earlier.",
  },
  3: {
    intro: "The testing pyramid says: many fast unit tests, fewer integration tests, very few end-to-end tests. It is a useful starting point, but not the only shape.",
    sections: [
      { heading: "The classic pyramid", body: "Unit tests are cheap and fast; E2E tests are slow and brittle. Balance accordingly." },
      { heading: "The testing trophy", body: "Popular for frontend apps: static checks at the base, with most effort on integration tests that resemble real usage." },
      { heading: "The honeycomb", body: "For microservices: focus on integrated tests of each service, with few implementation-detail tests and few full-system tests." },
    ],
    resources: [{ label: "Martin Fowler: The Practical Test Pyramid", url: "https://martinfowler.com/articles/practical-test-pyramid.html" }, { label: "Kent C. Dodds: The Testing Trophy", url: "https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications" }],
    action: "Count the tests at each level in one of your projects. Draw your actual shape and compare it to the one you want.",
  },
  4: {
    intro: "There are many kinds of testing. Knowing the map helps you choose the right test for each risk.",
    sections: [
      { heading: "Functional testing", body: "Does the system do what it should?", points: ["Smoke tests: is it alive?", "Regression tests: did we break anything?", "Acceptance tests: does it meet the need?"] },
      { heading: "Non-functional testing", body: "How well does it work?", points: ["Performance", "Security", "Accessibility", "Usability and reliability"] },
      { heading: "Scripted vs. exploratory", body: "Scripts check known expectations. Exploration discovers unknown problems. You need both." },
    ],
    resources: [{ label: "ISTQB Glossary", url: "https://glossary.istqb.org" }],
    action: "List the testing types your team does today and the ones it skips. Pick one skipped type that covers a real risk.",
  },
  5: {
    intro: "You can never test everything. Risk-based testing helps you spend time where failure would hurt the most.",
    sections: [
      { heading: "Impact × likelihood", body: "Score each feature by how bad a failure would be and how likely it is to fail. Test high-scoring areas first and deepest." },
      { heading: "Sources of risk", body: "Complex logic, money and data, frequent changes, new technology, and areas with past bugs." },
      { heading: "Living risk register", body: "Review risks every release. New features and incidents change the picture." },
    ],
    resources: [{ label: "Ministry of Testing: Risk-Based Testing", url: "https://www.ministryoftesting.com" }],
    action: "Rank your top 10 user journeys by impact and likelihood (1–5 each). Compare the ranking with where your tests actually are.",
  },
  6: {
    intro: "Exploratory testing is simultaneous learning, test design and execution. It is structured — not random clicking.",
    sections: [
      { heading: "Charters", body: "A charter gives focus: 'Explore <area> with <resources> to discover <information>'." },
      { heading: "Time-boxed sessions", body: "Run 60–90 minute sessions, take notes, and debrief with the team afterwards." },
      { heading: "Heuristics", body: "Use mnemonics to spark ideas.", points: ["Boundaries and limits", "Interruptions (network loss, back button)", "Data variety (empty, huge, unicode)", "Concurrency and timing"] },
    ],
    resources: [{ label: "Elisabeth Hendrickson: Explore It!", url: "https://pragprog.com/titles/ehxta/explore-it/" }],
    action: "Write one charter for a feature you know well and run a 60-minute session. Note every question and bug you find.",
  },
  7: {
    intro: "A good bug report gets fixed fast. A bad one bounces back and forth for days.",
    sections: [
      { heading: "Anatomy of a great report", body: "Make it easy to reproduce and understand.", points: ["Clear, specific title", "Steps to reproduce", "Expected vs. actual result", "Environment and version", "Screenshots, video, logs"] },
      { heading: "Severity vs. priority", body: "Severity is technical impact; priority is business urgency. They are not always the same." },
      { heading: "Tone", body: "Describe behaviour, not people. Stay factual and helpful." },
    ],
    resources: [{ label: "Atlassian: Bug report template", url: "https://www.atlassian.com/software/jira/templates/bug-report" }],
    action: "Rewrite your last vague bug report using this structure and ask a developer if it is clearer.",
  },
  8: {
    intro: "In agile teams, testing happens continuously — not in a phase at the end of the sprint.",
    sections: [
      { heading: "The Three Amigos", body: "Product, development and testing discuss a story before work starts, agreeing on examples and acceptance criteria." },
      { heading: "Definition of Done", body: "Include testing in 'done': automated tests written, reviewed and passing in CI." },
      { heading: "Whole-team testing", body: "Developers test, testers code, and everyone pairs on quality problems." },
    ],
    resources: [{ label: "Lisa Crispin & Janet Gregory: Agile Testing", url: "https://agiletester.ca" }],
    action: "Propose a 15-minute Three Amigos session for the next story in your backlog.",
  },
  9: {
    intro: "The modern quality engineer is a hybrid: part tester, part developer, part coach.",
    sections: [
      { heading: "T-shaped skills", body: "Broad knowledge of testing, with depth in one or two areas.", points: ["Automation and coding", "CI/CD and infrastructure", "Performance or security", "Communication and coaching"] },
      { heading: "Career paths", body: "Grow as an individual contributor (staff/principal QE), toward platform or SRE work, or into management." },
      { heading: "Coaching role", body: "Senior QEs multiply impact by teaching teams to test well, not by testing everything themselves." },
    ],
    resources: [{ label: "Ministry of Testing community", url: "https://www.ministryoftesting.com" }],
    action: "Draw your own T: list your broad skills and your deep ones. Pick one deep skill to grow during this journey.",
  },
  10: {
    intro: "Time to look back at Phase 1 and assess where your team stands today.",
    sections: [
      { heading: "Phase 1 recap", body: "Key ideas so far.", points: ["Quality is owned by the whole team", "Late defects cost the most", "Pick the test shape that fits your system", "Test by risk, explore with intent", "Write bug reports developers love"] },
      { heading: "Quality maturity check", body: "Rate your team 1–5 on: shared ownership, automation, fast feedback, risk focus, and learning from production." },
      { heading: "What's next", body: "Phase 2 covers test strategy and test design — turning these ideas into a concrete plan." },
    ],
    resources: [{ label: "DORA quick check", url: "https://dora.dev/quickcheck/" }],
    action: "Revisit your notes from Day 1. Complete the maturity check and choose three goals for the next 90 days.",
  },
};
