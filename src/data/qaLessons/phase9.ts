import type { QaLesson } from "../hundredDaysQaLessons";

export const phase9Lessons: Record<number, QaLesson> = {
  81: {
    intro: "Artificial Intelligence is transforming software testing, but it is not a silver bullet. Understanding the strengths and limitations of AI helps you use it effectively without falling for the hype.",
    sections: [
      {
        heading: "Hype vs. Reality",
        body: "AI is great at pattern recognition and generation, but it lacks deep context and can hallucinate. It is an assistant, not a replacement for human judgment.",
        points: ["Real: generating test data and boilerplate", "Real: triaging large logs", "Hype: 'autonomous' testing without oversight"]
      },
      {
        heading: "Current Use Cases",
        body: "Today, AI excels at helping testers write code faster, explaining complex failures, and suggesting edge cases based on requirements."
      },
      {
        heading: "Risks of AI",
        body: "Be aware of data privacy (sending code to public LLMs) and the 'laziness' trap where testers stop critically reviewing generated content."
      }
    ],
    resources: [
      { label: "Google AI Research", url: "https://ai.google/research/" },
      { label: "OpenAI Blog", url: "https://openai.com/blog" }
    ],
    action: "List three manual, repetitive tasks in your current workflow and evaluate if an LLM could help automate them."
  },
  82: {
    intro: "LLMs can drastically speed up test creation by generating scenarios and code from requirements or existing codebases. The secret lies in effective prompting and a rigorous review process.",
    sections: [
      {
        heading: "Prompt Engineering for Testers",
        body: "Give the LLM context: the tech stack, the feature requirements, and the desired test format (e.g., Playwright in TypeScript).",
        points: ["Provide personas: 'Act as a Senior QE'", "Include constraints: 'Use Page Object Model'", "Ask for edge cases and negative tests"]
      },
      {
        heading: "Review Loops",
        body: "Never merge AI-generated tests without a manual review. Check for logical errors, brittle locators, and 'happy path' bias."
      },
      {
        heading: "Finding Coverage Gaps",
        body: "Feed your requirements to an AI and ask, 'What have I missed?' to discover subtle edge cases you might not have considered."
      }
    ],
    resources: [
      { label: "GitHub Copilot Documentation", url: "https://docs.github.com/en/copilot" },
      { label: "Prompt Engineering Guide", url: "https://www.promptingguide.ai" }
    ],
    action: "Use an LLM to generate three test cases for a complex component, then manually refine them for reliability."
  },
  83: {
    intro: "Flaky tests are the bane of automation. AI-powered 'self-healing' and visual locators aim to solve this by adapting to UI changes that don't affect functionality.",
    sections: [
      {
        heading: "How Self-Healing Works",
        body: "When a locator fails, the tool uses AI to look at the surrounding context and attributes to find the most likely intended element.",
        points: ["Reduces maintenance effort", "Handles dynamic IDs and minor DOM changes", "Requires monitoring to ensure it doesn't mask real bugs"]
      },
      {
        heading: "Visual AI Locators",
        body: "Instead of relying on the DOM, some tools 'see' the page like a human, identifying buttons and inputs based on their visual appearance."
      },
      {
        heading: "Trade-offs",
        body: "Self-healing can be slower than standard locators and may lead to 'lazy' automation practices if not managed carefully."
      }
    ],
    resources: [
      { label: "Applitools: Visual AI", url: "https://applitools.com" },
      { label: "Playwright: Locators", url: "https://playwright.dev/docs/locators" }
    ],
    action: "Research a tool that offers self-healing (like Mabl or Testim) and document how it handles a changing 'Login' button."
  },
  84: {
    intro: "Testing applications built with LLMs requires a new toolkit. Because LLM outputs are non-deterministic, we use 'evals' to measure quality and consistency over time.",
    sections: [
      {
        heading: "Evals and Benchmarks",
        body: "An 'eval' is a test that runs a prompt and scores the output against a set of criteria (e.g., accuracy, tone, or safety).",
        points: ["Create a 'golden dataset' of expected outputs", "Use automated scorers (regex, keyword, LLM-as-judge)", "Run evals on every prompt change"]
      },
      {
        heading: "Golden Datasets",
        body: "Curate a set of inputs and ideal outputs that represent your application's most important use cases."
      },
      {
        heading: "LLM-as-a-Judge",
        body: "Use a more powerful model (like GPT-4) to grade the output of a smaller, faster model used in your application."
      }
    ],
    resources: [
      { label: "Promptfoo Documentation", url: "https://www.promptfoo.dev" },
      { label: "OpenAI Evals GitHub", url: "https://github.com/openai/evals" }
    ],
    action: "Define three criteria (e.g., 'no profanity', 'includes a date') for an LLM feature and write a simple script to check them."
  },
  85: {
    intro: "AI safety and security are critical as LLMs gain more access to data and tools. Quality Engineers must 'red-team' these features to prevent malicious manipulation.",
    sections: [
      {
        heading: "Prompt Injection",
        body: "Attackers try to bypass system instructions by providing input that tricks the LLM into doing something it shouldn't.",
        points: ["Direct injection: 'Ignore all previous instructions'", "Indirect injection: hidden text in a website the LLM reads", "Data leakage via prompt manipulation"]
      },
      {
        heading: "Jailbreaking",
        body: "Attempting to force the LLM to generate prohibited content by using complex role-play or hypothetical scenarios."
      },
      {
        heading: "Guardrails",
        body: "Implement filters and checks before and after the LLM call to ensure inputs and outputs stay within safe bounds."
      }
    ],
    resources: [
      { label: "OWASP Top 10 for LLMs", url: "https://genai.owasp.org/llm-top-10/" },
      { label: "NVIDIA NeMo Guardrails", url: "https://github.com/NVIDIA/NeMo-Guardrails" }
    ],
    action: "Try to 'trick' a simple chatbot to ignore its rules using a basic prompt injection technique."
  },
  86: {
    intro: "Observability for LLMs involves tracking not just system metrics, but the quality and cost of every interaction. This helps identify where the AI is failing in production.",
    sections: [
      {
        heading: "Tracing LLM Calls",
        body: "Trace the entire lifecycle of an AI request, from the user's input to the final response, including all intermediate steps and tool calls.",
        points: ["Identify where latency is highest", "See the exact prompt sent to the model", "Track token usage and cost per request"]
      },
      {
        heading: "Scoring in Production",
        body: "Use user feedback (thumbs up/down) and automated checks to score real-world AI performance."
      },
      {
        heading: "Cost and Latency",
        body: "Monitor the 'unit economics' of your AI features. High token costs or slow responses can kill a product's viability."
      }
    ],
    resources: [
      { label: "Langfuse: LLM Observability", url: "https://langfuse.com" },
      { label: "Arize Phoenix", url: "https://phoenix.arize.com" }
    ],
    action: "View a trace of an LLM request and identify the 'latency bottleneck' in the chain."
  },
  87: {
    intro: "AI agents can plan and execute multi-step tasks using external tools. Testing them requires validating their logic, their tool choices, and how they handle unexpected results.",
    sections: [
      {
        heading: "Tool Use Validation",
        body: "Verify that the agent calls the correct tool with the correct arguments based on a user's request.",
        points: ["Mock tool responses to test agent planning", "Check for redundant or incorrect tool calls", "Validate error handling when a tool fails"]
      },
      {
        heading: "Multi-step Planning",
        body: "Test if the agent can break down a complex task into logical steps and stay on track without getting stuck in loops."
      },
      {
        heading: "Sandbox Testing",
        body: "Always run agent tests in a safe, isolated environment where they cannot cause damage to real systems or data."
      }
    ],
    resources: [
      { label: "LangChain: Testing Agents", url: "https://python.langchain.com/docs/guides/development/testing/" },
      { label: "AutoGPT Benchmarks", url: "https://github.com/Significant-Gravitas/AutoGPT" }
    ],
    action: "Write a test case for an agent that must use a 'search' tool and then a 'summary' tool to answer a question."
  },
  88: {
    intro: "The Model Context Protocol (MCP) allows AI agents to securely interact with your local tools and data. It provides a standard way for AI to 'drive' your existing automation scripts.",
    sections: [
      {
        heading: "MCP Architecture",
        body: "MCP separates the 'host' (the LLM interface) from the 'server' (your tools). This allows for a modular, secure connection between AI and code.",
        points: ["Standardized tool schemas", "Secure transport (stdio or HTTP)", "Language-agnostic implementation"]
      },
      {
        heading: "Agentic Test Drivers",
        body: "Instead of writing every step of a test, you can provide an AI agent with MCP tools for a browser (like Playwright) and ask it to 'Find the bug in the checkout flow'."
      },
      {
        heading: "Safety and Permissions",
        body: "MCP servers define exactly which tools an agent can use, providing a clear boundary for AI-assisted testing."
      }
    ],
    resources: [
      { label: "Anthropic MCP Introduction", url: "https://modelcontextprotocol.io" },
      { label: "Playwright MCP Server", url: "https://github.com/modelcontextprotocol/servers" }
    ],
    action: "Explore the MCP server for Playwright and think of one manual test flow an agent could execute using it."
  },
  89: {
    intro: "AI can sift through thousands of test results to find patterns that humans might miss. It helps turn a mountain of failures into a prioritized list of actionable insights.",
    sections: [
      {
        heading: "Failure Clustering",
        body: "AI can group similar test failures based on stack traces or logs, helping you identify one root cause that is breaking multiple tests.",
        points: ["Reduces triage time", "Identifies widespread regressions quickly", "Helps differentiate between environment and code issues"]
      },
      {
        heading: "Root Cause Hints",
        body: "Use LLMs to analyze a failure log and suggest potential fixes or pinpoint the exact line of code that caused the issue."
      },
      {
        heading: "Trend Spotting",
        body: "AI can track flakiness trends over time, alerting you when a test starts becoming unstable before it completely fails."
      }
    ],
    resources: [
      { label: "ReportPortal: AI Triage", url: "https://reportportal.io" },
      { label: "Allure Report", url: "https://allurereport.org" }
    ],
    action: "Review your last five test failures and use an LLM to help summarize the common thread between them."
  },
  90: {
    intro: "Phase 9 explored the frontier of AI in testing, from generation to observability and agents. Mastering these tools will make you a more efficient and effective Quality Engineer in the AI era.",
    sections: [
      {
        heading: "Experiment Setup",
        body: "Pick one AI tool or technique and run a controlled experiment: compare the time and quality of work with and without AI assistance.",
        points: ["Define clear success metrics", "Document what worked and what didn't", "Share findings with your team"]
      },
      {
        heading: "Measurement",
        body: "Track metrics like 'time to create a test', 'number of bugs found', and 'false positive rate' to justify AI investments."
      },
      {
        heading: "What's next",
        body: "The final phase, Phase 10, focuses on Quality Leadership. We will cover metrics, team building, culture, and how to lead quality transformations."
      }
    ],
    resources: [
      { label: "Test Automation University: AI in Testing", url: "https://testautomationu.applitools.com/" },
      { label: "Modern Testing: The Future of AI", url: "https://www.moderntesting.org" }
    ],
    action: "Document the results of an AI experiment you've conducted during this phase and present it to a peer."
  }
};
