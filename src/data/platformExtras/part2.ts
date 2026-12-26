import { free } from "../freeResources";
import { extra, type LessonExtra } from "../lessonExtra";

/** Templates, examples and free resources for days 51-100 of the Platform track. */
export const extras: Record<number, LessonExtra> = {
  51: extra("Template: can you answer these questions?", "Take a real problem from last month. Don't buy a new tool before you know which question can't be answered.", "template", `Question                                    Where?    Minutes
Is it broken for everyone or for some?      ____      ____
Since when exactly?                         ____      ____
What changed shortly before?                ____      ____
Which service is the cause?                 ____      ____
What happened with this single request?     ____      ____
Which customers are affected?               ____      ____

Can't be answered at all: ____    We'll repair this first`, [free.doraObserve, free.monitoring]),
  52: extra("Example: a log line you can work with", "Fixed fields can be searched and counted. Remove personal data and secrets before writing, not afterwards.", "typescript", `type Fields = Record<string, unknown>;
const secret = new Set(["password", "token", "authorization", "email"]);

export function log(level: "info" | "warn" | "error", message: string, fields: Fields = {}) {
  const safe = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, secret.has(k.toLowerCase()) ? "[removed]" : v]));
  const line = JSON.stringify({ time: new Date().toISOString(), level, service: "orders", message, ...safe });
  console.log(line);
  return line;
}

// Not:    "Error for kim@example.com!!!"
log("error", "payment refused", { trace_id: "4bf92f35", order_id: 42, reason: "card_expired", email: "kim@example.com" });

// error = somebody has to do something, warn = strange but it goes on,
// info  = important steps, debug = only when searching for a problem`, [free.owaspLogging, free.otelNames]),
  53: extra("Example: the header that keeps a trace together", "Every service has to pass on traceparent, also when it uses a queue. If it's missing somewhere, the trace breaks off there.", "example", `traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
             |  |                                |                |
        version  trace ID, the same everywhere    last step        recorded

SEARCH FOR BROKEN PLACES
[ ] Send a request with your own traceparent (curl -H "traceparent: ...")
[ ] Does the same trace ID appear in the last service?
[ ] And after the queue? And in scheduled jobs?
[ ] Is the trace ID in the logs and in error messages for users?
[ ] Do proxies and gateways let the header through?

HOW MUCH TO KEEP
Every error, everything slow, and a small share of the rest`, [free.otelNode, free.otel]),
  54: extra("Example: a small collector configuration", "All services send to the collector, and only it knows where the data goes. If you change your tool, you change one file.", "yaml", `receivers:
  otlp:
    protocols:
      grpc: { endpoint: 0.0.0.0:4317 }
      http: { endpoint: 0.0.0.0:4318 }

processors:
  memory_limiter: { check_interval: 1s, limit_percentage: 80, spike_limit_percentage: 20 }
  attributes/privacy:
    actions:
      - { key: user.email, action: delete }
  batch: {}

exporters:
  debug: {}
  otlp_http/backend:
    endpoint: \${env:BACKEND_URL}

service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [memory_limiter, attributes/privacy, batch]
      exporters: [debug, otlp_http/backend]
    metrics:
      receivers: [otlp]
      processors: [memory_limiter, batch]
      exporters: [otlp_http/backend]`, [free.otelNode, free.otelCollector]),
  55: extra("Cheat sheet: how much downtime is that?", "Each additional nine is much more expensive than the last. Ask your users when they really notice a problem.", "example", `SLO       Allowed in 30 days     Means in practice
99%       7 hours 12 minutes     Repair during working hours
99.5%     3 hours 36 minutes     One bad evening
99.9%     43 minutes             On-call, going back quickly
99.95%    22 minutes             Nobody may have to search for long
99.99%    4 minutes              Everything repairs itself

TEMPLATE
Users want to  ____
Measured as    good requests / all requests, at ____
Good means     no error and faster than ____ ms
SLO            ____ % in 28 days     (last 3 months: ____ %)
Budget empty   We ____, agreed with ____`, [free.sloHow, free.errorBudget]),
  56: extra("Example: an alert that helps at night", "It reports what users notice, waits a few minutes and says what to do.", "yaml", `groups:
  - name: orders
    rules:
      - alert: OrdersFailing
        expr: |
          sum(rate(http_requests_total{service="orders", status=~"5.."}[5m]))
            / sum(rate(http_requests_total{service="orders"}[5m])) > 0.05
        for: 5m
        labels:
          severity: page
          team: checkout
        annotations:
          summary: "{{ $value | humanizePercentage }} of all orders are failing"
          impact: Customers can't buy anything
          runbook: https://runbooks.example.com/orders-failing

# Wake somebody (page)      users notice it NOW and a person can help
# Ticket for the morning    disk full in four days, certificate for 20 days
# Neither                   CPU at 85%, but everything's fast. Delete it`, [free.promAlerting, free.promNaming, free.sloAlerts]),
  57: extra("Template: severity levels and messages", "Agree on this in calm times. During a problem, nobody should have to discuss if it's a 1 or a 2. The limits are only examples, so agree on your own.", "template", `Level  Means                              Who comes          Updates
1      Nobody can buy, data in danger     on-call at once,   every 30 min
                                          lead, communication
2      Important part broken, or          on-call at once    every 60 min
       many customers affected
3      Annoying, there's another way      next working day   in the ticket

If you're unsure, take the higher level. Going down is easy

FIRST MESSAGE (within 15 minutes)
Since ____, customers can't ____. We're looking into it.
For now, you can ____. Next update at ____.

[ ] Everyone knows how to report an incident
[ ] The lead doesn't repair anything
[ ] The way to go back has been tried this month`, [free.incidentPagerduty, free.incidentAtlassian]),
  58: extra("Example: ask further than \"human error\"", "Each answer leads to a repair that helps the next person too. \"Be more careful\" isn't a repair. The numbers are invented.", "example", `Prices were 0 EUR for 25 minutes

Why?  A wrong file was loaded
Why?  The files for test and production have the same name
      -> different names, and the program checks the environment
Why did nobody stop it?  The program accepts a price of 0
      -> refuse 0 and changes of more than 50%, or ask
Why did it take 20 minutes until we knew?  No alert for sales
      -> alert if orders are far away from normal
Why 5 minutes to go back?  It was tried last week. Good, keep it!

Action                     Owner   Until     Done?
Check for a price of 0     Kim     Friday    [ ]
Alert for sales            Alex    12 May    [ ]`, [free.blameless, free.doraLearning]),
  59: extra("Example: delete a pod and watch", "Start in a test environment with the smallest possible experiment. Write down your expectation first.", "bash", `NS=shop-test   # never production for your first attempt

# 1. What is normal? Leave this running in a second window
while true; do
  curl -s -o /dev/null -m 2 -w "%{http_code} %{time_total}s\\n" https://shop-test.example.com/health
  sleep 0.5
done

# 2. I expect: no failed request, a new pod within 30 seconds
kubectl -n $NS get pods -l app=orders
kubectl -n $NS delete pod "$(kubectl -n $NS get pod -l app=orders -o name | head -1 | cut -d/ -f2)"
kubectl -n $NS get pods -l app=orders --watch

# 3. What happened? Typical findings:
#    only one replica, no readiness check, connections cut off too early
# 4. Next: a whole node, a slow database, no DNS`, [free.killercoda, free.cascading]),
  60: extra("Example: alerts for the error budget", "One rule finds the big fire quickly, and the other one finds the slow leak. The numbers are for an SLO of 99.9% and come from Google's workbook.", "yaml", `groups:
  - name: orders-slo
    rules:
      - record: orders:error_ratio:rate5m
        expr: sum(rate(http_requests_total{service="orders",status=~"5.."}[5m])) / sum(rate(http_requests_total{service="orders"}[5m]))
      - record: orders:error_ratio:rate1h
        expr: sum(rate(http_requests_total{service="orders",status=~"5.."}[1h])) / sum(rate(http_requests_total{service="orders"}[1h]))
      - record: orders:error_ratio:rate30m
        expr: sum(rate(http_requests_total{service="orders",status=~"5.."}[30m])) / sum(rate(http_requests_total{service="orders"}[30m]))
      - record: orders:error_ratio:rate6h
        expr: sum(rate(http_requests_total{service="orders",status=~"5.."}[6h])) / sum(rate(http_requests_total{service="orders"}[6h]))

      - alert: OrdersBudgetBurnsFast # 2% of the monthly budget in one hour
        expr: orders:error_ratio:rate1h > 14.4 * 0.001 and orders:error_ratio:rate5m > 14.4 * 0.001
        labels: { severity: page }

      - alert: OrdersBudgetBurnsSlowly # 5% in six hours
        expr: orders:error_ratio:rate6h > 6 * 0.001 and orders:error_ratio:rate30m > 6 * 0.001
        labels: { severity: page }`, [free.sloAlerts, free.errorBudget]),
  61: extra("Example: turn friction into hours", "It isn't exact, but it helps you to decide. Show it to a few developers and correct the numbers with them. The numbers are invented.", "example", `Friction              Who     How often        Lost     Hours per week
Slow pipeline         all 80  2 waits a day    6 min    80
Tests fail for no     all 80  3 times a week   15 min   60
reason
Looking for the owner 80      once a week      20 min   27
Waiting for a         5       once a week      8 h      40 (blocked)
database

Not everything can be counted: ask also what annoys people the most.
80 x 10 x 6 minutes = 80 hours. Half of it would be 40 hours a week`, [free.devEffectiveness, free.journeyMaps]),
  62: extra("Example: calculate two DORA metrics yourself", "You don't need a product for the beginning. A list with three fields for each deployment is enough. The numbers are invented.", "typescript", `const deployments = [
  { committed: "2026-03-02T09:00", live: "2026-03-02T15:00", failed: false },
  { committed: "2026-03-03T10:00", live: "2026-03-05T10:00", failed: true },
  { committed: "2026-03-05T08:00", live: "2026-03-05T12:00", failed: false },
  { committed: "2026-03-09T13:00", live: "2026-03-10T13:00", failed: false },
];

const median = (values: number[]) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};

const hours = deployments.map((d) => (Date.parse(d.live) - Date.parse(d.committed)) / 3_600_000);
const failed = deployments.filter((d) => d.failed).length;

console.log(\`Change lead time (median): \${median(hours)} hours\`);
console.log(\`Change fail rate: \${(failed / deployments.length) * 100}%\`);`, [free.doraMetrics, free.measuringOrg]),
  63: extra("Example: one question and one number for each part of SPACE", "Choose three parts that fit your problem. Combine at least one answer from people with one number from a system.", "example", `Part                     Ask                             Measure
Satisfaction             "Would you recommend working    Answers over time
                         here to a friend?"
Performance              "Does our work help users?"     Failed changes
Activity                 (never alone, never per person) Deployments per week
Communication            "I know whom to ask"            Time until the first
                                                         review
Efficiency and flow      "I had two quiet hours          Waiting time in the
                         yesterday"                      pipeline

OUR CHOICE   ____  ____  ____     Problem behind it: ____`, [free.doraSatisfaction, free.measuringOrg]),
  64: extra("Template: a survey that takes three minutes", "Publish the results within two weeks and change something. Otherwise, hardly anyone will take part next time.", "template", `1 = don't agree, 5 = agree completely. Anonymous

 1. I can start work on a service I don't know within a day
 2. The pipeline gives me an answer quickly enough
 3. If the pipeline is red, there's a real problem
 4. I can deploy without being afraid
 5. I find the documentation I need
 6. I get what I need without waiting for others
 7. I had enough quiet time last week
 8. I know whom to ask about the platform
 9. What costs you the most time?          ____
10. What should we never take away?        ____

Afterwards: "You said ____. So we're doing ____ by ____."`, [free.interviews, free.doraFeedback]),
  65: extra("Example: onboarding with a goal for every stage", "Ask each new person to correct the instructions immediately. In this way, they get better with everyone who joins.", "checklist", `BEFORE THE FIRST DAY
[ ] Laptop, accounts and permissions are ready
[ ] A buddy has time in the calendar

DAY 1      [ ] The service runs on the computer      took ____ hours
DAY 2      [ ] First small change in production      took ____ days
WEEK 1     [ ] Knows team, product and on-call rules
WEEK 2     [ ] Solves a task alone and asks when stuck
DAY 30     [ ] Conversation: what surprised you?

QUESTIONS FOR EACH NEW PERSON
Where did you have to ask somebody because nothing was written down?
What was wrong in the documentation?
What do you find strange here?`, [free.diataxis, free.doraDocs]),
  66: extra("Example: a development environment with a database", "Save both files in the folder .devcontainer. Everybody gets the same versions, and nobody has to install anything except Docker.", "yaml", `# .devcontainer/devcontainer.json
{
  "name": "orders",
  "dockerComposeFile": "compose.yaml",
  "service": "app",
  "workspaceFolder": "/workspace",
  "postCreateCommand": "npm ci && npm run db:migrate",
  "forwardPorts": [3000]
}
---
# .devcontainer/compose.yaml
services:
  app:
    image: mcr.microsoft.com/devcontainers/typescript-node:24
    command: sleep infinity
    volumes: ["..:/workspace:cached"]
    environment:
      DATABASE_URL: postgres://dev:dev@db:5432/orders
  db:
    image: postgres:17-alpine
    environment: { POSTGRES_USER: dev, POSTGRES_PASSWORD: dev, POSTGRES_DB: orders }
    volumes: ["db-data:/var/lib/postgresql/data"]
volumes:
  db-data:`, [free.testcontainers, free.twelveFactor]),
  67: extra("Template: a short pull request description", "Save it as .github/pull_request_template.md. If it gets longer, people will delete it without reading.", "markdown", `## What and why
<!-- Two sentences. Which problem does this solve? -->

## How to check it
<!-- Steps, or a picture -->

## Risk
- [ ] Small and easy to undo
- [ ] Needs special care: ____

<!--
Before you ask for a review
- Under 400 changed lines? Otherwise, divide it
- Read it yourself once
- AI wrote parts of it? You must be able to explain every line

Agreed in the team: first answer within 4 working hours
"nit:" means: only a suggestion, doesn't stop the merge
-->`, [free.codeowners, free.doraBatches]),
  68: extra("Template: measure your AI rollout", "Write down the starting values before the first licence. After three months, decide with the whole table and not with the best line.", "template", `                                      Before   Month 1   Month 3
Time from the first commit to merge   ____     ____      ____
Waiting for a review                  ____     ____      ____
Changes that failed (%)               ____     ____      ____
Average size of a change              ____     ____      ____
"My tools help me" (1 to 5)           ____     ____      ____
People who use it every week          -        ____      ____

If the first line gets better and the third one worse, you're only
faster at making mistakes

Rules: which code and which data may go in? ____   Approved by: ____
Decision on ____ : extend / change / stop`, [free.copilotRollout, free.doraAi]),
  69: extra("Template: watch a developer for an hour", "Say that you're looking at the tools and not at the person. Speak little, and ask only at the end.", "template", `Date, team, task (a real one from today): ____

Time    What happens                     Detour, waiting, sigh?
____    ____                             ____
____    ____                             ____

At the end
"What was typical today, what wasn't?"               ____
"What have you got used to that is really strange?"  ____
"If you had one wish?"                               ____

Afterwards
[ ] Repair one small thing within a week and tell the person
[ ] After 3 visits: what did we see every time?`, [free.contextual, free.govObservation, free.doraUsers]),
  70: extra("Template: result of your DX audit", "Three findings with evidence are better than twenty opinions. Each finding needs a number and a quote.", "template", `DX AUDIT                                      Period, participants

What's going well        ____ (keep it!)

Finding 1                ____
  Number                 ____
  Developers say         "____"
  Costs us               about ____ hours per week
  Suggestion             ____      Effort: ____
Finding 2                ____
Finding 3                ____

We start with            ____ because ____
We won't do              ____
Measured again on        ____`, [free.devEffectiveness, free.doraResearch]),
  71: extra("Example: find secrets before the commit", "This is the cheapest check there is. With pre-commit, it runs on each computer, and in the pipeline it runs once more.", "yaml", `# .pre-commit-config.yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.30.1
    hooks:
      - id: gitleaks

# Install once per computer:   pre-commit install
# Check everything once:       pre-commit run --all-files
# Update the versions:         pre-commit autoupdate

# WHICH CHECK WHERE?
#   while writing       editor shows known mistakes
#   before the commit   secrets (seconds)
#   pull request        code, libraries, containers (minutes)
#   every night         everything again, because new holes become known
#   before building     30 minutes of threat modelling`, [free.owaspSecrets, free.doraSecurity]),
  72: extra("Example: list, check and sign", "First, you know what's inside. Then, others can prove that it comes from you. Install syft, grype and cosign first.", "bash", `IMAGE=registry.example.com/orders@sha256:...   # digest, not a tag

# 1. What's inside? (list of ingredients, SBOM)
syft "$IMAGE" -o spdx-json > sbom.spdx.json

# 2. Is there something known to be dangerous? Stop if it's critical
grype sbom:sbom.spdx.json --fail-on critical

# 3. Sign the image and attach the list. In the pipeline, without a key
cosign sign --yes "$IMAGE"
cosign attest --yes --type spdxjson --predicate sbom.spdx.json "$IMAGE"

# 4. Check it before starting: does it really come from our pipeline?
cosign verify "$IMAGE" \\
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \\
  --certificate-identity-regexp '^https://github.com/example/orders/'

# When the next big hole becomes known: search all SBOMs for the library`, [free.scorecard, free.doraSecurity, free.trivy]),
  73: extra("Example: a container with as few rights as possible", "These settings stop many attacks, even if somebody gets into your program. Try them one after the other.", "yaml", `apiVersion: apps/v1
kind: Deployment
metadata: { name: orders, labels: { app: orders } }
spec:
  replicas: 2
  selector: { matchLabels: { app: orders } }
  template:
    metadata: { labels: { app: orders } }
    spec:
      automountServiceAccountToken: false
      securityContext:
        runAsNonRoot: true
        runAsUser: 65532
        seccompProfile: { type: RuntimeDefault }
      containers:
        - name: orders
          image: registry.example.com/orders:1.4.0
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities: { drop: [ALL] }
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits: { memory: 256Mi }
          readinessProbe: { httpGet: { path: /health, port: 3000 } }
          volumeMounts: [{ name: tmp, mountPath: /tmp }]
      volumes: [{ name: tmp, emptyDir: {} }]`, [free.podSecurity, free.owaspDocker, free.trivy]),
  74: extra("Example: every service needs an owner", "The rule uses Kyverno. Begin with Audit, look at the reports and help the teams. Only then switch to Deny.", "yaml", `apiVersion: policies.kyverno.io/v1
kind: ValidatingPolicy
metadata:
  name: require-owner
spec:
  validationActions: [Audit] # later: Deny
  matchConstraints:
    resourceRules:
      - apiGroups: [apps]
        apiVersions: [v1]
        operations: [CREATE, UPDATE]
        resources: [deployments]
  validations:
    - expression: "'owner' in object.metadata.?labels.orValue({})"
      message: "Add the label 'owner' with the name of your team."

# Try it without a cluster:
# kyverno apply policy.yaml --resource deployment.yaml`, [free.kyverno, free.podSecurity]),
  75: extra("Template: plan for changing secrets", "The question isn't only where a secret is stored. It's also how quickly you could replace it today. The numbers are invented.", "template", `Secret             Where?        Who can     Last       Replace it
                                 see it?     changed    takes
Database orders    secret store  service     March      5 min, automatic
Payment service    pipeline      8 people    2023 (!)   ? <- try it first
Old mail key       in the code   everyone    never      today

[ ] Permanent key? Can we use a short-lived one instead?
[ ] Replacing without downtime: two valid at the same time, then the old
    one is removed
[ ] Practised once, in the test environment, with a stopwatch
[ ] Who gets a message when a secret expires in 30 days?

IF ONE LEAKS   replace -> check where it was used -> clean up -> learn`, [free.vault, free.secretScanning]),
  76: extra("Example: read-only for daily work", "Everyone may look, and changes come through Git. More rights are only given for a limited time.", "yaml", `apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata: { name: developer-view, namespace: checkout }
rules:
  - apiGroups: ["", apps]
    resources: [pods, pods/log, services, configmaps, events, deployments]
    verbs: [get, list, watch] # no secrets, no exec, no delete
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata: { name: developer-view, namespace: checkout }
subjects:
  - { kind: Group, name: team-checkout, apiGroup: rbac.authorization.k8s.io }
roleRef: { kind: Role, name: developer-view, apiGroup: rbac.authorization.k8s.io }

# Check it from the other person's view
# kubectl auth can-i delete pods -n checkout --as=kim --as-group=team-checkout
# kubectl auth can-i --list -n checkout --as=kim --as-group=team-checkout`, [free.rbac, free.ghOidc]),
  77: extra("Example: evidence that creates itself", "Auditors want to see that a rule is really followed. If the evidence comes from the system, nobody has to collect screenshots.", "example", `Requirement              How the platform solves it     Evidence
Two people check each    Branch protection              Export of the merged
change                                                  pull requests
Only allowed people in   Groups from the sign-in        List of the groups,
production                                              every quarter
Data is encrypted        Module sets it, policy checks  Report of the policy
Backups work             Restored every month           Log of the test
Holes are closed on time Scan every night               Time from finding to
                                                        repair
We know who did what     Central log, can't be changed  Search in the log

Agree with the auditors BEFORE you build it if they accept this evidence`, [free.ccm, free.cis, free.doraChange]),
  78: extra("Example: forbid everything, then allow single ways", "Without the second part, nothing works any more, not even DNS. Your network plugin has to support network policies.", "yaml", `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: deny-all, namespace: checkout }
spec:
  podSelector: {}
  policyTypes: [Ingress, Egress]
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: orders, namespace: checkout }
spec:
  podSelector: { matchLabels: { app: orders } }
  policyTypes: [Ingress, Egress]
  ingress:
    - from: [{ podSelector: { matchLabels: { app: web } } }]
      ports: [{ port: 3000 }]
  egress:
    - to: [{ podSelector: { matchLabels: { app: orders-db } } }]
      ports: [{ port: 5432 }]
    - to: # finding names in the cluster
        - namespaceSelector: { matchLabels: { kubernetes.io/metadata.name: kube-system } }
          podSelector: { matchLabels: { k8s-app: kube-dns } }
      ports: [{ port: 53, protocol: UDP }, { port: 53, protocol: TCP }]
---
# The database has to allow it too, because deny-all applies to it as well
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: orders-db, namespace: checkout }
spec:
  podSelector: { matchLabels: { app: orders-db } }
  policyTypes: [Ingress]
  ingress:
    - from: [{ podSelector: { matchLabels: { app: orders } } }]
      ports: [{ port: 5432 }]`, [free.netpol, free.owaspK8s]),
  79: extra("Template: agreement with security champions", "It only works if their manager agrees to the time. Write the hours down, or it becomes unpaid extra work.", "template", `SECURITY CHAMPION                       Team ____   From ____ for 6 months

You do             Ask security questions while we're planning
                   Look at new findings once a week
                   Pass on what you've learned (15 minutes a month)
You don't          Carry the responsibility alone, approve everything
Time               ____ hours per week, agreed with ____
You get            Training, direct contact with the security team,
                   a certificate or budget: ____

FIRST THREE MONTHS
1. Attack OWASP Juice Shop together
2. Threat modelling for a feature of your own team
3. Look at the oldest findings together and close five`, [free.champions, free.juiceShop]),
  80: extra("Example: STRIDE for a platform", "A platform has many rights, so it's an attractive target. Look at what happens if one part falls into the wrong hands.", "example", `What could happen?                         What limits the damage?
S  Someone deploys in the name of a team   Sign-in with a second factor,
                                           signed images
T  A template gets a bad line, and         Review by two people,
   40 services copy it                     owner of the template
R  Nobody knows who opened the firewall    Changes only through Git
I  Pipeline logs show a password           Secrets are hidden, short-lived
D  One team uses the whole cluster         Limits per namespace
E  A pipeline may do everything in all     One role per service and
   accounts                                environment

The three worst ones: ____, ____, ____    Repaired by: ____`, [free.owaspThreat, free.owaspCicd, free.owaspK8s]),
  81: extra("Example: when and how do we divide the team?", "Divide it when people no longer understand each other's topics. Each part needs its own users and its own goal.", "example", `SIGNS
Stand-ups take 30 minutes, and most of it concerns only two people
Only one person can repair ____
Eleven people, fourteen topics

BEFORE                      AFTER
Platform team, 11 people    Delivery (5)     pipelines, GitOps, templates
                            Foundation (6)   cluster, network, databases

[ ] Every topic has exactly one owner, also the unpopular ones
[ ] Each team has at least four people for its own on-call,
    or they share it for a while
[ ] One roadmap and one entrance for users
[ ] The people were asked before it was decided`, [free.teamSize, free.topologies, free.doraLoose]),
  82: extra("Template: why don't they use it?", "Ask teams that tried it and stopped. They know more than those who never began.", "template", `Reason                       How many  What they say   What we do
Don't know about it          ____      ____            show it, 15 min
Switching takes too long     ____      ____            we move it for them
One function is missing      ____      ____            build it, or say no
Had a bad experience         ____      ____            repair it, call them
Own solution is better       ____      ____            learn from it!
Don't trust that it stays    ____      ____            promise in writing

Biggest reason: ____     We only work on this one for 6 weeks
Measured by: teams that still use it after 30 days: ____ -> ____`, [free.momTest, free.doraPlatform, free.migrations]),
  83: extra("Template: an invitation to platform champions", "Ask people personally. Those who are critical and constructive are more valuable than fans.", "template", `Hello ____,

when we introduced ____, you told us clearly what didn't work. That
helped us. Would you like to do this regularly?

What it is      Six people from different teams, one hour every two weeks
You bring       What annoys your team. Honest opinions on early versions
You get         New things first, influence on the plan, a direct contact
You don't have to  advertise for us or do our support
For how long    Three months, then you decide again
Your manager    ____ knows about it and agrees with the time

FIRST MEETING: everybody shows the worst moment of their week, live`, [free.innerSource, free.communities]),
  84: extra("Example: a small technology radar", "An entry needs an owner and a reason. The most useful ring is \"stop\", because without it, everything only grows.", "example", `USE     (tested, supported, nothing to ask)
  PostgreSQL       platform    Managed, backups, everybody knows it
TRY     (allowed in one project, with a report)
  Valkey           checkout    Faster sessions. Report until June
LOOK AT (learn only, not in production)
  WebAssembly      Alex        Could make extensions safer
STOP    (nothing new with it, replace old uses)
  Jenkins          platform    Two ways to build are too many.
                               The last 6 pipelines move by October

New entry    One page: problem, options, who takes care of it
Decided by   Six people from different teams, every quarter, publicly
Exceptions   Possible, with an ADR and an end date`, [free.boring, free.engStrategy]),
  85: extra("Template: announce the end of something", "Tell people early, help them and count down. Do most of the moving yourselves, because one team can automate it for all.", "template", `END OF: ____                                         Announced: ____

Why               ____ (honestly)
What replaces it  ____           Guide: ____     Takes about ____ hours
Who is affected   ____ services (list with owners)
We do for you     Automatic pull request, help on ____

Day 0      Announcement. Nothing new can be created with it
Day 30     Pull requests for all services
Day 60     Talk personally to everybody who hasn't moved
Day 75     Short planned outages: who notices it?
Day 90     Switched off. Backup kept until ____

Progress, public:  ____ of ____ services`, [free.migrations, free.semver]),
  86: extra("Example: a scorecard for your platform", "Every line has a value from before. Show it openly, also when something gets worse.", "example", `                                   Start   Now   Goal
Is it used?
  Teams that use it voluntarily     2      7     10 of 12
  Still there after 90 days         -      6 of 7
Does it help?
  New service in production         9 d    1 d   1 d
  Waiting for a database            4 d    8 min 10 min
Do people like it?
  "The platform helps me" (1-5)     2.6    3.7   4.0
Does it run?
  Pipelines available               98.1%  99.6% 99.5%
Is it worth it?
  Cost per developer and month      -      41 EUR

Not on it: number of functions, tickets closed, clicks. Invented numbers`, [free.measuringOrg, free.doraPlatform, free.govMeasure]),
  87: extra("Template: a monthly message to your sponsors", "Five lines, always the same structure. Send it even when nobody asks. The numbers are invented.", "template", `PLATFORM, MARCH

Better      Teams now get a database in 8 minutes (January: 4 days)
In numbers  7 of 12 teams, satisfaction 3.7 (last time 3.4)
Difficult   Moving the old pipelines takes a month longer, because ____
Next        ____ by ____
I need      ____ from ____ by ____   (or: nothing at the moment)

WHO GETS WHAT
Management     this message
Team leads     what changes for their teams, 2 weeks before
Developers     what's new, with an example, in the chat
Security       invited to the planning, not informed afterwards`, [free.stakeholders, free.executives]),
  88: extra("Example: habits that show your culture", "Culture is what people do when nobody's looking. Pick two habits and keep to them for three months.", "example", `We say           We show it by
Users first      Everyone spends half a day a month with a product team
                 New ideas start with "Who has this problem?"
Mistakes help    The best mistake of the month is told on Friday
                 Reports about incidents are open to everyone
Less is more     For every new function, we check what we can remove
We help          The person on support has no other task that week
                 Asked twice? Then we write it down or repair it

QUESTIONS FOR THE RETROSPECTIVE
When were you proud of us? When did we treat users like a burden?
What do we do only because we've always done it?`, [free.doraCulture, free.retromat, free.healthMonitor]),
  89: extra("Template: a CONTRIBUTING.md that invites people", "Promise how fast you'll answer, and keep to it. A contribution that waits for three weeks is the last one from this person.", "markdown", `# Contributing

You're welcome here, also with small corrections.

**Before you begin:** for more than an hour of work, open an issue first.
We'll tell you within 2 working days if it fits.

**Start:** \`make dev\`, then \`make test\`. Takes about 5 minutes

**We like to accept:** corrections, tests, documentation, new examples
**We don't accept:** functions that only one team needs

**Your pull request**
- One topic, with a test and one sentence about the why
- You get an answer within 2 working days from ____
- We help you to finish it. After the merge, we take care of it

**Good first tasks:** label \`good first issue\`

**Thank you!** Every contributor is named in the release notes`, [free.openSource, free.goodFirstIssue]),
  90: extra("Template: your platform strategy", "Three pages at most. Let a developer and a person from finance read it before you present it.", "template", `PLATFORM STRATEGY                          For the next 12 months

1. Where we are      Facts from the audit (Day 70), costs today
2. The problem       One, the most important one
3. Our choice        We will ____, and so we won't ____
4. For whom          First ____, later ____, not ____
5. The steps
     Q1  ____   noticeable by ____
     Q2  ____   noticeable by ____
     Later (only an idea)  ____
6. People and money  ____ people, ____ per year
7. How we decide     Radar, ADRs, champions
8. Risks             1. ____  2. ____  3. ____
9. We'd change our mind if ____`, [free.engStrategy, free.boringStrategy, free.infrastructure]),
  91: extra("Checklist: review tests written by AI", "Generated tests often confirm what the code does today, including the bugs. So check them with the requirement in your hand.", "checklist", `[ ] The expected value comes from the requirement, not from the code
[ ] I broke the code on purpose, and the test turned red
[ ] It checks a result, and not only that a function was called
[ ] The name says which rule it protects
[ ] Borders and errors are covered: empty, 0, very large, not allowed
[ ] No copied program logic inside the test
[ ] Runs ten times in a row, also in a different order
[ ] I'd have accepted it from a colleague too

Delete tests that don't pass. Ten good ones are better than eighty

MEASURE   Survived mutants before ____ and after ____ (Stryker, PIT)
          Minutes per useful test, including the review: ____`, [free.stryker, free.selfTesting, free.ownQa]),
  92: extra("Example: find services that are too big", "Look at the real use of two weeks, including the busiest day. Reduce memory carefully, because too little of it ends the program. The numbers in the last example are invented.", "promql", `# CPU: requested, but not used (in cores, per namespace)
sum by (namespace) (kube_pod_container_resource_requests{resource="cpu"})
  - sum by (namespace) (rate(container_cpu_usage_seconds_total{container!=""}[1d]))

# Memory: highest use in 14 days compared with the request
max by (namespace, container) (max_over_time(container_memory_working_set_bytes{container!=""}[14d]))
  / max by (namespace, container) (kube_pod_container_resource_requests{resource="memory"})

# Containers without a request: they can disturb all the others
count by (namespace) (
  kube_pod_container_info
    unless on (namespace, pod, container) kube_pod_container_resource_requests{resource="cpu"}
)

# EXAMPLE  requested 2.0 cores, used 0.2 on average, 0.5 at the peak
#          -> request 0.6, watch it for a week, then the next service`, [free.k8sResources, free.opencost]),
  93: extra("Example: 40 alerts, 3 causes", "Group by time first. If this simple program already explains most of it, you need better alerts and no artificial intelligence.", "typescript", `const alerts = [
  { at: "02:00", name: "DatabaseSlow", service: "orders-db" },
  { at: "02:01", name: "HighLatency", service: "orders" },
  { at: "02:02", name: "HighLatency", service: "web" },
  { at: "02:03", name: "ErrorRate", service: "payments" },
  { at: "05:30", name: "DiskFull", service: "logs" },
];

const minutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

const groups: (typeof alerts)[] = [];
for (const alert of alerts) {
  const last = groups.at(-1)?.at(-1);
  if (last && minutes(alert.at) - minutes(last.at) <= 5) groups.at(-1)!.push(alert);
  else groups.push([alert]);
}

for (const group of groups) {
  console.log(\`\${group[0].at} \${group.length} alerts, look first at: \${group[0].name} (\${group[0].service})\`);
}
console.log(\`\${alerts.length} alerts, \${groups.length} problems\`);`, [free.promAlerting, free.onCall, free.doraObserve]),
  94: extra("Template: is this trend something for us?", "Read less about what's possible and more about what others gave up. Try it small, with an end date.", "template", `TREND: ____

Which of our problems does it solve?    ____ (none? Then stop here)
What do we use today?                   ____
Who uses it like us, for over a year?   ____ (talk to them!)
What do critics say?                    ____
What does it cost us?                   Learn ____  Run ____  Leave ____

TRY IT     ____ people, ____ days, question: ____
RESULT     Use it / try again in ____ / no, because ____

Look at it again every 6 months. Most trends can wait that long`, [free.cncfLandscape, free.boring]),
  95: extra("Template: your first article", "Write for yourself from a year ago. Ask your employer before you name systems, numbers or incidents.", "template", `TITLE      How we ____ (result), without ____

Beginning  The problem in three sentences. Who had it?
Attempt    What we tried first, and why it didn't work
Solution   One picture, one piece of code
Result     Honest: before and after. What's still not good?
For you    What can others use tomorrow?

[ ] 600 to 1,000 words, one idea
[ ] Somebody else has read it
[ ] No internal details, approved by ____
[ ] The example really works

THREE TOPICS YOU ALREADY HAVE
A question I've answered three times      ____
A mistake that cost me a day              ____
Something I'd now do differently          ____`, [free.techWriting, free.writeTheDocs]),
  96: extra("Template: where do I want to go?", "Give an example for each number. If you can't think of one, take a lower number.", "template", `0 = never done, 4 = others ask me for advice   Today   In 6 months
Cloud, network, Linux                          ____    ____
Kubernetes and containers                      ____    ____
Pipelines, GitOps, infrastructure as code      ____    ____
Programming (Go, Python, TypeScript)           ____    ____
Observability and incidents                    ____    ____
Security                                       ____    ____
Understanding users, planning a product        ____    ____
Writing, explaining, convincing                ____    ____

More depth, more breadth or leading people?    ____
One project at work that takes me there        ____
Who already does this and can I talk to?       ____`, [free.roadmapDevops, free.staffGuides, free.ownEm]),
  97: extra("Example: a design question in 45 minutes", "The task is unclear on purpose. Ask first, and say aloud what you're giving up with each decision.", "example", `"Design a platform for 30 teams"

0-8     ASK        What hurts today? Which cloud, how many services?
                   Which rules? How big is the platform team?
8-12    LIMIT      "I'll concentrate on the way from code to production.
                   Machine learning is left out. Is that all right?"
12-25   DRAW       Portal -> template -> pipeline -> GitOps -> cluster
                   The way of ONE change through the picture
25-35   GO DEEPER  Databases by self-service, or permissions
35-42   DIFFICULT  What if Git is down? How do we update 200 services?
42-45   START      "In the first 90 days, I'd only build ____,
                   and I'd measure ____"

Practise three times aloud, once with someone who asks "Why?" a lot`, [free.systemDesign, free.devopsExercises, free.behavioral]),
  98: extra("Template: start a small meetup in your company", "Eight people who come back are better than eighty who come once. Begin with a date and not with a logo.", "template", `NAME: Platform lunch            Every 4 weeks, 45 minutes

First date    ____    Place / link    ____
Invited       10 people I ask personally: ____

00-05  Arrive
05-20  Someone shows something real, no slides: a mistake, a trick
20-40  Questions, and everybody tells: "I'm stuck with ____"
40-45  Who shows something next time?

After 3 meetings: who came back? What was missing?

OUTSIDE   Go to one meetup, talk to two people, write to them the next day
          Answer one question per week in an open community`, [free.communities, free.cncfCommunity, free.teamPlays]),
  99: extra("Template: your manifesto", "Each sentence should say what you'd give up for it. Then it helps when things get difficult.", "template", `I build platforms for people. That's why

1. I prefer ____ to ____
   Example: I prefer one good way to ten half-finished ones
2. I prefer ____ to ____
3. I prefer ____ to ____
4. I'd never ____, even if ____
5. I know that I've done a good job when ____

Test it
[ ] Would somebody sensible disagree? (If not, it's too general)
[ ] When did I last act like this? ____
[ ] When didn't I? ____`, [free.sinek, free.doraUsers]),
  100: extra("Template: look back and choose the next step", "Compare today with your notes from Day 1 and Day 10. Then choose one single thing for the next three months.", "template", `100 DAYS

What I can do today that I couldn't do then     ____
What surprised me the most                      ____
What I've really changed at work                ____
What I started and never finished               ____ (that's all right)

NEXT 90 DAYS
One improvement   ____      For whom?   ____
First step        ____      Until       ____
Who helps me?     ____      How will I notice it?  ____

I'll pass it on to   ____ (help one person who's on Day 1)`, [free.cncfTraining, free.ownQa, free.ownAi]),
};
