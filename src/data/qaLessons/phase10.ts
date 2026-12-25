import type { QaLesson } from "../hundredDaysQaLessons";

export const phase10Lessons: Record<number, QaLesson> = {
  91: {
    intro: "Great leaders measure what matters. Moving away from vanity metrics like 'test count' towards outcome-based metrics allows you to show the true value of Quality Engineering.",
    sections: [
      {
        heading: "Outcomes vs. Outputs",
        body: "Output (how many tests you wrote) is easy to measure but less valuable. Outcome (how much risk you reduced) is harder but more impactful.",
        points: ["Focus on 'Escaped Defects'", "Track 'Time to Detection'", "Measure 'Customer Satisfaction' related to quality"]
      },
      {
        heading: "Key Quality Metrics",
        body: "Monitor metrics that drive business value: Change Failure Rate, Mean Time to Recovery (MTTR), and Test Cycle Time."
      },
      {
        heading: "Visualizing Quality",
        body: "Use dashboards that show trends over time rather than single snapshots. A 'quality scorecard' can help align different teams."
      }
    ],
    resources: [
      { label: "DORA: Quality Metrics", url: "https://dora.dev" },
      { label: "Accelerate by Nicole Forsgren", url: "https://itrevolution.com/book/accelerate/" }
    ],
    action: "Identify the top three metrics your team tracks today and evaluate if they measure outputs or outcomes."
  },
  92: {
    intro: "The DORA metrics are the industry standard for measuring software delivery performance. Quality practices are the foundation that allows teams to move fast without breaking things.",
    sections: [
      {
        heading: "The Four Key Metrics",
        body: "Deployment Frequency, Lead Time for Changes, Change Failure Rate, and MTTR. High-performing teams excel at all four.",
        points: ["Quality affects Change Failure Rate directly", "Automation improves Lead Time", "Observability reduces MTTR"]
      },
      {
        heading: "Stability vs. Throughput",
        body: "Quality Engineering proves that you don't have to choose between speed and stability; in fact, the best teams achieve both simultaneously."
      },
      {
        heading: "Driving Improvement",
        body: "Use DORA results to identify bottlenecks in your quality process. If lead time is high, look at your manual testing phases."
      }
    ],
    resources: [
      { label: "DORA Research Program", url: "https://dora.dev/research/" },
      { label: "Google Cloud: DevOps Research", url: "https://cloud.google.com/devops" }
    ],
    action: "Calculate your team's Change Failure Rate for the last month."
  },
  93: {
    intro: "Building a high-performing QE team requires more than just hiring good testers. It involves defining a clear mission, choosing the right team model, and fostering a culture of continuous learning.",
    sections: [
      {
        heading: "Embedded vs. Centralized",
        body: "Embedded QEs work within dev squads for fast feedback. Centralized 'Centers of Excellence' focus on shared tools and standards. Many orgs use a hybrid approach.",
        points: ["Embedded: deep product knowledge", "Centralized: consistent tooling", "Guilds: cross-team community"]
      },
      {
        heading: "Hiring for Quality",
        body: "Look for 'T-shaped' engineers who have both deep testing expertise and the coding skills to build and maintain automation."
      },
      {
        heading: "Onboarding for Success",
        body: "Create a structured onboarding plan that covers the tech stack, the testing philosophy, and the team's definition of quality."
      }
    ],
    resources: [
      { label: "Modern Testing: Team Models", url: "https://www.moderntesting.org" },
      { label: "Team Topologies", url: "https://teamtopologies.com" }
    ],
    action: "Draft a 30-60-90 day onboarding plan for a new Quality Engineer joining your team."
  },
  94: {
    intro: "Leading Quality Engineers is about coaching them to multiply their impact. Clear career ladders and regular feedback help QEs grow from individual testers into strategic quality leaders.",
    sections: [
      {
        heading: "Career Frameworks",
        body: "Define what it means to be a Senior, Staff, or Principal QE. Balance technical skills with leadership, coaching, and strategic impact.",
        points: ["Junior: executes tests", "Senior: designs frameworks", "Staff: shapes org-wide strategy"]
      },
      {
        heading: "Growth Conversations",
        body: "Use 1:1s to focus on long-term growth, not just current tasks. Help QEs identify their 'deep' T-shaped skill to develop."
      },
      {
        heading: "Providing Feedback",
        body: "Give specific, actionable feedback on both technical work (code reviews) and soft skills (influencing product owners)."
      }
    ],
    resources: [
      { label: "Engineering Management: Coaching", url: "https://charity.wtf" },
      { label: "LeadDev: Managing Testers", url: "https://leaddev.com" }
    ],
    action: "Draft three growth goals for yourself or a peer based on a 'Staff QE' persona."
  },
  95: {
    intro: "Quality is a culture, not a department. Leading a quality transformation means empowering every engineer to take pride in and ownership of the quality of their code.",
    sections: [
      {
        heading: "Champions & Guilds",
        body: "Build a community of practice to spread quality knowledge. Identify local advocates and organize regular meetups to share success stories.",
        points: ["Identify local advocates", "Organize regular meetups", "Share success stories"]
      },
      {
        heading: "The Coaching Mindset",
        body: "Move from 'doing the testing' to 'enabling the team to test well'. Quality engineers should be coaches and mentors, not bottlenecks.",
        points: ["Bridge the gap between QE and Dev", "Lead by example in PR reviews", "Host internal 'Lunch and Learns'"]
      },
      {
        heading: "Teaching Testing",
        body: "QEs should spend time teaching developers how to write better tests, rather than just writing the tests for them."
      }
    ],
    resources: [
      { label: "Testing Manifesto", url: "https://www.testingmanifesto.org" },
      { label: "Ministry of Testing: Community", url: "https://www.ministryoftesting.com" }
    ],
    action: "Propose a 'Quality Guild' or a weekly 'Bug Bash' to your engineering leadership."
  },
  96: {
    intro: "Investment in quality and automation must be justified by its Return on Investment (ROI). Communicating this value in business terms helps secure the budget and time needed for quality initiatives.",
    sections: [
      {
        heading: "The Cost of Quality",
        body: "Calculate the cost of prevention (testing, tools) vs. the cost of failure (incidents, support, churn, developer rework).",
        points: ["Direct costs: tool licenses", "Indirect costs: developer time", "Opportunity costs: delayed features"]
      },
      {
        heading: "Time Saved",
        body: "Measure how much manual testing time was eliminated by automation and how much faster the release cycle became."
      },
      {
        heading: "Risk Reduction",
        body: "Explain ROI in terms of 'insurance': how much potential loss did you avoid by catching a critical bug before production?"
      }
    ],
    resources: [
      { label: "ISTQB: Economics of Testing", url: "https://www.istqb.org" },
      { label: "DORA: ROI of DevOps", url: "https://dora.dev/publications/" }
    ],
    action: "Estimate the total cost (hours * rate) of a recent production incident, including fix time and support effort."
  },
  97: {
    intro: "A quality roadmap turns a vision into a plan. It aligns your quality goals with the company's product goals and provides a clear path for improvement over the coming quarters.",
    sections: [
      {
        heading: "Strategic Planning",
        body: "Identify the biggest quality risks and bottlenecks facing your organization today. Set goals that directly address these pain points.",
        points: ["Quarterly focus areas", "Tooling migrations", "Process improvements"]
      },
      {
        heading: "OKRs for Quality",
        body: "Use Objectives and Key Results to track progress. Example: 'Reduce escaped defects by 20%' or 'Increase automated coverage of core flows to 90%'."
      },
      {
        heading: "Stakeholder Alignment",
        body: "Ensure your roadmap is understood and supported by Product and Engineering leadership. Quality is a shared journey."
      }
    ],
    resources: [
      { label: "Product School: Roadmaps", url: "https://productschool.com" },
      { label: "Workfront: Strategic Planning", url: "https://www.workfront.com" }
    ],
    action: "Draft one high-level 'Quality Objective' and three 'Key Results' for your team for the next three months."
  },
  98: {
    intro: "Quality leaders often have to influence change without direct authority over development teams. This requires strong communication, data-driven arguments, and building trust across the organization.",
    sections: [
      {
        heading: "Storytelling with Data",
        body: "Don't just present spreadsheets. Tell the story of how a specific quality improvement led to a better user experience or a faster release.",
        points: ["Use visuals and charts", "Relate metrics to business goals", "Share 'before and after' stories"]
      },
      {
        heading: "Building Alliances",
        body: "Find partners in Product and Engineering who care about quality. Support their goals, and they will support yours."
      },
      {
        heading: "Soft Power",
        body: "Lead through expertise, helpfulness, and by making the right way (high quality) the easiest way for developers to work."
      }
    ],
    resources: [
      { label: "HBR: Influence without Authority", url: "https://hbr.org" },
      { label: "Dale Carnegie: Win Friends & Influence People", url: "https://www.dalecarnegie.com" }
    ],
    action: "Identify one stakeholder who is skeptical of testing and plan a 15-minute 'coffee chat' to understand their concerns."
  },
  99: {
    intro: "Quality is not a destination, but a process of continuous improvement. By building learning loops into your daily work, you ensure that the team gets better with every release and every incident.",
    sections: [
      {
        heading: "Blameless Postmortems",
        body: "When things go wrong, focus on the system, not the person. Ask 'how did our process allow this?' rather than 'who made the mistake?'",
        points: ["Focus on learning, not punishment", "Identify systemic improvements", "Share learnings widely across the org"]
      },
      {
        heading: "Kaizen: Continuous Improvement",
        body: "Encourage small, incremental changes. A 1% improvement in your test suite every week leads to massive gains over a year."
      },
      {
        heading: "Feedback Loops",
        body: "Shorten the time between action and feedback. The faster a developer knows they broke something, the faster and cheaper it is to fix."
      }
    ],
    resources: [
      { label: "Etsy: Debriefing Facilitation", url: "https://codeascraft.com/2012/05/22/blameless-postmortems/" },
      { label: "Google SRE: Postmortem Culture", url: "https://sre.google/sre-book/postmortem-culture/" }
    ],
    action: "Schedule a 'Mini-Retro' after your next release specifically focused on what went well and what didn't regarding quality."
  },
  100: {
    intro: "Congratulations on completing 100 days of Quality Engineering! You have moved from the basics of testing to leading complex quality transformations and leveraging the latest in AI technology.",
    sections: [
      {
        heading: "The 100-Day Journey",
        body: "Take a moment to reflect on everything you've learned, from the Testing Pyramid to AI Agents and Quality Leadership.",
        points: ["Phase 1-4: Foundations and Automation", "Phase 5-7: CI/CD, Mobile, and Performance", "Phase 8-10: Security, AI, and Leadership"]
      },
      {
        heading: "Your Transformation Plan",
        body: "Bring all your actions together into a single, cohesive quality strategy for your organization. This is your capstone project.",
        points: ["Assessment of current state", "Future state roadmap", "Key metrics for success"]
      },
      {
        heading: "Congratulations and Wrap-up",
        body: "You are now equipped to be a leader in the field of Quality Engineering. Keep learning, keep testing, and keep pushing for higher standards in everything you build!"
      }
    ],
    resources: [
      { label: "Ministry of Testing", url: "https://www.ministryoftesting.com" },
      { label: "Modern Testing", url: "https://www.moderntesting.org" }
    ],
    action: "Finalize your Quality Transformation Plan and share it with your manager or team. Celebrate your achievement!"
  }
};
