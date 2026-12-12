import { Audience, Callout, DataTable, ExampleBlock, Flow, Steps } from "@/components/guides/Blocks";
import type { GuideSection } from "@/content/types";

const PROMPT = `You sort customer enquiries for a small online shop.

Read the enquiry and reply with JSON only, in exactly this shape:
{
  "category": "sales" | "support" | "complaint" | "other",
  "urgency": "low" | "medium" | "high",
  "summary": "one sentence, under 25 words",
  "needs_human": true | false
}

Rules:
- "complaint" means the customer is unhappy about something that already happened.
- "sales" means they want to buy, or ask about prices or products.
- "support" means they need help with an existing order or the website.
- Use "high" urgency if money was taken and nothing arrived, if there is a safety or legal worry, or if the customer is very upset.
- Set needs_human to true if the enquiry mentions refunds, legal action, injury, or you are not sure.
- If you are unsure of the category, use "other".
- Do not invent facts. Do not answer the customer. Only classify.

Enquiry:
{{message}}`;

export const part4: GuideSection[] = [
  {
    id: "first-project",
    nav: "Your first project",
    title: "Let’s design your first automation system",
    body: (
      <>
        <Audience who="builders" />
        <Callout title="Please read this first" tone="warning">
          <p>This section is a <strong>design and walkthrough</strong>. No finished n8n workflow has been built or tested for this guide. Use it as a plan to build from, and test your own version carefully.</p>
        </Callout>
        <p><strong>The project:</strong> an AI-powered customer enquiry classification and notification workflow, built in n8n. When a customer submits an enquiry through a form, the workflow understands it, categorizes it, stores it and notifies the right person.</p>
        <Flow
          label="The architecture of your first project."
          steps={[
            { title: "1. Form submission", text: "A customer sends an enquiry." },
            { title: "2. Webhook trigger", text: "The form sends its data to your workflow." },
            { title: "3. Validate input", text: "Check the fields are present and sensible." },
            { title: "4. AI classification", text: "Category, urgency and a summary." },
            { title: "5. Conditional routing", text: "Choose a route by category." },
            { title: "6. Save the record", text: "Add a row to a spreadsheet." },
            { title: "7. Notify the team", text: "Message the right person." },
            { title: "8. Acknowledge the customer", text: "Send a short confirmation." },
          ]}
        />
        <h3>What you need</h3>
        <ul>
          <li>An n8n account (n8n Cloud, or your own installation).</li>
          <li>A simple form that can send data to a web address (a webhook). Many form tools can.</li>
          <li>An account with one AI provider and an API key.</li>
          <li>A Google Sheet to store records.</li>
          <li>A way to notify people, such as Gmail, Slack or Telegram.</li>
        </ul>
        <h3>What goes in</h3>
        <ExampleBlock label="Example input from the form" text={`{
  "name": "Amaka Obi",
  "email": "amaka@example.com",
  "message": "I paid on Monday and my order still hasn't arrived. Nobody answers my calls. I want my money back."
}`} />
        <h3>The stages, one at a time</h3>
        <Steps
          items={[
            { title: "Trigger: a Webhook node", text: <p>The Webhook node gives your workflow an address. n8n provides a <em>test</em> address, which works while you are building and listening for a test event, and a <em>production</em> address, which works once the workflow is published. Point your form at the right one. A common beginner mistake is leaving the form pointed at the test address.</p> },
            { title: "Validate the input", text: <p>Check that name, email and message are present and that the email looks like an email. If something is missing, stop here and send the error down a separate path. Never send broken data to the AI.</p> },
            { title: "AI classification", text: <p>Send the message to an AI model with a short, strict instruction (below) and ask for the answer as JSON. The AI’s job is only to <em>classify</em>. It does not reply to the customer.</p> },
            { title: "Check the AI’s answer", text: <p>Make sure the answer is valid JSON, that <code>category</code> is one of the allowed values, and that required fields exist. If not, treat it as a failure (see “If the AI fails”).</p> },
            { title: "Route by category", text: <p>Use a decision step (for example an IF or Switch node). Complaints go to the support lead, sales enquiries to the sales team, support requests to the help inbox, and anything else to a general inbox. If <code>needs_human</code> is true, add an urgent alert.</p> },
            { title: "Save the record", text: <p>Add a row to the sheet: time, name, email, message, category, urgency, summary and which route was used. This is your log, and later your way of checking how well the AI is doing.</p> },
            { title: "Notify the team and acknowledge the customer", text: <p>Send the team a short message with the summary and a link to the record. Send the customer a plain confirmation, such as “We have received your message and a member of our team will reply.” Do not let the AI promise refunds or deadlines.</p> },
          ]}
        />
        <h3>A sample instruction for the AI</h3>
        <ExampleBlock label="Prompt: classify an enquiry (copy and adapt)" text={PROMPT} />
        <p>The <code>{"{{message}}"}</code> part stands for the customer’s text, which your workflow inserts. The exact way to insert it depends on your tool.</p>
        <ExampleBlock label="Expected structured output" text={`{
  "category": "complaint",
  "urgency": "high",
  "summary": "Paid on Monday, order not delivered, wants a refund; cannot reach support.",
  "needs_human": true
}`} />
        <h3>If the AI fails</h3>
        <p>It will, sometimes. Plan for it:</p>
        <ul>
          <li>If the AI service returns an error, retry once or twice after a short wait.</li>
          <li>If the answer is not valid JSON, or the category is unknown, send the enquiry to the <strong>general inbox as “needs review”</strong>. Do not lose it.</li>
          <li>Set up an <strong>error workflow</strong> in n8n, which starts with an Error Trigger node, so you are told whenever a run fails.</li>
        </ul>
        <h3>How to test it</h3>
        <DataTable
          caption="Test with all of these before you trust it"
          columns={["Test message", "What you expect"]}
          rows={[
            ["A clear sales question", "Category “sales”; goes to sales."],
            ["The late-order complaint above", "Complaint, high urgency, needs a human."],
            ["A very short message (“hi”)", "Category “other”; no crash."],
            ["A long, messy message with slang or typos", "Still sensible."],
            ["A message in another language", "Check what happens, and decide what you want."],
            ["A form with a missing email", "Stopped at validation."],
            ["Two identical submissions", "Decide whether duplicates are saved twice."],
            ["Break the AI step on purpose", "The failure path and alert work."],
          ]}
        />
        <p>Test with 20 to 50 real or realistic enquiries, read every result yourself, and count how many the AI got wrong.</p>
        <h3>How to improve it later</h3>
        <ul>
          <li>Add a human-approved reply drafted by the AI.</li>
          <li>Add a knowledge base so common questions can be answered (see RAG earlier).</li>
          <li>Ask for the customer’s order number and look up the order.</li>
          <li>Add a weekly summary of enquiry types.</li>
          <li>Use the saved log to refine the prompt.</li>
        </ul>
      </>
    ),
  },
  {
    id: "what-goes-wrong",
    nav: "What can go wrong",
    title: "Automation is not just connecting nodes and hoping for the best",
    body: (
      <>
        <Audience who="builders" />
        <p>A demo that works once is not a reliable system. Real workflows meet bad data, broken connections and surprises. These are the usual problems and what to do about each.</p>
        <DataTable
          caption="Common problems and how to reduce them"
          columns={["Problem", "What it looks like", "How to reduce it"]}
          rows={[
            ["API failures", "A service is down or slow.", "Retry a few times, then alert someone."],
            ["Expired credentials", "A workflow that worked for weeks suddenly stops.", "Note when keys and logins expire; alert on authentication errors."],
            ["Invalid data", "Empty fields, wrong formats.", "Validate input at the start."],
            ["Unexpected user input", "Very long messages, other languages, attempts to trick the AI.", "Limit length, test strange inputs, keep the AI’s power small."],
            ["AI hallucinations", "The AI states things that are not true.", "Give it only approved facts, ask it not to guess, send doubtful cases to a person."],
            ["Wrong classifications", "A complaint labelled as sales.", "Test with real examples, measure, refine the prompt, add a “not sure” option."],
            ["Duplicate runs", "The same event triggers twice and a customer gets two emails.", "Check for repeats, for example by storing a unique ID."],
            ["Rate limits", "A service refuses requests when you send too many.", "Slow down, queue or batch requests."],
            ["Unexpected costs", "AI and automation usage is billed.", "Estimate volume, set spending limits, watch usage."],
            ["Poorly designed prompts", "Vague instructions give vague results.", "Be specific, give rules and examples, ask for a fixed format."],
            ["Failed integrations", "An app changes how it works.", "Check for updates; keep notes on every connection."],
            ["Privacy and security issues", "Data shared with the wrong place or person.", "See the next section."],
            ["Silent failures", "The workflow stops and nobody notices.", "Logging and alerts. Silence should never be assumed to mean success."],
          ]}
        />
        <h3>The safety toolkit</h3>
        <ul>
          <li><strong>Input validation:</strong> check data before using it.</li>
          <li><strong>Error handling:</strong> decide what happens when a step fails.</li>
          <li><strong>Retry logic:</strong> try again after a pause, but not forever.</li>
          <li><strong>Logging:</strong> keep a record of every run.</li>
          <li><strong>Human approval:</strong> put a person in front of risky actions.</li>
          <li><strong>Testing:</strong> try normal, odd and broken inputs.</li>
          <li><strong>Monitoring:</strong> get alerted when something fails.</li>
          <li><strong>Fallback procedures:</strong> know what staff do by hand if the automation is down.</li>
        </ul>
        <Callout title="Test before it goes live" tone="warning">
          <p>Never connect a new workflow to real customers on day one. Run it on test data first, then on a small real sample with a person watching, and only then rely on it.</p>
        </Callout>
      </>
    ),
  },
  {
    id: "responsible",
    nav: "Security and privacy",
    title: "Security, privacy and human control",
    body: (
      <>
        <Audience who="both" />
        <p>When you build a system that handles other people’s information, you are responsible for it. These habits matter from your very first project.</p>
        <ul>
          <li><strong>Customer data privacy.</strong> Collect only what you need. Know where each piece of data is sent, including to the AI provider, and what that provider’s data terms say.</li>
          <li><strong>API key security.</strong> A key is like a password. Store it in the tool’s credential store. Never paste it into a message, a screenshot or a public code repository. If one leaks, replace it at once.</li>
          <li><strong>Permissions.</strong> Give each connection the least access that works. An automation that only reads a sheet should not be able to delete it.</li>
          <li><strong>Data access limits.</strong> Decide who can open the workflow, its logs and its stored records.</li>
          <li><strong>Sensitive information.</strong> Be especially careful with health, financial, legal, identity and children’s data. Think hard about whether it should go to an AI model at all.</li>
          <li><strong>Secure handling of conversations and documents.</strong> Logs and saved chats contain private information. Protect them, and delete them when you no longer need them.</li>
          <li><strong>Compliance.</strong> Businesses may have legal duties about personal data and records, which depend on the country and the industry. Ask the business to check its own obligations. This guide is not legal advice.</li>
        </ul>
        <h3>Where a person must approve</h3>
        <p>Do not allow an AI system to make high-impact decisions alone. A person should approve:</p>
        <ul>
          <li>payments, refunds and anything involving money moving;</li>
          <li>decisions about hiring, admissions, credit or discipline;</li>
          <li>legal, medical or safety advice;</li>
          <li>deleting or changing important records;</li>
          <li>messages sent to many people at once;</li>
          <li>any reply to a distressed or angry customer.</li>
        </ul>
        <Callout title="A good rule" tone="insight">
          <p>The harder an action is to undo, or the more it affects a person’s life or money, the more a human should be involved.</p>
        </Callout>
      </>
    ),
  },
  {
    id: "opportunity",
    nav: "The opportunity",
    title: "Where the opportunity is for automation builders",
    body: (
      <>
        <Audience who="builders" />
        <p>Many businesses have repetitive work but no time or know-how to fix it. People who can understand how a business works, spot where time is lost and build reliable systems can offer real help. That is a genuine opportunity. It is not a shortcut to easy money, and no income is guaranteed.</p>
        <h3>What businesses may need</h3>
        <ul>
          <li>Someone to find inefficient processes and understand how operations really work.</li>
          <li>Workflow design, and connecting the software they already use.</li>
          <li>AI assistants and AI added into business processes.</li>
          <li>Maintenance and improvement over time.</li>
        </ul>
        <DataTable
          caption="Service ideas"
          columns={["Service", "What it does for the business"]}
          rows={[
            ["AI customer support systems", "Faster answers and tidier handovers to staff."],
            ["Lead management automation", "No enquiry gets lost."],
            ["Email and follow-up automation", "Timely, consistent follow-ups."],
            ["Order processing systems", "Fewer manual errors."],
            ["Document processing", "Less manual data entry."],
            ["Reporting automation", "Regular reports without the copy-and-paste."],
            ["Internal business assistants", "Staff find answers faster."],
            ["AI-powered knowledge assistants", "Answers from the company’s own documents."],
            ["Workflow integration and maintenance", "Systems that keep working."],
          ]}
        />
        <h3>Sell the outcome, not the tool</h3>
        <p>Most business owners don’t care about n8n. They care about their problems. Compare:</p>
        <ExampleBlock label="Tool-focused (weak)" text={`"I can build you an n8n workflow."`} />
        <ExampleBlock label="Outcome-focused (strong)" text={`"I can help organize your customer enquiries, identify the type of request, record each complaint, notify the right department and send customers an acknowledgement."`} />
        <h3>Ways to structure the work</h3>
        <ul>
          <li>An initial consultation and process assessment.</li>
          <li>A one-time workflow implementation.</li>
          <li>Integration and setup.</li>
          <li>Monthly maintenance.</li>
          <li>Monitoring and improvement.</li>
          <li>Ongoing support.</li>
        </ul>
        <p>Pricing depends on how complex the work is, what it is worth to the business, how many tools are involved and what support is promised afterwards. Set your own prices from your skills and the value you deliver, and be honest about what you can do. When you are starting out, a first small project or two, a clear scope and written terms matter more than a big price.</p>
        <Callout title="Be realistic" tone="warning">
          <p>Not every beginner can immediately sell large automation systems. Practise on real, small problems, build a few honest examples, and take on work that matches your skill. Also check tool licences, such as n8n’s, before you build a service on them.</p>
        </Callout>
      </>
    ),
  },
];
