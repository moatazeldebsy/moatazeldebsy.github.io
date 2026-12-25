import type { QaLesson } from "../hundredDaysQaLessons";

export const phase6Lessons: Record<number, QaLesson> = {
  51: {
    intro: "Mobile testing is fundamentally different from web testing. You must account for device fragmentation, varying OS versions, unstable networks, and limited hardware resources.",
    sections: [
      {
        heading: "The Fragmentation Challenge",
        body: "Unlike the web where a few browsers dominate, mobile has thousands of device-OS combinations.",
        points: ["OS Versions (iOS vs. Android)", "Screen sizes and resolutions", "Hardware capabilities (CPU, RAM, Sensors)"]
      },
      {
        heading: "Mobile Specific Risks",
        body: "Mobile apps face unique challenges like battery drain, interrupt handling (calls, notifications), and network switching (Wi-Fi to 5G)."
      },
      {
        heading: "The Mobile Pyramid",
        body: "Focus on unit tests for logic, then native UI tests, and finally a small set of E2E tests on real devices."
      }
    ],
    resources: [
      { label: "Google Android Testing Guide", url: "https://developer.android.com/training/testing" },
      { label: "Apple iOS Testing Documentation", url: "https://developer.apple.com/documentation/xctest" }
    ],
    action: "Check your analytics for the top 5 device/OS combinations used by your users. Are they covered in your test plan?"
  },
  52: {
    intro: "Appium is the industry standard for cross-platform mobile automation. It allows you to write tests once and run them on both iOS and Android using the WebDriver protocol.",
    sections: [
      {
        heading: "Appium Architecture",
        body: "Appium acts as a server that translates your test commands into native automation frameworks (XCUITest for iOS, UIAutomator2 for Android).",
        points: ["Desired Capabilities: configuring the session", "Appium Inspector: finding element locators", "Drivers: platform-specific implementations"]
      },
      {
        heading: "Writing Resilient Tests",
        body: "Mobile elements are often slower to load than web elements. Use explicit waits and avoid relying on fragile XPaths."
      },
      {
        heading: "Appium Inspector",
        body: "Use the Inspector tool to visualize the app's hierarchy and identify the best ways to interact with elements."
      }
    ],
    resources: [
      { label: "Appium Documentation", url: "https://appium.io/" },
      { label: "Appium Introduction", url: "https://appium.io/docs/en/latest/intro/" }
    ],
    action: "Install Appium Inspector and use it to inspect the element tree of any app installed on your phone or emulator."
  },
  53: {
    intro: "For the fastest and most reliable mobile tests, native frameworks are the way to go. Espresso (Android) and XCUITest (iOS) are built into the development environment.",
    sections: [
      {
        heading: "Espresso for Android",
        body: "Espresso is fast because it synchronises with the UI thread, meaning it knows exactly when the app is idle and ready for the next command.",
        points: ["ViewMatchers: find elements", "ViewActions: interact with elements", "ViewAssertions: check results"]
      },
      {
        heading: "XCUITest for iOS",
        body: "XCUITest is Apple's native framework. It is tightly integrated with Xcode and supports both Swift and Objective-C.",
        points: ["XCUIApplication: the app instance", "XCUIElement: the UI components", "XCTContext: activity logging"]
      },
      {
        heading: "Idling Resources",
        body: "Use idling resources to tell the framework to wait for background tasks, like network calls, to finish before continuing."
      }
    ],
    resources: [
      { label: "Espresso Documentation", url: "https://developer.android.com/training/testing/espresso" },
      { label: "XCUITest Guide", url: "https://developer.apple.com/library/archive/documentation/DeveloperTools/Conceptual/testing_with_xcode/chapters/09-ui_testing.html" }
    ],
    action: "If you have an Android project, add a simple Espresso test that clicks a button and verifies a label change."
  },
  54: {
    intro: "Modern mobile development needs modern testing tools. Maestro and Detox offer developer-friendly, low-flake alternatives to traditional automation frameworks.",
    sections: [
      {
        heading: "Maestro: The YAML Way",
        body: "Maestro allows you to define mobile flows in simple YAML files, making tests easy to read and write even for non-developers.",
        points: ["Simple syntax: 'tap on', 'input text'", "Low flakiness: built-in tolerance for timing issues", "No coding required for basic flows"]
      },
      {
        heading: "Detox: Gray Box Testing",
        body: "Detox is a popular choice for React Native apps. It runs as a 'gray box' tool, meaning it can see and interact with the app's internal state.",
        points: ["Synchronisation: avoids the need for manual sleeps", "React Native optimized", "Fast execution"]
      },
      {
        heading: "Choosing Between Them",
        body: "Use Maestro for simple, fast E2E flows. Use Detox for deep integration testing in React Native apps."
      }
    ],
    resources: [
      { label: "Maestro Documentation", url: "https://maestro.mobile.dev/" },
      { label: "Detox Documentation", url: "https://wix.github.io/Detox/" }
    ],
    action: "Write a 5-line Maestro flow to open your app, tap a button, and assert that a piece of text is visible."
  },
  55: {
    intro: "Testing on emulators is great for development, but 'real' bugs often only appear on real hardware. Device farms provide access to hundreds of real devices in the cloud.",
    sections: [
      {
        heading: "Real vs. Virtual Devices",
        body: "Emulators are fast and free, but real devices have real sensors, real batteries, and real thermal throttling.",
        points: ["Emulators: Good for logic and UI layout", "Real Devices: Essential for performance and reliability", "Cloud Farms: Scale without the cost of a physical lab"]
      },
      {
        heading: "Parallel Execution",
        body: "Device farms allow you to run your suite across 20 different devices simultaneously, cutting your test time from hours to minutes."
      },
      {
        heading: "Common Providers",
        body: "Firebase Test Lab, BrowserStack, and AWS Device Farm are the leaders in the space, each offering slightly different features and device selections."
      }
    ],
    resources: [
      { label: "Firebase Test Lab", url: "https://firebase.google.com/docs/test-lab" },
      { label: "BrowserStack Mobile", url: "https://www.browserstack.com/mobile-app-testing" }
    ],
    action: "Sign up for a free trial of a device farm and run a simple smoke test on a device you don't personally own."
  },
  56: {
    intro: "Mobile CI/CD is more complex than web CI/CD because of build signing, binary distribution, and the app store review process. Automating these steps is critical for a fast release cycle.",
    sections: [
      {
        heading: "Fastlane: The Swiss Army Knife",
        body: "Fastlane automates the most tedious parts of mobile deployment, like generating screenshots and submitting to the stores.",
        points: ["Gym: build the app", "Match: manage certificates", "Deliver: upload to the App Store"]
      },
      {
        heading: "Binary Signing",
        body: "Security certificates and provisioning profiles are a common source of build failures. Automate their management to keep the pipeline green."
      },
      {
        heading: "Mobile-Specific CI Tools",
        body: "Tools like Bitrise and AppCenter are purpose-built for mobile, offering pre-configured workflows for building and testing apps."
      }
    ],
    resources: [
      { label: "Fastlane Documentation", url: "https://docs.fastlane.tools/" },
      { label: "Bitrise Documentation", url: "https://devcenter.bitrise.io/" }
    ],
    action: "Research how your team currently manages iOS certificates. Is it manual or automated via a tool like Fastlane Match?"
  },
  57: {
    intro: "A mobile app that is slow or drains the battery will be uninstalled. Performance testing for mobile goes beyond 'how fast' to 'how efficient'.",
    sections: [
      {
        heading: "Key Metrics",
        body: "Monitor the 'Big Four' of mobile performance.",
        points: ["Startup Time: how long to become interactive", "Memory Usage: avoiding OOM (Out of Memory) crashes", "Jank: dropped frames that cause stuttering", "Battery Impact: power consumption during use"]
      },
      {
        heading: "Profiling Tools",
        body: "Use Android Studio Profiler and Xcode Instruments to find memory leaks and CPU bottlenecks during development."
      },
      {
        heading: "Network Throttling",
        body: "Test your app on 'Slow 3G' or high-latency networks to see how it handles poor connectivity."
      }
    ],
    resources: [
      { label: "Android Profiler Guide", url: "https://developer.android.com/studio/profile" },
      { label: "Improving Your App's Performance (Apple)", url: "https://developer.apple.com/documentation/xcode/improving-your-app-s-performance" }
    ],
    action: "Use a performance profiler to measure your app's startup time. Can you identify one thing that is slowing it down?"
  },
  58: {
    intro: "You can't fix a mobile bug as quickly as a web bug. Beta testing and staged rollouts allow you to catch issues with a small group of users before a full release.",
    sections: [
      {
        heading: "Beta Distribution",
        body: "Tools like TestFlight (iOS) and Google Play Beta Testing allow you to invite users to try your app before it is live.",
        points: ["Internal Testers: your own team", "External Testers: a larger group of real users", "Feedback Loops: built-in crash and bug reporting"]
      },
      {
        heading: "Staged Rollouts",
        body: "Release to 1%, then 10%, then 50% of your users. Monitor crash rates at each step and 'halt' the rollout if you see a spike."
      },
      {
        heading: "Crash Reporting",
        body: "Firebase Crashlytics and Sentry are essential for seeing the bugs that your automated tests missed in the wild."
      }
    ],
    resources: [
      { label: "Firebase Crashlytics", url: "https://firebase.google.com/docs/crashlytics" },
      { label: "Apple TestFlight Guide", url: "https://developer.apple.com/testflight/" }
    ],
    action: "Check your crash reporting dashboard. What is your 'crash-free session' percentage for the latest release?"
  },
  59: {
    intro: "Mobile DevOps is the intersection of mobile engineering and DevOps practices. It's about building a culture where mobile releases are predictable, automated, and high-quality.",
    sections: [
      {
        heading: "The Release Train",
        body: "Establish a regular release cadence (e.g., every two weeks) so that teams know exactly when their features need to be ready.",
        points: ["Feature flags for mobile", "Decoupling release from deployment", "Automated regression suites"]
      },
      {
        heading: "Mobile DevOps Metrics",
        body: "Track metrics like 'Time to Store', 'Update Adoption Rate', and 'Review Score' to measure the health of your mobile practice."
      },
      {
        heading: "Shared Ownership",
        body: "Ensure that mobile developers, QEs, and Ops all work together on the delivery pipeline, not in silos."
      }
    ],
    resources: [
      { label: "Mobile DevOps Playbook", url: "https://www.bitrise.io/mobile-devops" },
      { label: "Google Play Console Documentation", url: "https://support.google.com/googleplay/android-developer/" }
    ],
    action: "Identify the biggest bottleneck in your current mobile release process. Is it manual testing, signing, or store review?"
  },
  60: {
    intro: "Phase 6 wrapped up with a deep dive into the mobile world. Now it is time to design a mobile pipeline that brings all these pieces together.",
    sections: [
      {
        heading: "Phase 6 Recap",
        body: "Key mobile testing concepts.",
        points: ["Mobile testing requires a focus on fragmentation and resources", "Native frameworks (Espresso/XCUITest) offer the best speed", "Maestro and Detox are great for modern E2E flows", "Real device farms are essential for confidence", "Release trains and staged rollouts manage mobile risk"]
      },
      {
        heading: "Mobile Pipeline Design",
        body: "A great mobile pipeline automates the build, runs fast tests on emulators, deep tests on real devices, and handles the distribution to beta users."
      },
      {
        heading: "What's next",
        body: "Phase 7 moves into Performance & Reliability — learning how to ensure your systems can handle the load and remain stable under pressure."
      }
    ],
    resources: [
      { label: "Fastlane Examples", url: "https://github.com/fastlane/examples" },
      { label: "Microsoft App Center Documentation", url: "https://learn.microsoft.com/en-us/appcenter/" }
    ],
    action: "Draw an ideal mobile CI/CD pipeline for your app, from 'git push' to 'App Store Release'."
  }
};
