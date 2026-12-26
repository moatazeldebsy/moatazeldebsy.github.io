import { free } from "../freeResources";
import { extra, type LessonExtra } from "../lessonExtra";

/** Templates, examples and free resources for days 1-50 of the Quality track. */
export const extras: Record<number, LessonExtra> = {
  1: extra("Example: who does what for quality", "Fill in this table with your team. An empty line, or a line with only one name on it, shows you where to start.", "example", `Activity                     Today           Should be
Ask "what could go wrong?"   nobody          whole team, before coding
Write unit tests             developers      developers
Test new features by hand    QA, at the end  developer + QA, together
Look at errors in production operations      whole team, every week
Improve test tools           QA, if time     QE, with time in the plan`, [free.roadmapQa, free.sweTesting]),
  2: extra("Example: what one bug really cost", "Take a real bug and add up the hours of everyone involved. The numbers below are invented, but the list of people is typical.", "example", `BUG: Discount applied twice, found by customers

Support answers 25 customers       5 h
Developer finds and fixes it       6 h
Review and testing                 2 h
Extra release                      1 h
Finance corrects invoices          4 h
Total                             18 h, plus refunds and annoyed customers

Found in a 15-minute talk about the requirement: about 1 h`, [free.qualityCost, free.reportBugs]),
  3: extra("Cheat sheet: which question belongs on which level?", "Choose the lowest level that can answer the question. It's faster, and a failure tells you more precisely where to look.", "example", `Question                                         Level
Is the discount calculated correctly?            Unit
Does the query return the right orders?          Integration, real database
Does our service still understand their answer?  Contract
Does the form show an error for a bad email?     Component
Can a customer buy something from start to end?  End to end (few of these)
Does it look right on a phone?                   Visual check`, [free.sweTesting, free.noMoreE2e]),
  4: extra("Template: your testing map", "Go through the list for one product. For each gap, decide on purpose if you accept the risk.", "template", `Type              Do we do it?   How often?   Who?    Biggest gap
Smoke             ____           ____         ____    ____
Regression        ____           ____         ____    ____
Exploratory       ____           ____         ____    ____
Performance       ____           ____         ____    ____
Security          ____           ____         ____    ____
Accessibility     ____           ____         ____    ____
Recovery/backup   ____           ____         ____    ____`, [free.istqb, free.webTesting]),
  5: extra("Example: a risk table", "Multiply impact by likelihood, sort by the result and compare it with the tests you have. The last column usually starts the best discussion. The numbers are invented.", "example", `Journey           Impact  Likelihood  Score  Tests today
Pay by card       5       4           20     2 old browser tests   <- gap
Sign up           4       3           12     good
Search            3       4           12     none                  <- gap
Export a report   2       3            6     34 tests              <- too many?
Change avatar     1       2            2     none, fine`, [free.htsm, free.sweLarger]),
  6: extra("Template: a charter and your notes", "One charter fits into 60 to 90 minutes. Write notes while you test, because you'll forget most of it an hour later.", "template", `CHARTER   Explore ______ (area)
          with ______ (data, tools, role)
          to discover ______ (kind of problem)

Example:  Explore changing the delivery address
          with two open browser tabs
          to discover problems with old data

Time      Start ____  End ____
Notes     What I tried, what surprised me
Bugs      ____
Questions ____
Next      What would I explore with another hour?`, [free.sbtm, free.exploratory, free.naughty]),
  7: extra("Example: a bug report that gets fixed", "Everything needed to reproduce it is there, and there are facts instead of guesses.", "example", `TITLE     Checkout: total ignores the voucher after changing the country

Steps     1. Put article 4711 (49.90 EUR) in the basket
          2. Enter the voucher TEST10
          3. Change the country from Germany to France
Expected  44.91 EUR plus shipping
Actual    49.90 EUR plus shipping, voucher still shown as "active"
How often 5 of 5 times
Where     Test environment, version 2.14.0, Chrome and Firefox
Not with  Changing the country before entering the voucher
Impact    Customers pay too much. Support has two complaints
Attached  Screen recording, request ID 7f3a-22`, [free.reportBugs, free.owaspLogging]),
  8: extra("Template: 15 minutes with the Three Amigos", "Do this before anybody starts to code. If you still have many open questions at the end, the story isn't ready.", "checklist", `[ ] Who needs it, and what for? (1 minute)
[ ] One example where everything goes well
[ ] Two examples where something goes wrong
[ ] What are we NOT building?
[ ] How will we test it, and what do we need for that?
[ ] How do we notice problems after the release?

DEFINITION OF DONE
[ ] Reviewed    [ ] Tests written and green    [ ] Works on a phone
[ ] Keyboard and screen reader checked         [ ] Errors are logged
[ ] Behind a flag or easy to undo              [ ] Release note written`, [free.exampleMapping, free.workingAgreements]),
  9: extra("Template: your T-shape", "Rate yourself from 0 (never done) to 4 (I teach others). Then choose one skill to raise by one step in the next 100 days.", "template", `Skill                         Today  Goal  How I'll practise
Exploratory testing           ____   ____  ____
Test design                   ____   ____  ____
UI automation                 ____   ____  ____
API and contract tests        ____   ____  ____
Pipelines and containers      ____   ____  ____
Performance                   ____   ____  ____
Security                      ____   ____  ____
Accessibility                 ____   ____  ____
Data and observability        ____   ____  ____
Coaching and communication    ____   ____  ____`, [free.roadmapQa, free.tau]),
  10: extra("Template: quality maturity check", "Everybody rates alone first. Then talk about the lines where your numbers are furthest apart.", "template", `1 = hardly ever, 5 = always                         Me   Team
We talk about risks before we build                 ___  ___
Developers write and look after tests               ___  ___
We trust a green pipeline                           ___  ___
We get test results in under 15 minutes             ___  ___
We notice problems before our customers do          ___  ___
We learn from each serious bug                      ___  ___
Everyone feels responsible for quality              ___  ___

Our three goals for 90 days: 1. ____  2. ____  3. ____`, [free.healthMonitor, free.doraTests]),
  11: extra("Template: a test strategy on one page", "If it's longer, nobody will read it. The most valuable line is the one about what you won't test.", "template", `TEST STRATEGY:                              Version, date, owner

Product and users     What must never break?
Top 3 risks           1. ____  2. ____  3. ____
How we cover them     Risk -> level -> tool -> who
What we don't test    And why we accept that
Environments, data    ____
When tests run        Commit: ____  Merge: ____  Night: ____
We may release when   ____
We watch in production ____
Looking at this again ____`, [free.htsm, free.msPlaybook]),
  12: extra("Example: boundaries as a test table", "Rule: people from 18 to 64 pay the full price, everybody else gets a discount. Test one value from each group and both sides of every border.", "typescript", `import assert from "node:assert/strict";

function price(age: number) {
  if (!Number.isInteger(age) || age < 0 || age > 120) throw new RangeError("Invalid age");
  return age < 18 || age > 64 ? 5 : 10;
}

const cases = [
  [0, 5], [17, 5],     // group 1: children, upper border
  [18, 10], [64, 10],  // group 2: adults, both borders
  [65, 5], [120, 5],   // group 3: seniors, both borders
];
for (const [age, expected] of cases) assert.equal(price(age), expected, \`age \${age}\`);
for (const age of [-1, 121, 17.5, NaN]) assert.throws(() => price(age), RangeError);

console.log("All borders are fine");`, [free.istqb, free.naughty]),
  13: extra("Example: a decision table", "Three yes-or-no conditions give eight combinations. The table shows gaps that nobody notices in running text.", "example", `RULE: When is shipping free?

                     1    2    3    4    5    6    7    8
Order over 50 EUR    Y    Y    Y    Y    N    N    N    N
Premium customer     Y    Y    N    N    Y    Y    N    N
Bulky article        Y    N    Y    N    Y    N    Y    N
-----------------------------------------------------------
Free shipping        ?    Y    N    Y    ?    Y    N    N

Columns 1 and 5: nobody knows what happens to premium customers with
bulky articles. Ask now, and not after the release.`, [free.istqb, free.webTesting]),
  14: extra("Example: from an example map to a scenario", "Collect rules, examples and questions first. Only then write scenarios, and describe what the user wants and not which button they click.", "gherkin", `# RULE      A voucher can be used only once
# EXAMPLE   Kim uses it twice -> second time refused
# QUESTION  What happens after a refund? (Ask Dana)

Feature: Vouchers

  Rule: A voucher can be used only once

    Example: The second attempt is refused
      Given Kim has already used the voucher "TEST10"
      When Kim enters the voucher "TEST10" again
      Then the price stays the same
      And Kim sees "This voucher has already been used"`, [free.exampleMapping, free.gherkin]),
  15: extra("Example: a small builder for test data", "Each test names only what matters for it. Unique values make sure that tests don't disturb each other when they run at the same time.", "typescript", `import { randomUUID } from "node:crypto";

type Customer = { id: string; email: string; country: string; premium: boolean };

const aCustomer = (changes: Partial<Customer> = {}): Customer => {
  const id = randomUUID();
  return { id, email: \`test-\${id}@example.com\`, country: "DE", premium: false, ...changes };
};

// The reader sees at once: this test is about premium customers
const premium = aCustomer({ premium: true });
const other = aCustomer();
console.log(premium.premium, premium.email !== other.email); // true true`, [free.doraTestData, free.naughty, free.falsehoods]),
  16: extra("Template: how different are your environments?", "Every difference can hide a bug. You don't have to remove all of them, but you should know them. The numbers are invented.", "example", `                  Test             Production       Can it hide a bug?
Database version  PostgreSQL 15    PostgreSQL 17    yes  <- fix first
Amount of data    2,000 orders     8 million        yes, slow queries
Servers           1                4                yes, sessions
Payment           fake             real             yes, timeouts
Feature flags     all on           some on          yes, untested mix
Certificates      self-signed      real             a little
Who may change it anyone           pipeline only    yes, manual changes`, [free.twelveFactor, free.testcontainers]),
  17: extra("Template: a test case people will still understand in a year", "Write down only what a colleague needs. Delete test cases nobody has used for six months.", "template", `ID, title     CHK-12  Voucher is removed when it has expired
Why           Risk 1 in the test strategy (wrong price)
Before        A customer with an article in the basket
Steps         1. ____  2. ____
Expected      ____
Automated?    Yes, checkout.spec.ts / No, because ____
Owner         ____        Last looked at: ____`, [free.istqb, free.msPlaybook]),
  18: extra("Checklist: questions for a new requirement", "Take these to the refinement. Ten minutes here often save a week later.", "checklist", `[ ] What happens with nothing, one, and very many?
[ ] What if the user clicks twice or goes back?
[ ] What if two people do it at the same time?
[ ] What if the other system is slow or doesn't answer?
[ ] Who is allowed to do this? Who isn't?
[ ] What happens to data that already exists?
[ ] Which languages, currencies and time zones?
[ ] How do we know that it works in production?
[ ] How do we test it without waiting for another team?
[ ] What's the simplest version that already helps?`, [free.falsehoods, free.doraTests]),
  19: extra("Example: a release plan with a flag", "Decide before the release which number makes you switch it off. In the middle of a problem, you won't have the calm for it. The limits are only examples, so agree on your own.", "example", `FEATURE: New search                         Flag: new-search

Step  Who sees it      For how long  Continue if
1     Our own team     2 days        no errors, search feels right
2     1% of users      1 day         error rate under 0.5%
3     10%              2 days        orders per search not lower
4     50%              2 days        same
5     Everyone         14 days       then delete the flag and the old code

SWITCH OFF AT ONCE IF  error rate over 1% for 5 minutes
WHO MAY DO IT          everyone on call, without asking`, [free.qaInProd, free.toggles, free.openFeature]),
  20: extra("Checklist: is your strategy ready?", "Give your page to somebody from development and to somebody from product. Can they answer these questions without your help?", "checklist", `[ ] What are the three biggest risks?
[ ] Which test catches each of them?
[ ] What are we deliberately not testing?
[ ] Who writes and looks after which tests?
[ ] How long do I wait for a result?
[ ] When may we release, and who decides?
[ ] What do we do about a flaky test?
[ ] When will we look at this page again?`, [free.htsm, free.sweLarger]),
  21: extra("Template: compare tools with your own app", "Build the same three tests with each tool: a sign-in, a table with much data and something that annoys you today. Weight what matters to you.", "template", `                              Weight  Tool A  Tool B
Our browsers and devices      ____    ____    ____
Runs stable 20 times in a row ____    ____    ____
Easy to find out why it failed ____   ____    ____
Speed in the pipeline         ____    ____    ____
Language the team knows       ____    ____    ____
Costs after one year          ____    ____    ____
Active project, good docs     ____    ____    ____
Weight x points                       ____    ____`, [free.theInternet, free.tau]),
  22: extra("Example: your first complete test", "This test runs against a public practice page. Save it as login.spec.ts and start it with npx playwright test --ui.", "typescript", `import { expect, test } from "@playwright/test";

test.describe("Sign in", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/login");
  });

  test("works with the right password", async ({ page }) => {
    await page.getByLabel("Username").fill("tomsmith");
    await page.getByLabel("Password").fill("SuperSecretPassword!");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.getByRole("heading", { name: "Secure Area", exact: true })).toBeVisible();
  });

  test("explains what is wrong", async ({ page }) => {
    await page.getByLabel("Username").fill("tomsmith");
    await page.getByLabel("Password").fill("wrong");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.getByText("Your password is invalid!")).toBeVisible();
  });
});`, [free.pwBest, free.theInternet]),
  23: extra("Example: what does the user see when the server fails?", "You don't need a broken server for this. The test answers the request itself. Change the address and the texts to match your app.", "javascript", `describe("Order list", () => {
  it("shows a helpful message and tries again", () => {
    cy.intercept("GET", "/api/orders", { statusCode: 500 }).as("broken");
    cy.visit("/orders");
    cy.wait("@broken");
    cy.contains("We can't load your orders right now").should("be.visible");

    cy.intercept("GET", "/api/orders", { body: [{ id: 1, name: "Blue lamp" }] }).as("ok");
    cy.contains("button", "Try again").click();
    cy.wait("@ok");
    cy.contains("Blue lamp").should("be.visible");
  });
});`, [free.cyBest, free.cyLearn]),
  24: extra("Example: the sign-in as a page object", "The page object knows how the page works. The test says what should happen. Checks stay in the test.", "typescript", `import { expect, test, type Page } from "@playwright/test";

class LoginPage {
  constructor(private readonly page: Page) {}

  open() {
    return this.page.goto("https://the-internet.herokuapp.com/login");
  }

  async signIn(name: string, password: string) {
    await this.page.getByLabel("Username").fill(name);
    await this.page.getByLabel("Password").fill(password);
    await this.page.getByRole("button", { name: "Login" }).click();
  }
}

test("a known user reaches the secure area", async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.signIn("tomsmith", "SuperSecretPassword!");
  await expect(page).toHaveURL(/secure/);
});`, [free.pwPom, free.pwFixtures]),
  25: extra("Cheat sheet: better locators", "Go from top to bottom and take the first one that works. If none of the first three does, the page may have an accessibility problem too.", "typescript", `import type { Page } from "@playwright/test";

export const examples = (page: Page) => [
  // 1. What the user sees and what a screen reader reads out
  page.getByRole("button", { name: "Save" }),
  page.getByLabel("Email"),
  page.getByText("Your order is on its way"),

  // 2. Inside a certain area
  page.getByRole("listitem").filter({ hasText: "Blue lamp" }).getByRole("button", { name: "Remove" }),

  // 3. A fixed test ID, if there is no good text
  page.getByTestId("price-total"),

  // Avoid: breaks with every change of the design
  page.locator("div.css-1x7k > div:nth-child(3) > button"),
];`, [free.tlPrinciples, free.pwBest]),
  26: extra("Example: a list for flaky tests", "A test in quarantine needs an owner and a date. Otherwise it's only a slower way to delete it. The numbers are invented.", "example", `Test                  Fails   Cause              Owner  Fix or delete by
checkout: voucher     6%      shared test user   Kim    12 May
search: many results  2%      fixed wait 2 s     Alex   9 May
upload: large file    11%     server too small   Sam    delete, 1 May

FIND THE CAUSE
[ ] Does it fail when it runs alone? 50 times in a row?
      npx playwright test voucher.spec.ts --repeat-each=50
[ ] Does it fail only together with others? -> shared data
[ ] Does it fail only in the pipeline? -> speed, time zone, browser
[ ] Is there a fixed waiting time in it? -> wait for a result instead`, [free.nonDeterminism, free.pwRetries]),
  27: extra("Example: a picture test that isn't annoying", "Fix or cover everything that changes by itself. Create and compare the pictures in the same container, because fonts look different on every system.", "typescript", `import { expect, test } from "@playwright/test";

test("the price page looks the same", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-01-15T10:00:00Z")); // no moving dates
  await page.route("**/ads/**", (route) => route.abort()); // no advertising

  await page.goto("/prices");
  await expect(page.getByRole("heading", { name: "Prices" })).toBeVisible();

  await expect(page).toHaveScreenshot("prices.png", {
    fullPage: true,
    animations: "disabled",
    mask: [page.getByTestId("visitor-counter")],
    maxDiffPixelRatio: 0.01,
  });
});`, [free.pwVisual, free.webDesign]),
  28: extra("Example: four machines at the same time", "Every machine runs a quarter of the tests. A last job puts the reports together.", "yaml", `name: e2e
on: pull_request

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: lts/*, cache: npm }
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --shard=\${{ matrix.shard }}/4 --reporter=blob
      - uses: actions/upload-artifact@v7
        if: \${{ !cancelled() }}
        with:
          name: blob-report-\${{ matrix.shard }}
          path: blob-report

  report:
    needs: test
    if: \${{ !cancelled() }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/download-artifact@v8
        with: { path: reports, pattern: blob-report-*, merge-multiple: true }
      - run: npx playwright merge-reports --reporter=html ./reports`, [free.pwSharding, free.pwCi]),
  29: extra("Example: browsers and devices in one place", "Run everything in one browser for each change, and the full list every night. Look at your own visitor statistics before you choose.", "typescript", `import { defineConfig, devices } from "@playwright/test";

const everyNight = process.env.FULL_MATRIX === "true";

export default defineConfig({
  use: { baseURL: process.env.BASE_URL ?? "http://localhost:3000" },
  projects: [
    { name: "chrome", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] }, grep: /@important/ },
    ...(everyNight
      ? [
          { name: "firefox", use: { ...devices["Desktop Firefox"] } },
          { name: "safari", use: { ...devices["Desktop Safari"] } },
          { name: "iphone", use: { ...devices["iPhone 15"] } },
        ]
      : []),
  ],
});`, [free.webDesign, free.pwCi]),
  30: extra("Checklist: is your framework ready for others?", "Ask a colleague who has never seen it to write a new test. Time them, and write down each question.", "checklist", `[ ] Starts with one command after cloning
[ ] README: first test in under 30 minutes
[ ] Each test creates its own data and can run alone
[ ] Runs in parallel, also five times in a row
[ ] No fixed waiting times, no passwords in the code
[ ] A failure shows a picture, a trace and a clear message
[ ] Test names say what is broken, without opening the code
[ ] Runs for every pull request in under 10 minutes
[ ] Somebody is responsible for it`, [free.pwBest, free.selfTesting]),
  31: extra("Checklist: test one endpoint thoroughly", "Practise with the public Restful Booker API. It contains mistakes on purpose, so you'll find something.", "checklist", `POST /booking

[ ] Valid request: right status, right content, really saved?
[ ] Mandatory field missing: 400 and a clear message
[ ] Wrong type: text instead of a number
[ ] Borders: empty, very long, negative, date in the past
[ ] Special characters: Müller, O'Brien, emoji
[ ] Without signing in: 401. With the wrong role: 403
[ ] The same request twice: one booking or two?
[ ] The answer contains no secrets and no foreign data
[ ] How fast is it?`, [free.booker, free.httpStatus, free.bruno]),
  32: extra("Example: a complete API test", "It checks the status, the content and the structure. You can run it at once against a free practice API.", "typescript", `import { expect, test } from "@playwright/test";

const api = "https://jsonplaceholder.typicode.com";

test("a new post is created", async ({ request }) => {
  const post = { title: "Hello", body: "A short text", userId: 1 };
  const response = await request.post(\`\${api}/posts\`, { data: post });

  expect(response.status()).toBe(201);
  expect(response.headers()["content-type"]).toContain("application/json");
  expect(await response.json()).toEqual({ ...post, id: expect.any(Number) });
});

test("an unknown post is reported as not found", async ({ request }) => {
  const response = await request.get(\`\${api}/posts/999999\`);
  expect(response.status()).toBe(404);
});`, [free.jsonPlaceholder, free.booker, free.httpStatus]),
  33: extra("Example: GraphQL answers 200 even with errors", "So always check the errors field as well. The test uses a free public API with countries.", "typescript", `import { expect, test, type APIRequestContext } from "@playwright/test";

const ask = async (request: APIRequestContext, query: string, variables = {}) => {
  const response = await request.post("https://countries.trevorblades.com/graphql", { data: { query, variables } });
  return response.json();
};

test("a country has its languages", async ({ request }) => {
  const query = "query ($code: ID!) { country(code: $code) { name languages { name } } }";
  const { data, errors } = await ask(request, query, { code: "CH" });

  expect(errors).toBeUndefined();
  expect(data.country.name).toBe("Switzerland");
  expect(data.country.languages.map((l: { name: string }) => l.name)).toContain("Italian");
});

test("an unknown field is an error", async ({ request }) => {
  const { errors } = await ask(request, "{ countries { doesNotExist } }");
  expect(errors[0].message).toContain("doesNotExist");
});`, [free.jsonPlaceholder, free.bruno]),
  34: extra("Example: let the description find the bugs", "Schemathesis reads your OpenAPI file and invents hundreds of requests, also strange ones. Use it only on a test system that belongs to you.", "bash", `# Try it without installing anything permanently
uvx schemathesis run http://localhost:3000/openapi.json --max-examples 50

# With sign-in, and a report for the pipeline
uvx schemathesis run http://localhost:3000/openapi.json \\
  --header "Authorization: Bearer $TEST_TOKEN" \\
  --report junit

# Typical findings
#   500 for a very long name          -> check missing
#   204, but only 200 is described    -> description is outdated
#   Field "price" is text sometimes   -> real bug`, [free.openapiLearn, free.aip]),
  35: extra("Example: a consumer test with Pact", "The web shop writes down what it needs from the order service: only two fields and their types. Everything else may change.", "typescript", `import { MatchersV3, PactV4 } from "@pact-foundation/pact";
import { expect, it } from "vitest";

const { integer, string } = MatchersV3;
const pact = new PactV4({ consumer: "web-shop", provider: "order-service" });

// The code in our shop that we really use
const loadOrder = async (baseUrl: string, id: number) => (await fetch(\`\${baseUrl}/orders/\${id}\`)).json();

it("can read an order", () =>
  pact
    .addInteraction()
    .given("order 42 exists")
    .uponReceiving("a request for order 42")
    .withRequest("GET", "/orders/42")
    .willRespondWith(200, (response) => { response.jsonBody({ id: integer(42), status: string("shipped") }); })
    .executeTest(async (server) => {
      expect((await loadOrder(server.url, 42)).status).toBe("shipped");
    }));`, [free.pactHow, free.contractTest]),
  36: extra("Example: ask before you deploy", "These commands belong in the pipeline of every service. The last one is often forgotten, and without it, the broker doesn't know what's running where.", "bash", `# 1. After the consumer tests: publish the contract
pact-broker publish ./pacts \\
  --consumer-app-version "$GIT_COMMIT" --branch "$GIT_BRANCH"

# 2. Before each deployment: does it fit what's in production?
pact-broker can-i-deploy \\
  --pacticipant web-shop --version "$GIT_COMMIT" \\
  --to-environment production

# 3. After each deployment: write down that it's running there now
pact-broker record-deployment \\
  --pacticipant web-shop --version "$GIT_COMMIT" \\
  --environment production`, [free.canIDeploy, free.pactHow]),
  37: extra("Example: a slow and a broken partner", "With MSW, you simulate the other side in your tests. Try each case and look at what your users would see.", "typescript", `import { delay, http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

export const server = setupServer(
  http.get("https://shipping.example/price", () => HttpResponse.json({ cents: 490 })),
);

export const slow = http.get("https://shipping.example/price", async () => {
  await delay(10_000);
  return HttpResponse.json({ cents: 490 });
});
export const broken = http.get("https://shipping.example/price", () => new HttpResponse(null, { status: 503 }));
export const unreachable = http.get("https://shipping.example/price", () => HttpResponse.error());

// In a single test: server.use(slow);
// Before all tests: server.listen({ onUnhandledRequest: "error" });
// After each test:  server.resetHandlers();`, [free.mocksStubs, free.wiremockFaults, free.sweDoubles]),
  38: extra("Checklist: a contract for an MCP tool", "A model reads the name and the description of a tool, so both are part of the contract. A changed sentence can break something.", "checklist", `TOOL: find_order                            Version ____

[ ] The description says when to use it, and when not to
[ ] Input: schema, limits, examples. Wrong input gives a clear error
[ ] Output: fixed structure, tested against a schema
[ ] Reads only, or changes something? Is that marked?
[ ] Rights: what may the user behind it see?
[ ] Names and descriptions are saved, and changes are reviewed
[ ] 10 questions where the model must choose this tool
[ ] 10 questions where it must NOT choose it`, [free.mcpServer, free.writingTools]),
  39: extra("Checklist: test a consumer of events", "Events arrive late, twice or in the wrong order. Your consumer should survive all of it.", "example", `EVENT: order.paid    Producer: payments    Consumer: shipping

Case                                   Expected
Normal event                           One parcel is prepared
The same event twice                   Still only one parcel
order.paid before order.created        Waits or asks, loses nothing
Unknown extra field                    Is ignored
Mandatory field missing                Set aside, alert, others continue
Database down for 5 minutes            Tries again, nothing is lost
1,000 events at the same time          Slower, but complete
Old version of the event               Is still understood`, [free.asyncapi, free.idempotency]),
  40: extra("Template: introduce contract tests in four weeks", "Begin with one connection that has already caused you trouble. Two willing teams are enough.", "template", `Consumer ____________   Provider ____________   Last trouble ____________

Week 1  Consumer writes a contract for its most important request
Week 2  Provider checks it in its pipeline (only a warning)
Week 3  Broker is set up, can-i-deploy shows its result
Week 4  can-i-deploy stops the deployment if it doesn't fit

Which end-to-end tests can we delete afterwards?   ____________
How will we notice that it was worth it?           ____________`, [free.pactHow, free.microTesting]),
  41: extra("Example: which test runs when?", "Fill in your own times. Everything a developer has to wait for should take less than ten minutes. The numbers are invented.", "example", `When              What runs                           Time      Red means
While typing      types, lint                         seconds   fix it now
Pull request      unit, component, contracts, build   6 min     no merge
After the merge   integration, 10 important journeys  9 min     repair first
Deployment        smoke tests, can-i-deploy           2 min     stop
In production     synthetic checks                    all day   alert
Every night       all browsers, performance, security 50 min    ticket by 10:00`, [free.sweCi, free.doraCi]),
  42: extra("Example: rules for a quality gate", "Check only new code at first. Otherwise, old problems stop each new change, and people look for ways around the gate. The limits are only examples, so agree on your own.", "example", `QUALITY GATE                                        Agreed on 3 March

Stops the merge (new code only)
  - a test is red
  - new vulnerability, high or critical
  - a secret in the code
  - less than 70% of the new lines are tested

Only a warning
  - total coverage falls
  - a function is very long

Exceptions   Second person agrees, reason in the pull request,
             ticket with a date
We check     Every 3 months: what did the gate stop? Was it right?`, [free.sonarGates, free.coverage]),
  43: extra("Example: run only what is affected", "Use this for quick feedback in the pull request. Run all tests after the merge, because no tool knows every connection.", "bash", `# Vitest: tests that depend on changed files
npx vitest run --changed origin/main

# Jest: the same idea
npx jest --changedSince=origin/main

# Playwright: test files that were changed or that use changed files
npx playwright test --only-changed=origin/main

# Nx: all projects in the monorepo that are affected
npx nx affected -t test --base=origin/main

# In the pipeline: fetch the whole history first (fetch-depth: 0),
# or the comparison with main won't work`, [free.jestCli, free.sweCi]),
  44: extra("Example: a test report in one minute", "Send it once a week. If a number doesn't lead to a question or an action, leave it out. The numbers are invented.", "example", `TESTS, WEEK 14

Pipeline       94% green at the first attempt   (last week 88%)
Waiting time   11 minutes                       (goal: under 10)
Flaky tests    7                                (last week 12)
Skipped tests  3, oldest since February         <- decide this week

What the tests found   2 real bugs, both before the release
What they missed       1 bug: wrong time zone in the invoice
What we do now         Add a test for time zones (Kim, Thursday)`, [free.sweTesting, free.doraTests]),
  45: extra("Example: a real database for each test run", "The database starts in a container and disappears afterwards. You need Docker and the packages @testcontainers/postgresql and pg.", "typescript", `import { PostgreSqlContainer, type StartedPostgreSqlContainer } from "@testcontainers/postgresql";
import pg from "pg";
import { afterAll, beforeAll, expect, it } from "vitest";

let container: StartedPostgreSqlContainer;
let db: pg.Client;

beforeAll(async () => {
  container = await new PostgreSqlContainer("postgres:17-alpine").start();
  db = new pg.Client({ connectionString: container.getConnectionUri() });
  await db.connect();
  await db.query("CREATE TABLE users (email text PRIMARY KEY)");
}, 60_000);

afterAll(async () => {
  await db?.end();
  await container?.stop();
});

it("doesn't allow the same email twice", async () => {
  await db.query("INSERT INTO users VALUES ('kim@example.com')");
  await expect(db.query("INSERT INTO users VALUES ('kim@example.com')")).rejects.toThrow(/duplicate key/);
});`, [free.testcontainers, free.dockerBuild]),
  46: extra("Example: rules against typical test mistakes", "A rule that explains itself saves you the same review comment a hundred times. Add this to your eslint.config.js.", "javascript", `export default [
  {
    files: ["**/*.spec.ts", "**/*.test.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "CallExpression[callee.property.name='only']",
          message: "'.only' skips all other tests. Remove it before you commit.",
        },
        {
          selector: "CallExpression[callee.property.name='waitForTimeout']",
          message: "Don't wait for a fixed time. Wait for a visible result.",
        },
      ],
    },
  },
];`, [free.semgrep, free.codeReview]),
  47: extra("Example: a test that proves nothing", "Coverage is 100%, and the test still misses the bug. A mutation test shows it, because the changed code survives.", "typescript", `import assert from "node:assert/strict";

const canOrder = (stock: number, wanted: number) => wanted <= stock;
const mutant = (stock: number, wanted: number) => wanted < stock; // what Stryker tries

const weakTest = (f: typeof canOrder) => assert.equal(f(10, 3), true);
const goodTest = (f: typeof canOrder) => {
  assert.equal(f(10, 10), true); // exactly on the border
  assert.equal(f(10, 11), false);
};

const survives = (test: (f: typeof canOrder) => void) => {
  test(canOrder);
  try { test(mutant); return "survived, the test is too weak"; } catch { return "killed, well done"; }
};

console.log("Weak test:", survives(weakTest));
console.log("Good test:", survives(goodTest));

// In your project: npx stryker init, then npx stryker run`, [free.stryker, free.coverage]),
  48: extra("Example: test Terraform without creating anything", "Save both parts next to each other and run terraform init, then terraform test. With command = plan, nothing is built and nothing costs money.", "hcl", `# main.tf
variable "environment" {
  type = string
  validation {
    condition     = contains(["test", "prod"], var.environment)
    error_message = "Use test or prod."
  }
}

locals {
  backup_days = var.environment == "prod" ? 30 : 1
}

output "backup_days" {
  value = local.backup_days
}

# main.tftest.hcl
run "production_keeps_backups_for_30_days" {
  command = plan
  variables { environment = "prod" }
  assert {
    condition     = output.backup_days == 30
    error_message = "Production needs 30 days of backups."
  }
}

run "unknown_environment_is_refused" {
  command = plan
  variables { environment = "staging2" }
  expect_failures = [var.environment]
}`, [free.tfTests, free.checkov, free.terratest]),
  49: extra("Example: a quality scorecard for services", "Teams see for themselves what's missing. It should help them and not be used as a ranking. The numbers are invented.", "example", `SERVICE: orders                                  Owner: team checkout

[x] Has an owner and an on-call contact
[x] Pipeline created from the template
[x] Main branch is green, on average 97%
[ ] Contract tests with all consumers          -> template "add-pact"
[x] No critical vulnerabilities older than 7 days
[ ] SLO defined and visible                    -> 30 minutes with platform
[x] Runbook, tested in the last 6 months

Level: silver. For gold, two points are missing`, [free.platforms, free.backstageCatalog]),
  50: extra("Template: pipeline makeover", "Measure first. Many teams improve the step that annoys them most, although another one takes much longer.", "template", `PIPELINE:                                      Measured on:

Step            Minutes   Fails for no reason   Has it ever found a bug?
____________    ____      ____%                 ____
____________    ____      ____%                 ____
Total           ____      from the commit to production: ____

Biggest waste       ____
We remove           ____ (steps that never find anything)
We do in parallel   ____
We repair           ____ (the flakiest step)
Goal in 4 weeks     ____ minutes. Who: ____`, [free.sweCi, free.doraDeploy]),
};
