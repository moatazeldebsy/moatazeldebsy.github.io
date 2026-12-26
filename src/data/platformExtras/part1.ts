import { free } from "../freeResources";
import { extra, type LessonExtra } from "../lessonExtra";

/** Templates, examples and free resources for days 1-50 of the Platform track. */
export const extras: Record<number, LessonExtra> = {
  1: extra("Example: the journey of one change", "Go through it with a developer and write down real times. Waiting often takes much longer than the work itself.", "example", `Step                        Work     Waiting   Who do they wait for?
Create a new repository     10 min   1 day     admin
Database for testing        15 min   4 days    operations   <- worst
Write the code              2 days   -
Review                      30 min   1 day     team
Deploy to test              5 min    -
Permission for production   10 min   2 days    change meeting   <- second
Deploy to production        20 min   -

Numbers are invented. Your first platform topic is probably the longest wait`, [free.platforms, free.devEffectiveness]),
  2: extra("Template: your DevEx principles", "A principle is only useful if you can check it. So write next to each one how things are today. The numbers are invented.", "template", `We believe that...                        Today          First step
A new service is online in one day        9 days         template
Tests give an answer in 10 minutes        ____           ____
Everyone can find the owner of a service  ____           ____
Nobody needs a ticket for a test database ____           ____
Two hours without interruption every day  ____           ____

Agreed with: ____ (developers, not only the platform team)`, [free.devEffectiveness, free.makers]),
  3: extra("Template: a team API", "Every team describes how others can work with it. For a platform team, this page is the most important advertisement.", "template", `TEAM:                                        Last look: ____

We take care of       ____ (services, topics)
We don't do           ____
You can get           Self-service: ____   Help: ____
How we work with others
  as a service with   ____
  closely with        ____ until ____
  teaching            ____ until ____
Questions             Chat ____, answer within ____
Urgent                ____
What we're working on ____ (link to the roadmap)`, [free.topologies, free.doraLoose]),
  4: extra("Template: compare teams and systems", "Write down which team changes which system. Each line with more than one X shows you a place with friction.", "template", `                 Team A  Team B  Team C   Problem?
Sign-in          X                         no
Orders           X       X       X         nobody feels responsible
Search                   X                 no
Reports                                    has no owner

For each problem, decide
[ ] Move the responsibility   from ____ to ____
[ ] Divide the system         along ____
[ ] Leave it, because         ____`, [free.teamSize, free.doraLoose]),
  5: extra("Example: a vision on one page", "It should help you to say no. If each wish fits, the vision is too vague.", "example", `FOR        Our 12 product teams, about 80 developers
WHO        lose about a day a week to setup and waiting (survey, March)
WE OFFER   a way from the idea to production without a ticket
BECAUSE    our customers wait too long for improvements

In 12 months   New service in production: 1 day instead of 9
               8 of 12 teams use the platform voluntarily
               Satisfaction 4 of 5 (today 2.6)

First          Template for web services
Then           Databases by self-service
Not            Our own Kubernetes distribution, machine learning,
               supporting every programming language

Numbers are invented`, [free.doraPlatform, free.engStrategy]),
  6: extra("Template: your starting values", "Measure before you build something. Take a mix of numbers from systems and answers from people.", "template", `From systems (middle value of the last 3 months)
  From commit to production          ____ hours
  Deployments per week               ____
  Changes that failed                ____ %
  Time until it works again          ____ minutes
  Waiting for a review               ____ hours

From people (1 to 5, every quarter)
  I can work without interruption    ____
  Our tools help me                  ____
  I find what I need                 ____

Never show numbers of single people. Look at it again on ____`, [free.doraMetrics, free.measuringOrg]),
  7: extra("Example: a friction log", "Do a normal task like a new developer and write down every moment that slows you down. Don't leave out feelings, because they show how bad it is. The numbers are invented.", "example", `TASK: Add a field to an existing service      Started 9:00

9:05  README says "ask Tom for access". Tom left     annoyed
9:40  Ben gives me access                            35 min lost
9:55  Start fails, version of Node not written down  15 min lost
10:20 Works! Tests are quick                         happy
11:00 Which environment may I use? Three answers     confused
13:30 Deployed                                       proud

Costs time and helps nobody   access, version, environments
Necessary, but hard           the rules for invoices
Repair first                  README, version file (2 hours of work)`, [free.contextual, free.doraDocs]),
  8: extra("Template: who takes care of what?", "Fill it in with all groups in one room. The empty fields and the double ones are your agenda.", "template", `                              Product team  Platform  SRE / Operations
Write and test the service    ____          ____      ____
Pipeline template             ____          ____      ____
Pipeline of a single service  ____          ____      ____
Define SLOs                   ____          ____      ____
On-call for the service       ____          ____      ____
On-call for the platform      ____          ____      ____
Lead large incidents          ____          ____      ____
Cluster updates               ____          ____      ____

L = leads   H = helps   I = is informed`, [free.devEffectiveness, free.topologies]),
  9: extra("Template: a team charter", "Write it before you hire people. The limits are at least as important as the tasks.", "template", `PLATFORM TEAM                               Valid until: ____

Why we exist         ____ (one sentence, from the user's view)
Our users            ____
We're responsible for ____
We aren't            ____
How we decide        ____
How we work with teams Self-service first, help when needed, never forced
How we notice success ____ (3 numbers with starting values)
Sponsor              ____
People and skills    Have: ____   Missing: ____`, [free.teamApi, free.teamSize]),
  10: extra("Checklist: ready for Phase 2?", "Show your answers to one developer. If they nod, you're on the right way.", "checklist", `[ ] I know the three biggest obstacles, with numbers
[ ] I've spoken with at least five developers
[ ] The vision fits on one page
[ ] It says what we won't build
[ ] There's a sponsor who really defends it
[ ] Starting values are measured
[ ] Every team knows who takes care of what

Still open: ____        I'll ask: ____        Until: ____`, [free.platformPrereq, free.doraPlatform]),
  11: extra("Template: where do developers find things today?", "Take a new colleague's typical questions and look for the answer yourself. Stop the time.", "template", `Question                            Place           Minutes  Correct?
Who owns the order service?         ____            ____     ____
How do I start it on my computer?   ____            ____     ____
What does its API look like?        ____            ____     ____
Is it running well at the moment?   ____            ____     ____
How do I create a new service?      ____            ____     ____
Whom do I call at night?            ____            ____     ____

Total: ____ minutes. The portal should answer these six first`, [free.backstageCatalog, free.journeyMaps]),
  12: extra("Example: describe a whole system", "One file per service is a good beginning. With a system and an API, others also see how everything belongs together.", "yaml", `apiVersion: backstage.io/v1alpha1
kind: System
metadata:
  name: checkout
spec:
  owner: group:default/checkout
---
apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  name: orders
  description: Accepts orders and stores them
  annotations:
    backstage.io/techdocs-ref: dir:.
  links:
    - url: https://runbooks.example.com/orders
      title: Runbook
spec:
  type: service
  lifecycle: production
  owner: group:default/checkout
  system: checkout
  providesApis: [orders-api]
  dependsOn: ["resource:default/orders-db"]`, [free.backstageStart, free.backstageCatalog]),
  13: extra("Template: clarify who owns what", "Go through the list with the team leads. A service without an owner either gets one or an end date. The numbers are invented.", "template", `Service      Owner    Last change  Used by   On-call  Decision
orders       checkout yesterday    5 teams   yes      fine
old-export   ?        2 years ago  1 job     no       who uses it? 12 May
mail-gateway 2 teams  last month   all       partly   goes to platform
____         ____     ____         ____      ____     ____

Rules
- The owner is a team, never a person
- Without an owner: no new permissions, after 60 days switch it off
- The entry is in the repository of the service, next to the code`, [free.codeowners, free.teamApi]),
  14: extra("Checklist: before you publish a template", "Let somebody create a service with it who doesn't know it. The best test is a real new project.", "checklist", `[ ] At most five questions, with sensible defaults
[ ] After 15 minutes, something runs in the test environment
[ ] Pipeline is green without any changes
[ ] Includes a test, logs, metrics, a health check
[ ] Owner and catalogue entry are created automatically
[ ] README explains the first three steps
[ ] No secrets inside, no "TODO" left over
[ ] We know how existing services get updates
[ ] Our own pipeline tests the template every night
[ ] It says who maintains it and where to ask`, [free.platformPrereq, free.techWriting]),
  15: extra("Example: an API description that helps", "Examples and errors are what people miss most often. This is a small and complete file.", "yaml", `openapi: 3.1.0
info:
  title: Orders
  version: 1.4.0
  description: Read orders. Questions go to the chat channel team-checkout
paths:
  /orders/{id}:
    get:
      operationId: getOrder
      summary: Read one order
      parameters:
        - { name: id, in: path, required: true, schema: { type: integer }, example: 42 }
      responses:
        "200":
          description: The order
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Order" }
              example: { id: 42, status: shipped }
        "404":
          description: There is no order with this ID, or you may not see it
components:
  schemas:
    Order:
      type: object
      required: [id, status]
      properties:
        id: { type: integer }
        status: { type: string, enum: [open, paid, shipped] }`, [free.openapiLearn, free.aip]),
  16: extra("Template: the README and the runbook", "These two pages answer most questions. Write down the commands so that they can be copied.", "markdown", `# Orders

Accepts orders from the shop. Owner: team checkout, chat #team-checkout

## Start it on your computer
1. ____
2. Open http://localhost:3000/health. You should see "ok"

## How it works
One picture, three sentences. Why is it built this way?

## Make a change
Where are the tests, how do I deploy, how do I go back?

---

# Runbook: orders are not processed

**You notice:** alert "OrdersStuck" or calls from support
**Check first:** ____ (command and what a good answer looks like)
**Then:** ____
**Doesn't help?** Call ____
**Last tested:** ____ by ____`, [free.diataxis, free.techWriting]),
  17: extra("Template: build, buy or combine?", "Calculate over three years. An open-source tool costs no licence, but it does cost working time.", "template", `                                Weight  Backstage  Product  Only a wiki
Solves our 3 most important       5      ____       ____     ____
questions (Day 11)
First useful version in weeks     4      ____       ____     ____
Fits our own tools                3      ____       ____     ____
Costs for 3 years                 4      ____       ____     ____
  licence per year                       ____       ____     ____
  people who look after it               ____       ____     ____
We can leave again                2      ____       ____     ____
Result                                   ____       ____     ____

Try the best two for two weeks with one team`, [free.backstageStart, free.boring]),
  18: extra("Example: agree on names and tags", "Only a few tags, and with fixed values. A field where anyone can write anything won't help the search.", "example", `Tag           Allowed values                       Needed for
owner         name of the team in the catalogue    all questions
domain        checkout, search, accounts, shared   overview
lifecycle     experimental, production, deprecated warnings
data          public, internal, personal           security
tier          1, 2, 3                              on-call, backup

Name      <domain>-<task>, for example checkout-orders
          not: new-service2, kims-test
Checked   automatically in the pull request
Search    Every month, look at the 20 searches without a result`, [free.backstageCatalog, free.otelNames]),
  19: extra("Example: 30 days until the first teams use it", "Start with a problem that hurts today. Without it, a portal is just another page to look at. The numbers are invented.", "example", `Week 1  Two teams that want it. Which question annoys them the most?
        Measure how long it takes today
Week 2  Solve only this one question. Sit next to them when they try it
Week 3  Repair what got in their way. Import the services of 5 teams
Week 4  The two teams show it to the others, 15 minutes

Good signs                         Bad signs
Come back without a reminder       Only open it in our meetings
Send corrections                   Entries get old
Ask "Can it also do...?"           "I'll just ask Tom"

Goal: 15 of 80 developers use it every week`, [free.doraUsers, free.momTest]),
  20: extra("Template: suggestion for a portal", "One page for the person who decides. Take the numbers from Day 11 and Day 17.", "template", `SUGGESTION: Developer portal

Problem           Developers search ____ hours per week (measured on ____)
Suggestion        ____
First version     Answers only: ____, ____, ____
Costs             ____ people for ____ weeks, then ____ per month
Compared with     ____ and "do nothing"
Success           After 3 months: ____ from ____ to ____
We stop if        ____
Biggest risk      Outdated content. So: ____
We need from you  ____ by ____`, [free.executives, free.techDocs]),
  21: extra("Template: your platform on one page", "Write down what you have today, including what's done by hand. An empty field isn't always a gap that you have to fill.", "template", `Layer                Today            Self-service?  Biggest problem
What developers see  ____             yes / no       ____
(portal, CLI, API)
Build and deliver    ____             yes / no       ____
(pipelines, GitOps)
Resources            ____             yes / no       ____
(databases, queues)
Foundation           ____             yes / no       ____
(cluster, network)
Runs through all     Security ____  Monitoring ____  Costs ____

Next quarter, we improve only: ____`, [free.cncfLandscape, free.msPlatform]),
  22: extra("Template: describe a golden path", "Support it well, but let teams leave it. If many do, the path is wrong and not the teams.", "template", `GOLDEN PATH: Web service with a database

For            Services that ____     Not for ____
You decide     Name, owner, size
Already decided Language, pipeline, logs, monitoring, sign-in
Time           From zero to production in ____ hours
Steps          1. ____  2. ____  3. ____
We promise     Updates, help, security repairs
If you leave it You take care of ____ yourself. Tell us why

Used by ____ of ____ new services this year. Left by: ____ because ____`, [free.platformPrereq, free.backstageTemplates]),
  23: extra("Example: from ticket to self-service", "Begin with the request that comes most often. Automate the normal case, and let people decide only about the special ones. The numbers are invented.", "example", `REQUEST: PostgreSQL database for a service    Today: 4 days, 11 per month

The team enters    name, owner, size S/M/L, contains personal data?
Set automatically  region, encryption, backup, network, tags, costs centre
Goes through alone test environments, size S and M
Needs a person     size L, personal data        (answer within one day)
The team receives  address, access through the secret store, dashboard
Limits             test databases are deleted after 30 days, with a warning
Costs              shown before the click: S about 25 EUR per month

Success: under 10 minutes for 9 of 10 requests`, [free.platformPaper, free.crossplane]),
  24: extra("Example: the same file, two environments", "With Score, the developer describes what the service needs. Locally it becomes Docker Compose, and later Kubernetes.", "bash", `# Create a first example and look at it
score-compose init
cat score.yaml

# On your computer: a container and a real database
score-compose generate score.yaml --image=orders:dev
docker compose up -d

# For Kubernetes: the same score.yaml, a different result
score-k8s init
score-k8s generate score.yaml --image=registry.example.com/orders:1.4.0
kubectl apply -f manifests.yaml

# Ask yourself: what does a developer no longer have to know?`, [free.score, free.twelveFactor]),
  25: extra("Example: a preview environment per pull request", "Argo CD creates one for every open pull request with the label \"preview\" and removes it afterwards.", "yaml", `apiVersion: argoproj.io/v1alpha1
kind: ApplicationSet
metadata:
  name: shop-previews
  namespace: argocd
spec:
  goTemplate: true
  goTemplateOptions: ["missingkey=error"]
  generators:
    - pullRequest:
        requeueAfterSeconds: 120
        github:
          owner: example
          repo: shop
          labels: [preview]
          tokenRef: { secretName: github-token, key: token }
  template:
    metadata:
      name: "shop-pr-{{.number}}"
    spec:
      project: previews
      source:
        repoURL: https://github.com/example/shop
        targetRevision: "{{.head_sha}}"
        path: deploy/preview
      destination:
        server: https://kubernetes.default.svc
        namespace: "shop-pr-{{.number}}"
      syncPolicy:
        automated: { prune: true, selfHeal: true }
        syncOptions: [CreateNamespace=true]`, [free.argoStart, free.twelveFactor]),
  26: extra("Example: change a table without downtime", "The old and the new version of the program run at the same time for a while. So every single step has to fit both.", "sql", `-- GOAL: split "name" into first_name and last_name

-- Release 1: only add. The old program doesn't notice anything
ALTER TABLE customers ADD COLUMN first_name text, ADD COLUMN last_name text;

-- Release 2: the program writes both, but still reads "name"

-- Then fill in old rows in small parts, repeat until 0 rows change
UPDATE customers
SET first_name = split_part(name, ' ', 1),
    last_name  = substr(name, length(split_part(name, ' ', 1)) + 2)
WHERE id IN (SELECT id FROM customers WHERE first_name IS NULL LIMIT 1000);

-- Release 3: the program reads the new columns. Watch it for a week

-- Release 4: only now remove the old one
ALTER TABLE customers DROP COLUMN name;

-- Careful: names don't always have two parts. Ask your users first`, [free.evoDb, free.doraDb]),
  27: extra("Example: secrets from a store into Kubernetes", "Only the reference is in Git, never the value. The External Secrets Operator fetches it and renews it every hour.", "yaml", `apiVersion: external-secrets.io/v1
kind: ExternalSecret
metadata:
  name: orders-db
  namespace: checkout
spec:
  refreshInterval: 1h
  secretStoreRef:
    kind: ClusterSecretStore
    name: company-vault
  target:
    name: orders-db
  data:
    - secretKey: password
      remoteRef:
        key: checkout/orders-db
        property: password`, [free.owaspSecrets, free.twelveFactor]),
  28: extra("Template: how hard would it be to leave?", "Leaving costs work, and so does staying independent. Compare both before you build a layer of your own around everything.", "template", `Service           What do we gain?   Leaving takes  How likely?  Decision
Object storage    simple, cheap      days           low          use it
Managed database  no night calls     weeks          low          use it
Own event service ____               months         ____         ____
Sign-in           ____               ____           ____         ____

[ ] We can export all our data, and we've tried it once
[ ] Infrastructure is described as code
[ ] We know the notice periods in the contract
[ ] A second cloud has a real reason: law, customer, purchase.
    "Just in case" isn't one`, [free.multicloud, free.boring]),
  29: extra("Template: a contract with your users", "Write down what people already rely on. It's a promise, so promise only what you can keep. The limits are only examples, so agree on your own.", "template", `PLATFORM SERVICE: Databases                      Version 2.1

You can expect     Available 99.5% per month
                   New database in under 10 minutes
                   Backup every night, restored once a month as a test
We expect          An owner in the catalogue, access only by secret store
Changes            New options: at any time
                   Changes that break something: 90 days' notice, a guide,
                   and we help
Old version        Works for 6 months after the new one
Something's wrong  Chat ____ in working hours, on-call for tier 1
How we're doing    Dashboard ____`, [free.semver, free.aip, free.slo]),
  30: extra("Template: check your architecture", "Explain your drawing to a developer and to somebody from operations. Write down where you begin to hesitate.", "template", `A NEW SERVICE GOES THROUGH YOUR DRAWING

Developer does     What happens behind it      What if it fails?
Clicks "new"       ____                        ____
Pushes code        ____                        ____
Needs a database   ____                        ____
Goes live          ____                        ____
Is woken at night  ____                        ____

[ ] Each box has an owner
[ ] I can name two boxes that we could leave out
[ ] The platform can be down, and services continue to run
[ ] First version possible with ____ people in ____ weeks`, [free.c4, free.cncfMaturity]),
  31: extra("Example: a clear and fast pipeline", "Independent checks run at the same time, and old runs stop as soon as there's a new push. This often saves half of the time.", "yaml", `name: ci
on:
  pull_request:
  push:
    branches: [main]

concurrency:
  group: ci-\${{ github.ref }}
  cancel-in-progress: \${{ github.event_name == 'pull_request' }}

permissions:
  contents: read

jobs:
  check:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    strategy:
      fail-fast: false
      matrix:
        task: [lint, typecheck, test, build]
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: lts/*
          cache: npm
      - run: npm ci
      - run: npm run \${{ matrix.task }}`, [free.doraCi, free.sweCi, free.trunk]),
  32: extra("Example: a first Argo CD application", "Argo CD compares Git with the cluster and corrects differences. This one uses the official example repository, so you can try it at once.", "yaml", `apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: guestbook
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/argoproj/argocd-example-apps.git
    targetRevision: HEAD
    path: guestbook
  destination:
    server: https://kubernetes.default.svc
    namespace: guestbook
  syncPolicy:
    automated:
      prune: true     # what is deleted in Git disappears here too
      selfHeal: true  # changes by hand are undone
    syncOptions:
      - CreateNamespace=true

# Try it: kubectl -n guestbook scale deployment guestbook-ui --replicas=3
# What happens after a few seconds, and why?`, [free.argoStart, free.killercoda]),
  33: extra("Cheat sheet: which strategy fits?", "The way back is more important than the way forward. Try it before you need it. The limits are only examples, so agree on your own.", "example", `               Good for                 Way back        Costs
Rolling        Most services            a few minutes   nothing extra
Blue-green     Big jumps, few releases  seconds         double capacity
                                                        for a short time
Canary         Many users, good metrics seconds, only   tools, metrics
                                        few affected
Feature flag   New functions            seconds, without old flags must
                                        a deployment    be cleaned up

EXAMPLE CANARY  5% for 10 min -> 25% for 10 min -> 100%
STOP IF         errors over 1%, or answers 20% slower than the old version

Not solved by any of them: changes to the database (see Day 26)`, [free.canary, free.blueGreen]),
  34: extra("Example: one workflow for all repositories", "The platform team maintains the first file. Every team needs only the short second one.", "yaml", `# example/workflows/.github/workflows/service.yaml
name: service
on:
  workflow_call:
    inputs:
      node-version: { type: string, default: lts/* }
      run-e2e: { type: boolean, default: false }

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: "\${{ inputs.node-version }}", cache: npm }
      - run: npm ci
      - run: npm test
      - if: inputs.run-e2e
        run: npm run test:e2e
---
# .github/workflows/ci.yaml in the repository of each team
name: ci
on: pull_request
jobs:
  service:
    uses: example/workflows/.github/workflows/service.yaml@v2
    with: { run-e2e: true }`, [free.ghOidc, free.ghSecure]),
  35: extra("Example: one repository or many?", "The structure doesn't solve a problem between teams. Look at how often you really change several projects together.", "example", `Count in your last 50 changes                          Result
Needed changes in more than one repository             ____
Waited because of a new version of a shared library    ____
Broke another team without anyone noticing             ____

Many of these? One repository can help. You then need
[ ] Builds only what is affected    nx affected -t build
[ ] A shared cache for results      goal: over 80% from the cache
[ ] Clear owners per folder         CODEOWNERS
[ ] Someone who maintains the build

Hardly any? Keep separate repositories, and make good templates`, [free.doraTrunk, free.codeowners]),
  36: extra("Example: a small and traceable image", "Two stages keep the build tools out of the result. For production, address the image by its digest and never by \"latest\".", "dockerfile", `FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM gcr.io/distroless/nodejs24-debian13:nonroot
WORKDIR /app
ARG GIT_COMMIT
LABEL org.opencontainers.image.revision=$GIT_COMMIT
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
CMD ["dist/server.js"]

# Build:   docker build --build-arg GIT_COMMIT=$(git rev-parse HEAD) -t orders:1.4.0 .
# Rules:   a version is never overwritten
#          unused images are deleted after 90 days, released ones stay
#          the same image goes through test and production`, [free.dockerBuild, free.semver, free.trivy]),
  37: extra("Template: which gate stops what?", "Every gate costs time for everyone, every day. Keep only those that have really prevented something. The numbers are invented.", "template", `Gate                 Stops or warns?  Time    Stopped in 3 months  Keep?
Unit tests           stops            3 min   41 changes           yes
Contracts            stops            1 min   6                    yes
Critical holes       stops            2 min   3                    yes
Coverage 80%         stops            -       19, no real bug      warn only
Approval by meeting  stops            2 days  0                    remove
____                 ____             ____    ____                 ____

Exceptions: who may allow them, for how long, where is it written down?`, [free.pactHow, free.doraChange]),
  38: extra("Example: from the commit to the version number", "If commits follow a pattern, a tool can create the version and the list of changes. This is what comes out of it.", "example", `Commit message                               New version
fix: round prices correctly                  1.4.0 -> 1.4.1
feat: pay by invoice                         1.4.1 -> 1.5.0
feat!: remove the old /v1 address            1.5.0 -> 2.0.0
docs: explain the setup                      no new version

FOR USERS, NOT FOR DEVELOPERS

## 1.5.0, 14 March
### New
- You can now pay by invoice
### Fixed
- Prices with three decimals were rounded incorrectly
### Please note
- The address /v1 will be removed on 1 June. This is how you switch: ____`, [free.doraDeploy, free.doraBatches, free.changelog]),
  39: extra("Example: a pipeline without stored cloud keys", "The pipeline proves who it is and gets access for a short time. Actions are pinned to a commit, because somebody could move a tag later.", "yaml", `name: deploy
on:
  push:
    branches: [main]

permissions: {} # nothing by default

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    permissions:
      contents: read
      id-token: write # only for signing in to the cloud
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: aws-actions/configure-aws-credentials@789683517d297d8e6dae7a179e3ab5483a61a739 # v6.3.3
        with:
          role-to-assume: arn:aws:iam::123456789012:role/deploy-orders
          aws-region: eu-central-1
      - run: ./deploy.sh`, [free.ghOidc, free.owaspCicd]),
  40: extra("Template: pipeline audit", "Give 0 (missing), 1 (partly) or 2 (good) points. Begin where the points are low and the damage would be large.", "template", `SERVICE:                                            Points   Next step
Under 10 minutes until the first answer             ____     ____
Red means a real problem in at least 9 of 10 cases  ____     ____
The same build goes through all environments        ____     ____
Deployment without manual steps                     ____     ____
Going back takes under 5 minutes, and we've tried it ____    ____
No permanent cloud keys                             ____     ____
Actions and images are pinned                       ____     ____
Someone notices if the pipeline is broken           ____     ____
                                            Total   ____ of 16`, [free.doraDeploy, free.scorecard]),
  41: extra("Example: your first Terraform without a cloud account", "It creates a random name and a file on your computer. This way, you can practise plan, apply and destroy without any costs.", "hcl", `terraform {
  required_providers {
    random = { source = "hashicorp/random", version = "~> 3.6" }
    local  = { source = "hashicorp/local", version = "~> 2.5" }
  }
}

resource "random_pet" "name" {
  length = 2
}

resource "local_file" "greeting" {
  filename = "\${path.module}/hello.txt"
  content  = "My first resource is called \${random_pet.name.id}\\n"
}

output "name" {
  value = random_pet.name.id
}

# terraform init, then terraform plan, then terraform apply
# Change hello.txt by hand and run terraform plan again. What do you see?
# In the end: terraform destroy`, [free.terraform, free.tfStyle]),
  42: extra("Checklist: read a plan before you apply it", "Most accidents were already visible in the plan. Take a minute for the last line.", "checklist", `terraform fmt -check -recursive
terraform validate
terraform plan -out=change.tfplan
terraform show change.tfplan          # read it, then
terraform apply change.tfplan         # exactly this plan

[ ] Am I in the right account and the right workspace?
[ ] Does "destroy" or "must be replaced" appear? Why?
[ ] Databases and storage: prevent_destroy = true
[ ] Are there changes that I didn't expect? Did somebody work by hand?
[ ] The state is stored centrally, encrypted and locked
[ ] No secrets in the code (they may still be in the state!)
[ ] "Plan: 1 to add, 0 to change, 0 to destroy" fits my change`, [free.terraform, free.tfStyle]),
  43: extra("Example: company rules as a component", "Teams choose only what really differs. Encryption, tags and protection against public access are always included.", "typescript", `import * as aws from "@pulumi/aws";
import * as pulumi from "@pulumi/pulumi";

interface StorageArgs {
  owner: string;
  keepDays?: number;
}

export class SafeStorage extends pulumi.ComponentResource {
  readonly bucketName: pulumi.Output<string>;

  constructor(name: string, args: StorageArgs, opts?: pulumi.ComponentResourceOptions) {
    super("company:storage:SafeStorage", name, {}, opts);
    const child = { parent: this };

    const bucket = new aws.s3.Bucket(name, { tags: { owner: args.owner } }, child);
    new aws.s3.BucketPublicAccessBlock(name, {
      bucket: bucket.id,
      blockPublicAcls: true, blockPublicPolicy: true, ignorePublicAcls: true, restrictPublicBuckets: true,
    }, child);
    new aws.s3.BucketLifecycleConfiguration(name, {
      bucket: bucket.id,
      rules: [{ id: "cleanup", status: "Enabled", filter: {}, expiration: { days: args.keepDays ?? 90 } }],
    }, child);

    this.bucketName = bucket.id;
    this.registerOutputs({ bucketName: this.bucketName });
  }
}

// What a team writes: new SafeStorage("reports", { owner: "checkout" });`, [free.pulumi, free.tfModules]),
  44: extra("Example: the interface for your developers", "Decide first what a team has to write. This definition offers a namespaced database with three sizes. How it's built comes later, in a Composition.", "yaml", `apiVersion: apiextensions.crossplane.io/v2
kind: CompositeResourceDefinition
metadata:
  name: databases.platform.example.org
spec:
  scope: Namespaced
  group: platform.example.org
  names: { kind: Database, plural: databases }
  versions:
    - name: v1alpha1
      served: true
      referenceable: true
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              required: [size]
              properties:
                size: { type: string, enum: [small, medium, large] }
                backupDays: { type: integer, minimum: 1, maximum: 35, default: 7 }
---
# This is all that a team has to write
apiVersion: platform.example.org/v1alpha1
kind: Database
metadata: { name: orders, namespace: checkout }
spec: { size: small }`, [free.crossplane, free.killercoda]),
  45: extra("Example: check infrastructure in five steps", "Cheap checks come first. Only the last step costs money, so it runs every night and not for every change.", "bash", `# 1. Seconds: is it formatted and valid?
terraform fmt -check -recursive
terraform init -backend=false && terraform validate

# 2. Seconds: known mistakes, for example public storage
checkov -d . --compact --quiet

# 3. Under a minute: our own rules (see Day 48 of the Quality track)
terraform test

# 4. A minute: what would change? A person reads it in the pull request
terraform plan -out=change.tfplan

# 5. Every night, in a separate test account: really build, check, delete
#    Set a budget alert, in case the deleting fails`, [free.tfTests, free.terratest]),
  46: extra("Example: a module that's easy to use", "Few inputs with checks and descriptions, and safe defaults. If each option of the provider is an input, the module doesn't help anyone.", "hcl", `variable "name" {
  description = "Name of the service, for example orders"
  type        = string
  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{2,20}$", var.name))
    error_message = "Use 3 to 21 characters: small letters, digits and hyphens."
  }
}

variable "size" {
  description = "small for tests, medium for most services, large after a talk with us"
  type        = string
  default     = "small"
  validation {
    condition     = contains(["small", "medium", "large"], var.size)
    error_message = "Choose small, medium or large."
  }
}

locals {
  storage_gb = { small = 20, medium = 100, large = 500 }[var.size]
}

output "storage_gb" {
  description = "Storage the service gets, in GB"
  value       = local.storage_gb
}

# Belongs in the README: smallest example, all inputs, version, contact`, [free.tfStyle, free.semver]),
  47: extra("Example: costs in the pull request", "The best moment for a question about money is before the merge. Agree on a limit, so that small changes go through without a discussion. The numbers are invented.", "example", `COMMENT IN THE PULL REQUEST (created by a tool such as Infracost)

  Database medium -> large           + 310 EUR per month
  Test environment, only daytime     -  95 EUR per month
  Together                           + 215 EUR per month  (+8%)

OUR RULES
  under  50 EUR    nothing to do
  up to 500 EUR    write a reason in the pull request
  above            talk with ____ beforehand

Every resource has the tags: owner, service, environment
Without tags, the pipeline stops`, [free.opencost, free.finops]),
  48: extra("Example: a rule with a reason and a test", "Conftest checks the plan of Terraform against this rule. Explain in the message how to solve it.", "rego", `package main

import rego.v1

needs_owner := {"aws_s3_bucket", "aws_db_instance"}

deny contains message if {
	some change in input.resource_changes
	change.type in needs_owner
	change.change.actions != ["delete"]
	not change.change.after.tags.owner
	message := sprintf(
		"%s has no tag 'owner'. Add tags = { owner = \\"your-team\\" }",
		[change.address],
	)
}

# terraform show -json change.tfplan > plan.json
# conftest test plan.json --policy policy/
# First only show it for two weeks, then stop the merge`, [free.ccm, free.checkov]),
  49: extra("Template: divide a huge configuration", "Put things together that change together and belong to the same team. Move them step by step, and never all at once.", "template", `Part             Owner      Changes      If it breaks         Own state?
Network          platform   2x a year    everything stops     yes
Cluster          platform   monthly      many services        yes
Database orders  checkout   monthly      one service          yes
DNS entries      all        daily        one address          yes

Order: from what changes rarely to what changes often
[ ] Plan before the move shows no changes
[ ] Backup of the state
[ ] Move one part, with "moved" or "import" blocks
[ ] Plan in both parts shows no changes
[ ] Connections only through outputs, not through someone else's state
[ ] A plan takes less than ____ minutes`, [free.tfModules, free.doraBatches]),
  50: extra("Checklist: is your module ready for others?", "Give it to another team without explaining anything. If they need you, something is missing.", "checklist", `[ ] First use in under 15 minutes with the example in the README
[ ] At most 8 inputs, each with a description and a check
[ ] Safe without any settings: encrypted, not public, with a backup
[ ] Tests for the good case and for wrong inputs
[ ] An example that the pipeline really runs
[ ] Version number and list of changes
[ ] Upgrade from the last version has been tried
[ ] terraform destroy cleans up everything
[ ] Owner, and how to ask for help
[ ] Used by at least two teams before it's called 1.0`, [free.tfTests, free.tfModules, free.terratest]),
};
