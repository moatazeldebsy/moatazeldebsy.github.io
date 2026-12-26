export type FeaturedTalk = {
  title: string;
  venue: string;
  location: string;
  date: string;
  url: string;
  speaker?: string;
  abstract?: string[];
  videoUrl?: string;
};

export const featuredTalks: FeaturedTalk[] = [
  {
    title: "Contract Testing with MCP: Building Self-Describing, Self-Testing APIs",
    venue: "WeAreDevelopers World Congress",
    location: "Berlin, Germany",
    date: "2026",
    url: "https://www.wearedevelopers.com/world-congress",
    videoUrl:
      "https://www.wearedevelopers.com/videos/100040-contract-testing-with-mcp-building-self-describing-self-testing-apis",
    speaker: "Moataz Nabil · Engineering Leader, AVIV Group",
    abstract: [
      "Contract testing hasn't evolved—but our systems have.",
      "Today's APIs run in dynamic environments shaped by user context, feature flags, and increasingly, AI-driven behaviour. Yet most teams still rely on static OpenAPI specs, brittle consumer-driven contracts, and manually maintained test suites that quickly drift from reality.",
      "In this talk, you'll discover how the Model Context Protocol (MCP) introduces a new approach: self-describing, self-testing APIs.",
      "By exposing runtime context—schemas, constraints, examples, and real usage scenarios—through MCP, services can automatically generate and maintain their own contract tests. This enables continuous compatibility between providers and consumers, reduces breaking changes, and transforms testing from a manual task into an automated, context-aware system.",
      "We'll walk through a practical architecture showing how MCP fits into an API platform, and demonstrate a working example where an API generates its own contract tests and runs them in CI.",
      "If you build, test, or operate APIs, this session will change how you think about contracts, testing, and quality in distributed systems.",
    ],
  },
  {
    title: "GenAI in Testing: Using GitHub Copilot to Accelerate Quality Without Losing Trust",
    venue: "WeAreDevelopers World Congress",
    location: "Berlin, Germany",
    date: "2026",
    url: "https://github.com/moatazeldebsy/copilot-testing-workshop",
    speaker: "Moataz Nabil · Engineering Leader, AVIV Group",
    abstract: [
      "Generative AI is rapidly changing how developers write code—but its impact on testing and quality engineering is often misunderstood. While tools like GitHub Copilot can dramatically speed up test creation, they can also introduce flaky tests, false confidence, and security risks if used without clear guardrails.",
      "In this hands-on workshop, we'll explore how to use GitHub Copilot effectively and responsibly for testing. Drawing from real-world experience rolling out AI-assisted developer tooling in platform and CI/CD environments, this session focuses on accelerating quality without sacrificing trust.",
      "Participants will learn where GenAI adds real value in testing workflows—and where human judgment is still essential. We'll work through practical examples of using Copilot to generate and refactor unit, API, and integration tests, create test data and mocks, and improve test readability and maintainability. Just as importantly, we'll cover how to review, validate, and govern AI-generated tests so they meet production-quality standards.",
      "The workshop also touches on how AI-assisted testing fits into modern CI/CD pipelines, including quality gates, security considerations, and best practices for team-wide adoption. Attendees will leave with concrete techniques and guardrails they can apply immediately in their own projects.",
    ],
  },
];

export const talks = [
  { title: "Scale-up iOS Automated UI Tests", venue: "iOS Conf SG", url: "https://www.youtube.com/watch?v=GhexZke-grA" },
  { title: "The Road to Mobile DevOps for Android", venue: "Android Worldwide", url: "https://www.youtube.com/watch?v=DqvmMi8wKkg" },
  { title: "Parallelize Android UI Tests with Bitrise, Flank and Firebase Test Lab", venue: "Bitrise", url: "https://www.youtube.com/watch?v=_KGaJie0Qbc" },
  { title: "DevSecOps: Injecting Security into Android CI/CD Pipelines", venue: "Android Worldwide", url: "https://www.youtube.com/watch?v=GEjdbcBW-TU" },
  { title: "DevSecOps: Injecting Security Testing into iOS CI/CD Pipelines", venue: "Bitrise", url: "https://www.youtube.com/watch?v=h51vYxmIFAA" },
  { title: "Continuous Testing and Mobile DevOps", venue: "Sauce Labs", url: "https://www.youtube.com/watch?v=8IdeUJdx8Xg" },
  { title: "The Road to MobileDevTestOps", venue: "Kobiton Odyssey", url: "https://www.youtube.com/watch?v=ddgwQlL_RBk" },
  { title: "Scale-up Mobile UI Tests", venue: "Google Cloud Budapest", url: "https://www.youtube.com/watch?v=SqYSongXukA" },
  { title: "Testing Strategies for Mobile Apps in 2022", venue: "Sauce Labs", url: "https://www.youtube.com/watch?v=46aQXKmF9Z0" },
  { title: "Let Me Tell You a Real Story About Our Mobile CI/CD", venue: "Sauce Labs", url: "https://www.youtube.com/watch?v=OZd12kX2TQk" },
  { title: "From Development to Production: Tips to Optimise Android App Deployments", venue: "Droidcon Italy", url: "https://www.youtube.com/watch?v=KUAwV0ewmGg" },
  { title: "Scale up your Android UI Tests", venue: "TestAutomationTalks", url: "https://www.youtube.com/watch?v=ukVDhVczCO0" },
  { title: "From Development to Production", venue: "Craft Conference", url: "https://www.youtube.com/watch?v=m7p28Hwi28g" },
  { title: "A Nutshell Guide to React Native DevOps", venue: "React Day Berlin", url: "https://gitnation.com/contents/a-nutshell-guide-to-react-native-devops" },
];

export const publications = [
  { label: "Book Author", title: "Mobile DevOps Playbook", url: "https://www.packtpub.com/en-us/product/mobile-devops-playbook-9781803242552" },
  { label: "Instructor", title: "4 Courses on Test Automation University", url: "https://testautomationu.applitools.com/instructors/moataz_nabil.html" },
  { label: "Instructor", title: "Selenium WebDriver From Foundation to Framework (Udemy)", url: "https://www.udemy.com/course/selenium-webdriver-from-foundation-to-framework-in-arabic/" },
];

export const playlistUrl = "https://www.youtube.com/playlist?list=PLTgnULQbEpQDsrNfLGfOTCJ--8ovbmata";
