import type { QaLesson } from "../hundredDaysQaLessons";

export const phase8Lessons: Record<number, QaLesson> = {
  71: {
    intro: "Security is no longer just for specialized teams; it is a fundamental part of software quality. By shifting security left, Quality Engineers help identify vulnerabilities during design and development when they are easiest to fix.",
    sections: [
      {
        heading: "Threat Modelling",
        body: "Analyze your application to identify potential security threats before writing code. Think like an attacker to find weaknesses in architecture, data flow, and trust boundaries.",
        points: ["Identify assets and entry points", "Brainstorm what could go wrong", "Determine mitigations for each threat"]
      },
      {
        heading: "Shared Responsibility",
        body: "Security is a team effort. While security specialists provide tools and policy, QEs and developers ensure secure coding practices and automated checks are part of the daily workflow."
      },
      {
        heading: "DevSecOps Integration",
        body: "Automate security checks within your CI/CD pipeline to provide fast feedback. This includes static analysis, dependency scanning, and basic dynamic tests."
      }
    ],
    resources: [
      { label: "OWASP Threat Dragon", url: "https://owasp.org/projects/threat-dragon" },
      { label: "Snyk: What is DevSecOps?", url: "https://snyk.io/articles/devsecops/" }
    ],
    action: "Conduct a 30-minute threat modelling session for a new or existing feature in your application."
  },
  72: {
    intro: "The OWASP Top 10 is the standard awareness document for developers and web application security. Understanding these risks allows you to design tests that specifically target the most common vulnerabilities. The current edition is from 2025 and ranks misconfiguration second and software supply chain failures third.",
    sections: [
      {
        heading: "Injection Vulnerabilities",
        body: "Injection occurs when untrusted data is sent to an interpreter as part of a command or query. Test for SQL, NoSQL, and OS injection by providing unexpected input.",
        points: ["Use parameterized queries", "Sanitize all user inputs", "Test with special characters and long strings"]
      },
      {
        heading: "Broken Access Control",
        body: "Ensure users cannot act outside of their intended permissions. Test for IDOR (Insecure Direct Object References) by trying to access other users' data via URL manipulation."
      },
      {
        heading: "Security Misconfiguration",
        body: "Many breaches happen due to default passwords, open ports, or unnecessary services. Verify that production environments are hardened and follow the principle of least privilege."
      }
    ],
    resources: [
      { label: "OWASP Top 10 Project", url: "https://owasp.org/projects/top-ten" },
      { label: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" }
    ],
    action: "Pick one item from the OWASP Top 10 and verify if your application has protections against it."
  },
  73: {
    intro: "Dynamic Application Security Testing (DAST) inspects your application while it is running. Unlike static analysis, DAST finds vulnerabilities that only appear in a live environment, such as configuration errors or runtime issues.",
    sections: [
      {
        heading: "What is DAST?",
        body: "DAST tools interact with your running app, crawling pages and sending payloads to identify vulnerabilities like Cross-Site Scripting (XSS) or SQL injection.",
        points: ["Tests from the outside in", "Does not require source code access", "Finds runtime and environment issues"]
      },
      {
        heading: "Integrating ZAP",
        body: "ZAP (formerly OWASP ZAP) is a popular open-source DAST tool. You can automate 'baseline' scans in CI to catch common issues on every deployment."
      },
      {
        heading: "Triage and False Positives",
        body: "DAST tools often flag false positives. A QE's role is to triage these results, confirm real bugs, and tune the tool to reduce noise."
      }
    ],
    resources: [
      { label: "ZAP Home", url: "https://www.zaproxy.org" },
      { label: "GitLab: DAST Overview", url: "https://docs.gitlab.com/user/application_security/dast/" }
    ],
    action: "Run a ZAP baseline scan against a non-production instance of your application."
  },
  74: {
    intro: "Modern applications are built using thousands of third-party libraries and container images. Managing the security of these dependencies is critical to preventing supply chain attacks.",
    sections: [
      {
        heading: "SCA & SBOM",
        body: "Software Composition Analysis (SCA) tools scan manifests to identify known vulnerabilities in dependencies. A Software Bill of Materials (SBOM) tracks all components.",
        points: ["Scan package.json/Gemfile", "Generate SBOMs", "Automate dependency updates"]
      },
      {
        heading: "Container Security",
        body: "Check base images and configurations for vulnerabilities before deployment. Scan your Docker images for OS-level flaws and insecure settings."
      },
      {
        heading: "Vulnerability Triage",
        body: "Prioritize fixes based on reachability and exploitability. Not every CVE in a library is actually accessible in your application's context."
      }
    ],
    resources: [
      { label: "Snyk Vulnerability DB", url: "https://security.snyk.io" },
      { label: "Trivy Documentation", url: "https://trivy.dev/" }
    ],
    action: "Run 'npm audit' or a similar tool on your project and document any high-severity vulnerabilities."
  },
  75: {
    intro: "APIs are the backbone of modern apps but often have unique security risks. API-specific testing focuses on how data is exposed and how endpoints are authenticated and authorized.",
    sections: [
      {
        heading: "OWASP API Top 10",
        body: "This list highlights risks specific to APIs, such as Broken Object Level Authorization (BOLA) and Broken Object Property Level Authorization. The current edition is from 2023.",
        points: ["BOLA: accessing data via ID manipulation", "Broken Authentication", "Broken Object Property Level Authorization: exposing or accepting fields it should not"]
      },
      {
        heading: "JWT Security",
        body: "If your API uses JSON Web Tokens, verify they are signed correctly, have appropriate expiration, and cannot be tampered with."
      },
      {
        heading: "Rate Limiting and DoS",
        body: "Test that your API can handle high traffic and that rate limits prevent malicious actors from overwhelming your services."
      }
    ],
    resources: [
      { label: "OWASP API Security", url: "https://owasp.org/projects/api-security-project" },
      { label: "42Crunch API Security", url: "https://apisecurity.io" }
    ],
    action: "Test an API endpoint by changing a resource ID in the request to see if you can access data that doesn't belong to you."
  },
  76: {
    intro: "Data privacy and secret management are legal and ethical requirements. Quality Engineering includes ensuring that sensitive data is handled correctly and that credentials never leak into version control.",
    sections: [
      {
        heading: "Secret Scanning",
        body: "Use tools to scan your repositories for hardcoded API keys, passwords, and tokens. Prevention is better than rotation.",
        points: ["Prevent commits with secrets", "Scan history for leaked keys", "Use environment variables or secret managers"]
      },
      {
        heading: "Privacy & GDPR",
        body: "Ensure your application handles Personal Identifiable Information (PII) according to regulations like GDPR or CCPA. Check data retention and deletion flows."
      },
      {
        heading: "Data Masking",
        body: "Never use real production data in test environments. Use anonymized or synthetic data to protect user privacy during testing."
      }
    ],
    resources: [
      { label: "Gitleaks", url: "https://github.com/gitleaks/gitleaks" },
      { label: "GDPR.eu", url: "https://gdpr.eu" }
    ],
    action: "Run a secret scanning tool on your local repository to ensure no credentials have been accidentally committed."
  },
  77: {
    intro: "Accessibility (a11y) means ensuring your software is usable by everyone, including people with disabilities. It is a key aspect of software quality and, in many regions, a legal requirement.",
    sections: [
      {
        heading: "WCAG Principles",
        body: "The Web Content Accessibility Guidelines (WCAG) are built on four principles: Perceivable, Operable, Understandable, and Robust (POUR).",
        points: ["Perceivable: users can see or hear content", "Operable: users can navigate the UI", "Understandable: users can grasp the information"]
      },
      {
        heading: "Why A11y Matters",
        body: "Inclusive design improves the experience for all users, including those on mobile devices or slow connections, while expanding your potential market."
      },
      {
        heading: "Legal Compliance",
        body: "Understand the laws in your region (like ADA in the US or EAA in Europe) to ensure your company avoids legal risk."
      }
    ],
    resources: [
      { label: "W3C Accessibility Initiative", url: "https://www.w3.org/WAI/" },
      { label: "A11y Project", url: "https://www.a11yproject.com" }
    ],
    action: "Evaluate your homepage against the four POUR principles and note one area for improvement."
  },
  78: {
    intro: "Automated accessibility testing can catch up to 50% of common issues instantly. Integrating these checks into your dev flow ensures that accessibility regressions are caught before they reach users.",
    sections: [
      {
        heading: "Axe-core",
        body: "Axe is the industry-standard engine for accessibility testing. It can be run in the browser, in unit tests, or as part of E2E suites.",
        points: ["Checks color contrast", "Verifies ARIA attributes", "Ensures proper HTML structure"]
      },
      {
        heading: "CI Integration",
        body: "Run a11y checks in your CI/CD pipeline. If a change introduces a violation, the build should fail, just like any other test failure."
      },
      {
        heading: "Limits of Automation",
        body: "Automation cannot catch everything. It can tell you if an image has an 'alt' tag, but not if the description is actually helpful."
      }
    ],
    resources: [
      { label: "Deque University", url: "https://dequeuniversity.com" },
      { label: "axe-core GitHub", url: "https://github.com/dequelabs/axe-core" }
    ],
    action: "Install the Axe browser extension and run a scan on your application's most important page."
  },
  79: {
    intro: "Manual testing is essential for a11y because it captures the real user experience. Tools like screen readers and keyboard-only navigation reveal barriers that automated scans often miss.",
    sections: [
      {
        heading: "Keyboard Navigation",
        body: "Can you use every feature of your site without a mouse? Check for focus indicators and logical tab order.",
        points: ["Use Tab to move forward", "Use Shift+Tab to move back", "Use Enter/Space to activate elements"]
      },
      {
        heading: "Screen Readers",
        body: "Test how your site sounds to someone who cannot see it. Use tools like NVDA (Windows) or VoiceOver (macOS) to navigate key flows."
      },
      {
        heading: "Visual Contrast & Zoom",
        body: "Ensure text is readable against its background and that the layout doesn't break when users zoom in to 200% or 400%."
      }
    ],
    resources: [
      { label: "WebAIM: Keyboard Testing", url: "https://webaim.org/techniques/keyboard/" },
      { label: "VoiceOver Guide", url: "https://www.apple.com/accessibility/features/?vision" }
    ],
    action: "Try to complete a core user journey in your app (like checking out or signing up) using only your keyboard."
  },
  80: {
    intro: "Phase 8 combined security and accessibility, two pillars of inclusive and reliable software. Reviewing these together helps you build a more robust quality strategy that protects and serves all users.",
    sections: [
      {
        heading: "Audit Checklist",
        body: "Create a repeatable audit process for new features that includes both security threat modelling and accessibility checks.",
        points: ["DAST and SCA results", "Automated a11y score", "Manual keyboard walkthrough", "Secret scan status"]
      },
      {
        heading: "Remediation Plan",
        body: "Don't just find issues — fix them. Prioritize security vulnerabilities by severity and a11y issues by their impact on user success."
      },
      {
        heading: "What's next",
        body: "Phase 9 explores the cutting edge: AI in Testing. We will look at how Generative AI and LLMs are changing how we write, execute, and analyze tests."
      }
    ],
    resources: [
      { label: "OWASP ASVS", url: "https://asvs.owasp.org/" },
      { label: "W3C ATAG", url: "https://www.w3.org/WAI/standards-guidelines/atag/" }
    ],
    action: "Compile your findings from this phase into a lightweight Security and Accessibility report for your team."
  }
};
