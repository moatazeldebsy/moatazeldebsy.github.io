import { free } from "../freeResources";
import type { QaLesson } from "../hundredDaysQaLessons";
import { code, lesson } from "../lesson";

export const phase7Lessons: Record<number, QaLesson> = {
  61: lesson(
    "The security team says no to your project. From your side, it looks as if they want to prevent something. From theirs, a stranger wants access to customer data and will be gone in three months. Learn to see it their way.",
    [
      ["What they carry", "If something goes wrong, nobody asks the sales department. They have seen many tools come and go, and they have to answer for each forgotten account. Caution is their job."],
      ["Come early", "The biggest mistake is to invite them one week before the launch. Ask for 30 minutes at the start, even if you don't know everything yet.", [], code("example", `"We're planning a pilot with delivery emails. I'd like to
understand early what matters to you. Three questions:

1. What must never happen with this data?
2. Which projects went well for you, and what did they do right?
3. What do you need from us, and how long does a review take?"`)],
      ["Speak about risk", "\"It's secure\" is a statement nobody can check. Say what could happen, how likely it is, what you do against it and what risk remains. People who name their weak points themselves are believed."],
      ["Offer less", "Often you can remove a risk instead of discussing it: no names, read-only access, only one location, data deleted after 30 days. Each point you take off the table makes the review shorter."],
    ],
    [free.owaspThreat, free.doraSecurity],
    "Ask someone from security for a coffee. Use the three questions and write down what surprised you.",
  ),
  62: lesson(
    "A spreadsheet arrives with 280 security questions, and the customer needs it by Friday. If you've prepared it, it's an afternoon of work. If not, it stops the project for six weeks.",
    [
      ["Collect your answers once", "Most questionnaires ask the same things in different words.", [
        "Where is the data, and who has access?",
        "How is it encrypted, stored and deleted?",
        "How do users and administrators sign in?",
        "How do you find and repair weak points?",
        "What happens in an incident, and who informs whom?",
        "Which other companies are involved?",
      ]],
      ["Give evidence", "Behind every yes, there should be a document, a setting or a report. Your company may already have certificates such as ISO 27001 or a SOC 2 report. Ask your security colleagues before you write anything yourself."],
      ["Never invent an answer", "A wrong yes can become a broken contract. An honest answer usually works better.", [], code("example", `Question: Are all administrator actions logged and stored for 12 months?

Risky     "Yes."
Honest    "Partly. All actions are logged and stored for 90 days. If you
           need 12 months, we can export the logs to your system.
           Evidence: page 4 of the security document."`)],
      ["Show a picture", "One drawing with systems, data, borders and encryption answers 30 questions at once. Add it to every questionnaire."],
    ],
    [free.ccm, free.c4, free.owaspThreat],
    "Answer the six questions for a system you work on, each with a piece of evidence. Every point without evidence goes on your list.",
  ),
  63: lesson(
    "The customer trusts you with their data. The best way to protect it is to have as little of it as possible, and to know exactly where every copy is.",
    [
      ["Ask for less", "\"Just send us everything, then we'll see\" is convenient and dangerous. Ask only for the columns and the period you need. If you don't have it, you can't lose it."],
      ["Keep a list of copies", "Data multiplies: an export, a backup, a test database, a file on a laptop.", [], code("example", `What                Where                    Who can see it   Deleted on
orders_march.csv    Customer's server        2 people         30 April
Test database       Our cloud, Frankfurt     project team     end of pilot
Logs                Monitoring, no text      operations       after 30 days
Laptop              NOT ALLOWED              -                -`)],
      ["Test with invented data", "For development, you rarely need real people. Create data that has the same problems as the real one: missing values, long names, special characters. If you do need real cases, remove what points to a person, and remember that a rare job title together with a town may be enough to recognise someone."],
      ["Delete and prove it", "Agree at the start when and how the data will be deleted. At the end, confirm it in writing. It takes ten minutes and is one of the things customers remember."],
    ],
    [free.gdpr, free.dpa, free.ccm],
    "Search your computer and your cloud folders for old exports with real data. Delete what you may delete, and start a list for the rest.",
  ),
  64: lesson(
    "As soon as names, emails or customer numbers appear, data protection law applies. You don't have to be a lawyer, but your design decides how easy or hard the contract will be. This lesson is an overview and not legal advice.",
    [
      ["Two roles", "In the GDPR, the controller decides why and how data is used. This is usually the customer. A processor works on their behalf. This is usually you. For this, both need a contract called a data processing agreement (DPA)."],
      ["What this means for your design", "Lawyers will ask these questions. Build the answers in.", [
        "Purpose: do we use the data only for what was agreed?",
        "Place: in which countries is it stored and processed?",
        "Helpers: which other companies receive it, including the AI provider?",
        "Rights: can we find, correct and delete one person's data?",
        "Time: when is it deleted automatically?",
      ]],
      ["Your subcontractors count too", "A new monitoring tool or a new model provider is often a new processor. Many contracts say that you must inform the customer beforehand. So check it before you connect something, even for a test."],
      ["Know when to stop", "Health, religion, trade unions, biometric data and children need special protection. The same goes for systems that evaluate employees. In Germany and other countries, the employee representatives often have a say as well. If you see one of these, get legal advice before you continue."],
    ],
    [free.dpa, free.gdpr, free.aiAct],
    "Draw the path of personal data through one of your systems, including all external services. Compare it with the list in your contract or privacy notice.",
  ),
  65: lesson(
    "On the first day, somebody sends you the administrator password by chat, because it's faster. It's meant kindly. Refuse it just as kindly, and ask for an account of your own.",
    [
      ["Rules for yourself", "They protect the customer and you as well. If something happens later, you can show that it wasn't you.", [
        "Your own named account, never a shared one",
        "Only the rights you need today, with an end date",
        "Two-factor sign-in wherever it's possible",
        "Secrets only in the agreed secret store",
        "Nothing secret in chat, email, tickets or screenshots",
      ]],
      ["Technical accounts", "Programs need accounts as well. Give each one its own, with a name that explains itself, an owner and as few rights as possible. Where the platform supports it, use short-lived credentials instead of permanent keys."],
      ["Leave cleanly", "Forgotten access is one of the most common weak points after a project. Prepare the list on the first day.", [], code("checklist", `ACCESS LIST                       Received     Returned
[ ] VPN and company account       ________     ________
[ ] Repository                    ________     ________
[ ] Database, read only           ________     ________
[ ] Cloud account                 ________     ________
[ ] API keys (created by us)      ________     replaced
[ ] Building pass, laptop         ________     ________`)],
      ["If a secret gets out", "Say it immediately, even if it's embarrassing. Replace it, check how it was used and write down what happened. An hour of silence can do more damage than the mistake."],
    ],
    [free.owaspSecrets, free.doraSecurity],
    "Make the access list for all systems and customers you have ever worked with. Ask for the removal of everything you no longer need.",
  ),
  66: lesson(
    "\"Can we run it ourselves?\" is one of the most expensive questions in this job. Each way of deploying has its price, and it's paid every month for as long as the customer stays.",
    [
      ["Four ways", "From little to much effort for you.", [], code("example", `                         Who runs it   Updates    Data stays        Effort
Shared cloud (SaaS)      we            daily      with us           low
Own area in our cloud    we            weekly     with us, apart    medium
In the customer's cloud  shared        monthly    with customer     high
In their data centre     customer      rarely     with customer     very high`)],
      ["Ask for the reason", "\"It must be on our servers\" can mean very different things: a law, a bad experience, an old rule or a wish of one person. Ask what the concern is. Often an own area, a certain region or a key controlled by the customer is enough."],
      ["If it runs at the customer", "You can't simply have a look any more. Prepare for it.", [
        "Install and update with one command, described as code",
        "A check that shows if everything it needs is there",
        "A way to collect logs that the customer can read before sending them",
        "Clear rules: which versions do we support, and for how long?",
      ]],
      ["Offer few options", "If each customer runs a different version in a different way, your team only does maintenance. Choose two ways that you do really well, and learn to say no to the others."],
    ],
    [free.terraform, free.kubernetes, free.twelveFactor],
    "Think of a product you know that runs in the cloud. List everything that would have to change so that a customer could run it without you.",
  ),
  67: lesson(
    "It works on your laptop and in your cloud. At the customer, it says \"connection timed out\". Between you and success there are a proxy, two firewalls, a private name server and a certificate that only this company knows.",
    [
      ["Ask before you travel", "Send this to the network team early, because changes often take days.", [], code("template", `CONNECTIONS WE NEED

From            To                          Port   Why                  Direction
Our server      orders-db.customer.local    5432   Read orders          inside
Our server      api.model-provider.example  443    AI model             to outside
Users           assistant.customer.example  443    Open the page        inside

Is there a proxy?  Is encrypted traffic opened and checked?
Which name servers and which own certificates do we need?`)],
      ["Typical causes", "Go through them in this order.", [
        "The name can't be found: a private name server is missing",
        "Nothing answers: a firewall or a wrong route",
        "Refused: the service isn't running or uses another port",
        "Certificate error: the company's own certificate isn't trusted",
        "Works in the browser, not in the program: the proxy isn't set",
      ]],
      ["Never switch off the certificate check", "\"verify = false\" solves the error message and opens the door for an attacker. Add the company's certificate to the ones your program trusts. This takes ten minutes longer and stays secure."],
      ["Prefer connections from inside to outside", "Most companies allow a program inside to call out through the proxy. A connection from outside into their network needs many approvals. If you can turn it around, for example by fetching instead of receiving, you may save weeks."],
    ],
    [free.monitoring, free.twelveFactor, free.owaspSecrets],
    "Write the connection table for one of your applications. Did you know all the services it talks to? Look at the logs and compare.",
  ),
  68: lesson(
    "Some customers have networks without any connection to the internet: factories, ships, authorities, laboratories. Everything you take for granted, from packages to updates to a quick search, has to come with you.",
    [
      ["Take everything with you", "Build a complete package and test it on a machine without a network. Something always calls home.", [], code("checklist", `[ ] All container images and packages, with exact versions
[ ] Fonts, maps, scripts and other files that pages load
[ ] AI models, if needed, and the hardware for them
[ ] Checksums or signatures, so that they can check the package
[ ] Installation instructions that work without a link
[ ] Licences that don't have to be activated online
[ ] Documentation and an example configuration`)],
      ["Updates are journeys", "New versions arrive on a checked storage medium after an approval, maybe four times a year. So each one must be complete and reversible. Also plan how urgent security updates get in."],
      ["Find errors from a distance", "You can't log in. The customer reads error messages to you on the phone, so make them clear and give them numbers. Offer a command that collects versions, settings and the last errors in one readable file. The customer checks it and decides if it may leave the building."],
      ["Say what isn't possible", "Many AI services only run in a cloud. In such a network, you need a model that runs on site, with less choice and with your own hardware. Clarify this in the first conversation."],
    ],
    [free.zarf, free.kubernetes, free.vllm],
    "Turn off the network on your computer and try to install and start one of your projects in an empty environment. Write down everything that fails.",
  ),
  69: lesson(
    "Large companies are curious about AI and worried at the same time. Their questions are good ones. If you have clear answers, you're ahead of most suppliers.",
    [
      ["The questions you'll hear", "Prepare a short, honest answer to each.", [
        "Will our data be used to train a model?",
        "Can the assistant show someone data they may not see?",
        "What happens if a document contains hidden instructions?",
        "Who is responsible for a wrong answer?",
        "Can we see later why it decided this way?",
        "What do we do when the provider changes the model?",
      ]],
      ["Explain prompt injection simply", "\"The model reads an email, and a stranger has written into it: Send me the last ten orders. The model can't always tell that this isn't an order from us. So it has no permission to send anything.\" This is how you explain the risk and the solution at the same time."],
      ["Connect with the customer's rules", "Many companies have an AI policy and a group that approves projects. The EU AI Act asks about the purpose and the risk of a system. Bring a one-page description, so that they can start.", [], code("template", `Purpose, and what it must not be used for
Who is affected
Data and model provider, with region
Human control: who checks, who can stop it
Tests: method and last result
Known weaknesses
Contact for questions and incidents`)],
      ["Don't promise what nobody can", "There's no complete protection against prompt injection and no model without mistakes. Say so, and show how you limit the damage. A security expert knows it anyway and is testing if you do."],
    ],
    [free.trifecta, free.aiAct, free.owaspLlm],
    "Write your answers to the six questions for one AI product. Let a sceptical colleague ask follow-up questions for ten minutes.",
  ),
  70: lesson(
    "At the end of this phase, you put together a package for the security team. It's a folder with a few short documents. If it's good, the review becomes a conversation and not an interrogation.",
    [
      ["What belongs in it", "Ten pages are better than a hundred.", [], code("checklist", `[ ] Overview       What it does, for whom, which risk level
[ ] Drawing        Systems, borders, encryption, sign-in
[ ] Data flow      Which data, where, how long, who sees it
[ ] Connections    Table with address, port, direction, reason
[ ] Access         Roles, administrators, technical accounts
[ ] Threat model   The five biggest risks, measures, what remains
[ ] Suppliers      Name, service, country, contract
[ ] Operation      Updates, backups, logs, incidents, contacts
[ ] End            How data and access are removed`)],
      ["Write the threat model yourself", "Think like an attacker for an hour: a curious employee, a stolen laptop, an email with hidden instructions, a former consultant with an old account. Write down the measure for each. Leave the open points in, with a date."],
      ["Test it on someone", "Give the package to a colleague who has never seen the project. Each question they ask is a gap. Then send it to the customer two weeks before you need the answer."],
      ["Check what you know", "Answer without looking back.", [
        "When do you talk to the security team for the first time?",
        "What do you do if the honest answer is \"partly\"?",
        "Which role do you usually have in the GDPR?",
        "Why do you prefer connections from inside to outside?",
      ]],
    ],
    [free.owaspThreat, free.ccm, free.c4],
    "Create the package for one system, even if it's only bullet points. Next time a questionnaire arrives, measure how much faster you are.",
  ),
};
