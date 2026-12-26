import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase5Lessons: Record<number, QaLesson> = {
  41: lesson(
    "The customer says: \"Our data is quite clean.\" It never is. This isn't a lie. Nobody has looked at it the way you're about to. Look before you build, and you'll avoid most of the surprises.",
    [
      ["Look at the data for an hour", "Start with a few simple questions for every important column: how many values are missing, how many are different, what are the smallest and the largest?", [], code("sql", `SELECT
  count(*)                                         AS rows,
  count(*) - count(delivered_at)                   AS without_date,
  count(DISTINCT customer_id)                      AS customers,
  min(created_at)                                  AS first_order,
  max(created_at)                                  AS last_order,
  count(*) FILTER (WHERE delivered_at < created_at) AS delivered_too_early
FROM orders;

-- Which values really exist?
SELECT status, count(*) FROM orders GROUP BY status ORDER BY count(*) DESC;`)],
      ["Typical surprises", "Look for these on purpose.", [
        "1 January 1970 or 1900 as a sign for \"we don't know\"",
        "The same company under five names",
        "Test data from 2017 in the real tables",
        "A free text field with secret codes, such as \"XX = never deliver\"",
        "A column that has had a new meaning since last summer",
      ]],
      ["Ask what it means", "Show your findings to someone who enters the data every day. \"Why do 12% of the orders have no date?\" The answer is often a rule that isn't written down anywhere, and it's exactly what your system needs to know."],
      ["Don't repair it silently", "Decide with the customer what happens to strange values: correct, ignore or report. Write the rule down. If you just remove rows, your numbers won't match their report, and you'll lose their trust."],
    ],
    [free.sqlbolt, free.greatExpectations, free.fdeLatent],
    "Take a table you work with and ask these questions about three columns. Find one value nobody can explain, and find out where it comes from.",
  ),
  42: lesson(
    "Someone in the meeting asks: \"How many customers does this really affect?\" If you can answer in five minutes, the discussion changes. SQL is probably the most useful language an FDE can know.",
    [
      ["Four things that go a long way", "You can answer most questions with these.", [
        "JOIN: put information from two tables together",
        "GROUP BY: count and add up for each group",
        "WITH: split a long question into readable steps",
        "Window functions: compare a row with the one before or after it",
      ]],
      ["An example", "The question: which customers wait longer and longer for an answer? This query compares each month with the previous one.", [], code("sql", `WITH monthly AS (
  SELECT customer_id,
         date_trunc('month', created_at) AS month,
         avg(answered_at - created_at)   AS wait
  FROM tickets
  WHERE answered_at IS NOT NULL
  GROUP BY 1, 2
)
SELECT customer_id, month, wait,
       wait - lag(wait) OVER (PARTITION BY customer_id ORDER BY month) AS change
FROM monthly
ORDER BY change DESC NULLS LAST
LIMIT 20;`)],
      ["Check your result", "A wrong query also returns a number. Compare it with something the customer knows, for example the total in their monthly report. Look at five single cases by hand. Be careful with JOIN: it can multiply rows, and suddenly your sales have doubled."],
      ["Be a polite guest", "Work with a copy or a read-only account, never on the live system during business hours. Try it with a small LIMIT first, and set a time limit for your queries."],
    ],
    [free.selectStar, free.windowFunctions, free.indexLuke],
    "Write down three questions about your product that nobody can answer at the moment. Answer one of them with SQL and check it with a second method.",
  ),
  43: lesson(
    "The documentation shows how an API works on a good day. Your integration has to survive the others: limits, timeouts, missing pages and a change nobody told you about.",
    [
      ["Try it before you plan", "Make one real call with the real account on the first day. You will learn more than from the documentation: how sign-in works, which fields are really filled and how slow it is."],
      ["Things that get forgotten", "Check them before you say that you're done.", [], code("checklist", `[ ] All pages of a list, not only the first 100 entries
[ ] A time limit for every request
[ ] Waiting and trying again when we are too fast (429) or it's down (5xx)
[ ] No second attempt for errors that are our own fault (4xx)
[ ] What happens when the token expires during a long job
[ ] Time zones, currencies and special characters
[ ] A log with the request ID, without secrets`)],
      ["Fetch all pages", "Many mistakes come from reading only the first page. This function works with every API that returns a pointer to the next one.", [], code("typescript", `type Page<T> = { items: T[]; next: string | null };

export async function fetchAll<T>(getPage: (cursor: string | null) => Promise<Page<T>>, maxPages = 1000) {
  const all: T[] = [];
  let cursor: string | null = null;
  for (let page = 0; page < maxPages; page++) {
    const result: Page<T> = await getPage(cursor);
    all.push(...result.items);
    if (!result.next) return all;
    cursor = result.next;
  }
  throw new Error(\`More than \${maxPages} pages. Is the pointer to the next page wrong?\`);
}

const pages: Record<string, Page<number>> = { start: { items: [1, 2], next: "b" }, b: { items: [3], next: null } };
console.log(await fetchAll(async (cursor) => pages[cursor ?? "start"])); // [ 1, 2, 3 ]`)],
      ["Check what you receive", "Test the answer against a schema, and give a clear error when a field is missing. When the other side changes something, you want to know it from your alert and not from wrong numbers in a report."],
    ],
    [free.retries, free.pact, free.idempotency],
    "Go through the checklist with an integration you built or use. Repair the point that would hurt most on a bad day.",
  ),
  44: lesson(
    "The most important system of the company is 20 years old. It has no API, and the person who built it has retired. It also works every day. Treat it with respect and connect to it carefully.",
    [
      ["Ways in", "Ask the team what already exists. Often another system has solved your problem before.", [
        "A nightly export that someone already receives",
        "A read-only copy of the database",
        "A message queue or a file folder",
        "An official interface of the manufacturer, perhaps with a licence",
        "Last choice: a robot that clicks through the screens",
      ]],
      ["Files are fine", "A CSV file per night isn't modern, but it's understandable and easy to repair. Agree on the details, because this is where the errors are.", [], code("example", `File       orders_YYYYMMDD.csv, every day at 02:00, by SFTP
Format     UTF-8, semicolon, header in the first line
Dates      2026-03-28, time zone Europe/Berlin
Numbers    1234.50, no thousands separator
Finished   A second file, orders_YYYYMMDD.done, is written last
Missing    No file by 03:00: alert to both teams
Correction A new file for the same day replaces the old one completely`)],
      ["Put a translator in between", "Build one small part that knows all the strange details of the old system and offers your code a clean form. If the old system is replaced one day, only this part changes."],
      ["Never write without the owners", "Reading is usually harmless. Writing into an old database can break rules that only exist in its program code. Do it only through a way its team has approved, and test it with them."],
    ],
    [free.strangler, free.legacy],
    "Find the oldest system in your company that still matters. Ask its team how others get data out of it, and write down the agreement for one export.",
  ),
  45: lesson(
    "Sales counts 1,200 customers, finance counts 900. Both are right. For sales, a customer is every company they talk to. For finance, it's everyone who has received an invoice. If you connect the systems without knowing this, you create nonsense.",
    [
      ["Make a mapping table", "Do it with people from both sides. Every line where they start to discuss is worth gold.", [], code("example", `Sales system        Finance system     Rule                              Decided by
account.name        customer.title     Finance wins, it is on invoices   A. Kim, 3 March
account.country     customer.country   "Germany" becomes "DE"            -
account.status      -                  Not transferred                   -
-                   customer.vat_id    Mandatory from the first invoice  Finance
account.owner       customer.contact   NOT the same! Owner is our sales  A. Kim, 3 March`)],
      ["Find a safe key", "Names are a bad way to connect records. They change, and people type them differently. Use a number that both systems know. If there's none, create a table that links the two IDs, and let a person decide the unclear cases."],
      ["One owner for every fact", "Decide for each field which system is right. If both may change the address, one of them will overwrite the other. \"The last change wins\" sounds fair, and it loses data."],
      ["Write a small dictionary", "Customer, order, active, delivered: one sentence for each, signed by both departments. It takes two hours, and people will still use it when your project has long been over."],
    ],
    [free.c4, free.dbtTests, free.problemStatements],
    "Ask three departments what an \"active customer\" or \"active user\" is. Write down the answers next to each other and calculate the number for each.",
  ),
  46: lesson(
    "Your nightly job stops at 60%. If you start it again, does it create half of the orders twice? A good pipeline can be started again at any time, and nobody has to think about it.",
    [
      ["The same result every time", "This property is called idempotency. The simplest way to get it: use a unique key and update what already exists.", [], code("sql", `INSERT INTO orders (order_number, status, total, updated_at)
VALUES ($1, $2, $3, $4)
ON CONFLICT (order_number) DO UPDATE
SET status = EXCLUDED.status,
    total = EXCLUDED.total,
    updated_at = EXCLUDED.updated_at
WHERE orders.updated_at < EXCLUDED.updated_at; -- older data never replaces newer data`)],
      ["Keep the original", "Save the data as it arrived before you change anything. If you find a mistake in your rules three weeks later, you can process everything again. Without the originals, you would have to ask the customer."],
      ["Build in steps", "Fetch, check, change, save. Each step stores its result and can run alone. Then you can repeat the failed part, or load last March again without touching April."],
      ["Know that it ran", "A job that quietly stops running is worse than one that fails loudly. Watch when it last succeeded, how many rows it processed and if this is a normal number for a Tuesday."],
    ],
    [free.idempotency, free.retries, free.monitoring],
    "Take a job or script you use and stop it in the middle, in a test environment. Start it again and check the result for duplicates.",
  ),
  47: lesson(
    "Users forgive a missing number more easily than a wrong one. If bad data reaches a decision once, people will check everything by hand from then on, and your system has lost its purpose.",
    [
      ["Check at the entrance", "Test the data when it arrives and not when somebody complains. Start with a few rules.", [], code("typescript", `type Order = { number: string; total: number; created: string };

const rules: [name: string, ok: (order: Order) => boolean][] = [
  ["has an order number", (o) => /^A-\\d{4}$/.test(o.number)],
  ["total is zero or more", (o) => o.total >= 0],
  ["date is valid and not in the future", (o) => Date.parse(o.created) <= Date.now()],
];

export function checkOrders(orders: Order[]) {
  return rules.map(([name, ok]) => ({ rule: name, failed: orders.filter((order) => !ok(order)).map((o) => o.number) }));
}

console.table(
  checkOrders([
    { number: "A-1042", total: 49, created: "2026-02-01" },
    { number: "1043", total: -5, created: "2999-01-01" },
  ]),
);`)],
      ["Three possible reactions", "Agree on them with the customer.", [
        "Stop everything: when wrong data would be dangerous",
        "Set the row aside and continue: the usual case",
        "Accept it and warn: for small flaws",
      ]],
      ["Look at the whole as well", "Each row can be fine while the total is not. Compare the number of rows with yesterday, check how old the newest entry is and watch how many values are missing."],
      ["Repair it at the source", "Send the owner of the data a short list with examples every week. Most mistakes disappear when the people who make them find out about them, and are asked in a friendly way."],
    ],
    [free.greatExpectations, free.dbtTests],
    "Write three rules for data you depend on. Run them against last month's data and send the most interesting finding to the person who owns it.",
  ),
  48: lesson(
    "Large customers have one question before all others: \"Does it work with our sign-in?\" With single sign-on (SSO), employees use their company account everywhere. Learn it once, because you'll need it again and again.",
    [
      ["Who does what", "The names differ, but the idea is always the same.", [
        "The identity provider knows the people, for example Microsoft Entra ID or Okta",
        "Your application trusts what the identity provider confirms",
        "SAML and OpenID Connect are two standards for this. Newer apps usually choose OpenID Connect",
      ]],
      ["What you need from the customer", "Ask the right person: it's usually somebody from the identity or security team, not your sponsor.", [], code("checklist", `[ ] Standard: OpenID Connect or SAML
[ ] Address of the identity provider, client ID, and a safe way to get the secret
[ ] Our return addresses for test and production
[ ] Which details arrive: stable ID, email, name, groups
[ ] Which group gets which role in our application
[ ] A test user for every role
[ ] When do certificates or secrets expire, and who renews them?`)],
      ["Use a library", "Never build the sign-in protocol yourself. Use a tested library or service, and let an expert check the configuration. Identify people by the stable ID, because email addresses change when somebody marries."],
      ["Think of the last day", "If somebody leaves the company, they must lose access. SSO stops new sign-ins, but open sessions can continue. Agree on short sessions. For larger customers, ask about automatic removal of accounts, often through a standard called SCIM."],
    ],
    [free.oidc, free.saml, free.owaspSecrets],
    "Draw what happens when someone signs in to a tool at your company: browser, application, identity provider. Then find out how quickly access ends when a person leaves.",
  ),
  49: lesson(
    "You could ask another system every minute if something is new. Or it could tell you. The second way is called a webhook. It's fast and saves work, but messages can be lost, arrive twice or come in the wrong order.",
    [
      ["Three rules for receiving", "Most problems disappear if you follow them.", [
        "Check that the message is real, using its signature",
        "Save it, answer at once and do the work afterwards",
        "Remember the ID, so that a repeated message does nothing",
      ]],
      ["Check the signature", "Your address is public, so anyone can send something to it. The sender signs the message with a shared secret. Compare the original bytes, before anything changes them. Every provider has its own format, so follow its documentation.", [], code("typescript", `import { createHmac, timingSafeEqual } from "node:crypto";

export function isGenuine(rawBody: string, signature: string, secret: string) {
  const expected = createHmac("sha256", secret).update(rawBody).digest();
  const received = Buffer.from(signature, "hex");
  return received.length === expected.length && timingSafeEqual(received, expected);
}

const body = '{"id":"evt_1","type":"order.sent"}';
const signature = createHmac("sha256", "test-secret").update(body).digest("hex");
console.log(isGenuine(body, signature, "test-secret")); // true
console.log(isGenuine(body.replace("sent", "paid"), signature, "test-secret")); // false`)],
      ["Don't trust the order", "\"Delivered\" can arrive before \"sent\". Use the time in the message, or treat the event only as a hint and ask the other system for the current state."],
      ["Add a safety net", "If your server was down for an hour, messages may be missing. Compare both systems once a night and repair the differences. Fast events plus a slow check is a strong combination."],
    ],
    [free.webhooks, free.idempotency, free.retries],
    "Think through a webhook you receive or plan: what happens if it comes twice, not at all or in the wrong order? Write the answer for each case and test one.",
  ),
  50: lesson(
    "In this review, you connect two systems with untidy data. You can start it again at any time without doing any damage. The program is small, but it contains all the important ideas of this phase.",
    [
      ["The program", "It reads a file from a shop, checks it, translates it and saves it. Run it twice: the second time, nothing changes.", [], code("typescript", `import { existsSync, readFileSync, writeFileSync } from "node:fs";

// Example export from an old shop system
const csv = \`nr;customer;amount;date
A-1;Kim GmbH;49,90;28.03.2026
A-2;;12,00;28.03.2026
A-2;Lee AG;12,00;28.03.2026
A-3;Nowak;abc;31.02.2026\`;

type Order = { number: string; customer: string; cents: number; date: string };

function translate(line: string): Order | string {
  const [number, customer, amount, date] = line.split(";");
  const [day, month, year] = date.split(".").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  const cents = Math.round(Number(amount.replace(",", ".")) * 100);

  if (!customer) return "customer is missing";
  if (Number.isNaN(cents)) return \`"\${amount}" is not an amount\`;
  if (parsed.getUTCDate() !== day) return \`\${date} does not exist\`;
  return { number, customer, cents, date: parsed.toISOString().slice(0, 10) };
}

const file = "target.json";
const target: Record<string, Order> = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
const count = { new: 0, changed: 0, same: 0, rejected: 0 };

for (const line of csv.split("\\n").slice(1)) {
  const result = translate(line);
  if (typeof result === "string") {
    count.rejected++;
    console.log(\`Rejected: \${line} (\${result})\`);
    continue;
  }
  const old = target[result.number];
  if (!old) count.new++;
  else if (JSON.stringify(old) !== JSON.stringify(result)) count.changed++;
  else count.same++;
  target[result.number] = result;
}

writeFileSync(file, JSON.stringify(target, null, 2));
console.log(count);`)],
      ["Extend it", "Choose two of these.", [
        "Read a real file and write into PostgreSQL",
        "Stop if more than 20% of the rows are rejected",
        "Send the rejected rows to a person every day",
        "Report orders that have disappeared since yesterday",
      ]],
      ["Check what you know", "Answer without looking back.", [
        "Which questions do you ask a new table first?",
        "Why aren't names a good key?",
        "What makes a job safe to start again?",
        "What can go wrong with webhooks?",
      ]],
    ],
    [free.sqlbolt, free.idempotency, free.dbtTests],
    "Run the program twice, then change an amount and run it again. Explain the four numbers in the result to somebody who doesn't program.",
  ),
};
