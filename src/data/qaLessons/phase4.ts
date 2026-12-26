import type { QaLesson } from "../hundredDaysQaLessons";

export const phase4Lessons: Record<number, QaLesson> = {
  31: {
    intro: "API testing is the backbone of a fast and reliable test suite. By testing the service layer directly, you get faster feedback and better coverage than UI tests alone.",
    sections: [
      { heading: "Why API Testing?", body: "API tests are faster, more stable, and easier to debug than UI tests.", points: ["Faster execution", "Closer to the business logic", "Isolation from UI flakiness"] },
      { heading: "HTTP Basics for Testers", body: "Understand the core components of every request and response.", points: ["Verbs (GET, POST, PUT, DELETE)", "Status codes (2xx, 4xx, 5xx)", "Headers and Payload"] },
      { heading: "Testing Strategy", body: "Focus on status codes, schema validation, and functional logic at the endpoint level." },
    ],
    resources: [{ label: "MDN: HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP" }, { label: "Postman", url: "https://www.postman.com" }],
    action: "Use Postman or Bruno to manually explore three endpoints in your system and document their responses.",
  },
  32: {
    intro: "Moving from manual Postman calls to automated code-based tests is a key step in mature QE. Writing tests alongside your application code ensures they stay in sync with changes.",
    sections: [
      { heading: "Code-Based API Testing", body: "Use libraries like Playwright API, Supertest, or REST Assured to write tests in your favorite language.", points: ["Integration with CI pipelines", "Shared data and utilities", "Version control support"] },
      { heading: "Assertions and Validation", body: "Go beyond status codes: validate the structure of the JSON response and the values within.", points: ["Schema validation (JSON Schema)", "Asserting specific fields", "Performance timing checks"] },
      { heading: "Authentication", body: "Handle tokens, cookies, and headers automatically in your test setup." },
    ],
    resources: [{ label: "Playwright: API Testing", url: "https://playwright.dev/docs/api-testing" }, { label: "REST Assured", url: "https://rest-assured.io" }],
    action: "Write one automated test for a 'POST' endpoint that validates both the status code and the response body.",
  },
  33: {
    intro: "GraphQL's flexible nature requires a different approach to testing than traditional REST APIs. Focusing on schema validation and query/mutation logic is essential for catching breaking changes.",
    sections: [
      { heading: "Testing the Schema", body: "Ensure the GraphQL schema is correct and that types, fields, and relationships match expectations.", points: ["Introspection queries", "Breaking change detection", "Type safety"] },
      { heading: "Queries & Mutations", body: "Test that specific queries return the right data and that mutations correctly update the system state.", points: ["Input validation", "Error handling in resolvers", "Depth and complexity limits"] },
      { heading: "Mocking GraphQL", body: "Use tools like Apollo Server to mock the backend for frontend testing." },
    ],
    resources: [{ label: "GraphQL Docs", url: "https://graphql.org/learn/" }],
    action: "Write a test that sends a GraphQL query and asserts on a nested field in the response.",
  },
  34: {
    intro: "Your API specification should be more than just documentation; it should be the foundation of your tests. Tools like Schemathesis use your OpenAPI spec to automatically generate and run tests.",
    sections: [
      { heading: "Specification-First Testing", body: "Validate that your implementation matches your OpenAPI (Swagger) definition.", points: ["Detecting undocumented fields", "Ensuring correct types", "Catching missing requirements"] },
      { heading: "Property-Based Testing", body: "Tools like Schemathesis use the spec to generate thousands of random inputs to find edge cases you never thought of.", points: ["Fuzzing your API", "Finding crashes and hangs", "Massive coverage with minimal code"] },
      { heading: "Keeping Docs in Sync", body: "Automated checks ensure your documentation never drifts from reality." },
    ],
    resources: [{ label: "OpenAPI Initiative", url: "https://www.openapis.org" }, { label: "Schemathesis", url: "https://schemathesis.readthedocs.io" }],
    action: "Run Schemathesis against one of your API endpoints using its OpenAPI definition.",
  },
  35: {
    intro: "In a microservices architecture, breaking changes between teams are a constant risk. Consumer-driven contract testing ensures that providers and consumers stay compatible without heavy integration environments.",
    sections: [
      { heading: "The Pact Pattern", body: "Consumers define exactly what they need from a provider in a 'contract' file.", points: ["Decoupling deployments", "Early detection of breaking changes", "Reducing reliance on E2E tests"] },
      { heading: "Consumer Workflow", body: "Write a test that mocks the provider and generates a contract (Pact) file.", points: ["Defining expectations", "Running consumer-side checks", "Publishing to a broker"] },
      { heading: "Provider Workflow", body: "The provider fetches the contract and verifies that it still satisfies the consumer's needs." },
    ],
    resources: [{ label: "Pact.io", url: "https://pact.io" }],
    action: "Identify two services in your organization that share a critical API and could benefit from a contract.",
  },
  36: {
    intro: "Contracts only work if they are enforced during the build process. Provider verification and the 'can-i-deploy' check prevent breaking changes from reaching production.",
    sections: [
      { heading: "The Pact Broker", body: "A central hub for sharing contracts and tracking verification results between teams.", points: ["Centralized contract management", "Version tracking", "Visibility across the organization"] },
      { heading: "can-i-deploy", body: "A CLI tool that checks if it's safe to deploy a specific version of a service based on contract verification status.", points: ["Gating releases in CI", "Ensuring backward compatibility", "Reducing production incidents"] },
      { heading: "Verification in CI", body: "Automate provider checks so they run on every pull request." },
    ],
    resources: [{ label: "Pact Broker Docs", url: "https://docs.pact.io/pact_broker" }],
    action: "Explain the 'can-i-deploy' concept to a developer on your team and ask how it could help your release process.",
  },
  37: {
    intro: "Dependencies on external services can make tests slow and unreliable. Mocking and service virtualization allow you to test your application in isolation by simulating external behavior.",
    sections: [
      { heading: "Stubs vs. Mocks", body: "Stubs provide fixed responses; mocks verify that specific calls were made.", points: ["Simulating 3rd party APIs", "Testing error conditions (timeouts, 500s)", "Improving test speed and stability"] },
      { heading: "Service Virtualization", body: "Create 'virtual' versions of complex dependencies like mainframes or external partner APIs.", points: ["Stateful simulations", "Recording and replaying traffic", "Decoupling from external availability"] },
      { heading: "MSW (Mock Service Worker)", body: "Intercept network requests at the browser level for seamless frontend testing." },
    ],
    resources: [{ label: "WireMock", url: "https://www.wiremock.io" }, { label: "MSW: Mock Service Worker", url: "https://mswjs.io" }],
    action: "Set up a WireMock instance to simulate a slow 3rd-party API response and test how your app handles it.",
  },
  38: {
    intro: "The Model Context Protocol (MCP) introduces new ways for services to describe and test their own capabilities. Leveraging MCP can lead to more self-describing and self-validating API ecosystems.",
    sections: [
      { heading: "Self-Describing Tools", body: "MCP allows services to expose their capabilities as tools that can be understood by AI and other systems.", points: ["Dynamic tool schemas", "Automated tool discovery", "Standardized interaction patterns"] },
      { heading: "AI-Assisted Contract Testing", body: "Use MCP to let AI agents understand your API structure and generate relevant contract tests.", points: ["Intelligent test generation", "Mapping tool calls to API endpoints", "Validating complex tool chains"] },
      { heading: "The Future of Integration", body: "How MCP bridges the gap between traditional APIs and agentic workflows." },
    ],
    resources: [{ label: "Model Context Protocol", url: "https://modelcontextprotocol.io" }],
    action: "Read the MCP 'Tools' specification and think about how your API could be described as a set of tools.",
  },
  39: {
    intro: "Testing asynchronous systems like Kafka or message queues requires specialized techniques. Ensuring message schemas and processing logic are correct is vital for distributed systems.",
    sections: [
      { heading: "AsyncAPI", body: "Use the AsyncAPI specification to document and validate your event-driven architectures.", points: ["Event schemas (Avro, Protobuf, JSON)", "Topic and channel definitions", "Contract testing for events"] },
      { heading: "Testing Consumers and Producers", body: "Test that producers send the right events and that consumers process them correctly and idempotently.", points: ["Idempotency checks", "Handling out-of-order messages", "Poison pill testing"] },
      { heading: "Testcontainers for Async", body: "Spin up real Kafka or RabbitMQ instances in your tests for high-fidelity integration checks." },
    ],
    resources: [{ label: "AsyncAPI", url: "https://www.asyncapi.com" }, { label: "Apache Kafka", url: "https://kafka.apache.org" }],
    action: "Map out the events that flow through one feature in your app, including the producer, consumer, and message schema.",
  },
  40: {
    intro: "You have learned how to test APIs and contracts to ensure seamless integration. Now you will apply these techniques to a real-world service integration.",
    sections: [
      { heading: "API & Contract Recap", body: "Key concepts covered.", points: ["REST and GraphQL testing fundamentals", "Specification-driven testing with OpenAPI", "Consumer-driven contracts with Pact", "Mocking and async API testing"] },
      { heading: "Final Integration Project", body: "Build a small integration test suite that covers one critical API path from consumer to provider.", points: ["Create a consumer contract", "Verify the provider", "Handle a breaking change"] },
      { heading: "What's next", body: "Phase 5 takes us into the engine room: Tests in CI/CD and Shift-Left, where we bake quality into the delivery pipeline." },
    ],
    resources: [{ label: "PactFlow", url: "https://pactflow.io" }],
    action: "Create a simple consumer contract for an existing API and run a provider verification check against it.",
  },
};
