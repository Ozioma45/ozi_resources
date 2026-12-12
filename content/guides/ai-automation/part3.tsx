import { Audience, Callout, Compare, DataTable, ExampleBlock, Flow, ToolCards } from "@/components/guides/Blocks";
import type { GuideSection } from "@/content/types";

export const part3: GuideSection[] = [
  {
    id: "tools",
    nav: "The tools",
    title: "What tools do people use to build AI automation systems?",
    body: (
      <>
        <Audience who="both" />
        <p>There is no single tool that does everything. A typical system uses several kinds of tool together, a bit like a kitchen: one tool for chopping, another for heating, another for serving.</p>
        <DataTable
          caption="The main kinds of tool"
          columns={["Kind of tool", "Its job", "Examples"]}
          rows={[
            ["Workflow platform", "Runs the steps and connects the apps.", "n8n, Make, Zapier"],
            ["AI model", "Understands text and writes answers.", "OpenAI, Anthropic Claude, Google Gemini"],
            ["APIs and webhooks", "Let different software talk to each other.", "Built into most modern apps"],
            ["Storage", "Keeps records, history and documents.", "Google Sheets, PostgreSQL, Supabase"],
            ["Business and communication apps", "Where people and customers actually are.", "Gmail, Slack, Telegram, WhatsApp, CRMs"],
          ]}
        />

        <h3>1. Workflow automation platforms</h3>
        <p>These are the “brain stem” of an automation. You pick a trigger, add steps and connect apps, usually on a visual canvas. The three most talked about are below. None is best for everyone.</p>
        <ToolCards
          items={[
            { name: "n8n", tag: "Flexible and technical", href: "https://n8n.io/", text: <p>A visual workflow builder you can use as a hosted service (n8n Cloud) or run on your own server. It gives you a lot of control, including code steps and AI agent building blocks. It takes a little longer to learn.</p> },
            { name: "Make", tag: "Visual and approachable", href: "https://www.make.com/", text: <p>A visual builder where you chain “modules” into “scenarios”. Many people find its canvas easy to follow, and it handles branching well. It is a hosted service.</p> },
            { name: "Zapier", tag: "Quick to start", href: "https://zapier.com/", text: <p>Built around “Zaps”: a trigger followed by actions. It is known for being easy to start with and for connecting to a very wide range of apps. It is a hosted service.</p> },
          ]}
        />
        <DataTable
          caption="A rough comparison. Features and pricing change, so check each tool’s own site"
          columns={["", "n8n", "Make", "Zapier"]}
          rows={[
            ["Ease of use", "Moderate", "Moderate to easy", "Easy to start"],
            ["Flexibility", "High", "High", "Good for common jobs"],
            ["Technical control", "Highest. Can include code.", "Good", "More limited"],
            ["Hosting", "Cloud, or self-hosted on your own server", "Hosted by Make", "Hosted by Zapier"],
            ["Learning curve", "Steeper at first", "Gentle", "Gentlest"],
            ["Suits", "Complex, multi-step and custom systems", "Visual, multi-branch workflows", "Quick wins and simple chains"],
          ]}
        />
        <Callout title="Why n8n is worth learning first (if you want to build)">
          <p>n8n is a good place to learn because you can see the data at every step, add small pieces of code when you need to, call any web service, and later run it yourself. The skills carry over to other platforms, because triggers, actions, data mapping and APIs work in much the same way everywhere. It is a choice, not a rule. If a client already uses Make or Zapier, use that.</p>
        </Callout>
        <Callout title="A licence note if you plan to work for clients" tone="warning">
          <p>n8n’s self-hosted Community edition is free to use under its own licence, and that licence has rules. According to n8n’s licence FAQ, using it to run your own business is allowed, and consultants may charge for building and maintaining workflows for clients, as long as clients cannot create or edit workflows on your instance. Read the current <a href="https://docs.n8n.io/n8n-community-license/community-license/license-faq" target="_blank" rel="noreferrer">licence FAQ</a> before you build a business on it.</p>
        </Callout>

        <h3>2. AI models and providers</h3>
        <p>The AI model is the part that reads and writes language. It is a separate service from the workflow platform. The platform asks the model a question, and the model sends an answer back.</p>
        <Flow
          label="The workflow platform and the AI model are two different things."
          steps={[
            { title: "Workflow platform", text: "Collects the customer’s message." },
            { title: "Sends a request", text: "Message plus instructions." },
            { title: "AI model", text: "OpenAI, Claude or Gemini works out the answer." },
            { title: "Platform uses the result", text: "Saves it, routes it or replies." },
          ]}
        />
        <p>Well-known providers include <strong>OpenAI</strong>, <strong>Anthropic</strong> (the Claude models) and <strong>Google</strong> (Gemini). They differ in quality, speed, price and rules about data, and these change often. Compare them for your task by testing with real examples, not by reputation.</p>

        <h3>3. APIs and integrations</h3>
        <p>An <strong>API</strong> (Application Programming Interface) is a set of rules that lets one piece of software ask another for something. Think of a restaurant. You (one app) don’t walk into the kitchen. You tell the waiter (the API) what you want, and the waiter brings back the dish from the kitchen (the other app).</p>
        <p>APIs matter because they are how an automation reads a spreadsheet, sends an email or asks an AI model a question. Most “integrations” in automation tools are ready-made API connections.</p>

        <h3>4. Webhooks</h3>
        <p>A <strong>webhook</strong> is the reverse of asking. Instead of your workflow repeatedly checking “has anything happened?”, the other app sends a message to your workflow when something happens. For example, a payment provider can call your workflow’s address whenever a payment succeeds, and that starts a workflow that records the sale and emails a receipt.</p>

        <h3>5. Databases and storage</h3>
        <p>Automations often need to remember things: customer details, conversation history, orders, results and documents. Simple projects can use <strong>Google Sheets</strong>. Larger ones use a real database such as <strong>PostgreSQL</strong>, or a service built on one, such as <strong>Supabase</strong>. Choose the simplest storage that fits, and think early about who is allowed to see the data.</p>

        <h3>6. Communication and business tools</h3>
        <p>Automations usually end in the tools people already use: Gmail, Google Sheets, Slack, Telegram, WhatsApp Business and CRM platforms. Whether a tool can be connected depends on its API access, its pricing plan and its rules. WhatsApp Business, for example, has its own requirements for businesses. Always check the tool’s current documentation before you promise a client an integration.</p>
      </>
    ),
  },
  {
    id: "think-like-a-builder",
    nav: "Think like a builder",
    title: "Don’t start with the tool. Start with the problem.",
    body: (
      <>
        <Audience who="builders" />
        <p>Many beginners spend weeks learning tools, connecting nodes and experimenting with AI agents without ever asking what problem they are solving. The result is clever demos nobody needs.</p>
        <p>Work in this order instead:</p>
        <Flow
          label="The ten-step way of thinking."
          steps={[
            { title: "1. Find the problem", text: "What hurts, and who feels it?" },
            { title: "2. Understand today’s process", text: "How is it done by hand now?" },
            { title: "3. Spot repetitive tasks", text: "What is done again and again?" },
            { title: "4. Decide what can be automated", text: "And what should stay human." },
            { title: "5. Decide where AI is truly needed", text: "Is a rule enough?" },
            { title: "6. Choose tools", text: "Based on the business, not on taste." },
            { title: "7. Design the workflow", text: "On paper first." },
            { title: "8. Build it", text: "Small and simple." },
            { title: "9. Test many scenarios", text: "Including bad ones." },
            { title: "10. Monitor and improve", text: "Automations need upkeep." },
          ]}
        />
        <h3>A worked example</h3>
        <p>A business receives about 100 customer enquiries a day. The tempting idea is “let’s build an AI chatbot”. Before you do, ask:</p>
        <ul>
          <li>Where do the enquiries come from: website, WhatsApp, email, phone?</li>
          <li>Which questions are asked most often?</li>
          <li>Which of those have standard answers?</li>
          <li>Which enquiries must be seen by a person?</li>
          <li>What information should be recorded each time?</li>
          <li>What should happen when the AI cannot answer?</li>
          <li>Which tools does the business already use?</li>
        </ul>
        <p>Suppose the answers show that 60 of the 100 enquiries are about delivery times and opening hours, most come in through WhatsApp, and complaints are being missed. Now the design is clear: answer the common questions automatically, record every complaint, and alert a person to anything unusual. That is a better solution than a general chatbot, and it came from asking questions.</p>
        <Callout title="Remember" tone="action">
          <p>A good automation builder solves business problems. Knowing how to use automation tools is only part of the job.</p>
        </Callout>
      </>
    ),
  },
  {
    id: "technical-concepts",
    nav: "Technical concepts",
    title: "The technical concepts behind automation",
    body: (
      <>
        <Audience who="builders" />
        <p>You do not need to be a programmer, but you will keep meeting these words. Here is each one in plain English, why it matters and a tiny example. Skim now and come back to it when you start building.</p>
        <DataTable
          caption="Fifteen words you will meet"
          columns={["Term", "What it means", "Why it matters", "Tiny example"]}
          rows={[
            ["Trigger", "The event that starts a workflow.", "Nothing runs without one.", "“New form submitted”."],
            ["Node (or module)", "One step in a workflow.", "Workflows are chains of nodes.", "“Send email”."],
            ["Workflow execution", "One run of a workflow.", "You debug by looking at runs.", "Run #214 failed at step 3."],
            ["Conditional logic", "If this, then that.", "Lets one workflow handle different cases.", "If urgent, alert a manager."],
            ["Data mapping", "Moving a value from one step into a field in another.", "This is where most beginner mistakes happen.", "Put the form’s “email” into the email node’s “To” field."],
            ["JSON", "A common way to write data as labelled values.", "Most APIs send and receive JSON.", "{ \"name\": \"Ada\", \"type\": \"complaint\" }"],
            ["API", "Rules for software to ask software for things.", "It connects your workflow to everything else.", "Ask a spreadsheet app to add a row."],
            ["Webhook", "An app calls your workflow when something happens.", "Gives instant triggers.", "A payment provider reports a payment."],
            ["Authentication", "Proving who you are to another service.", "Without it, the service refuses you.", "An API key or a “Sign in with Google”."],
            ["HTTP request", "A message sent to a web address.", "Lets you talk to any service with an API.", "GET to read, POST to send."],
            ["AI prompt", "The instructions you give the AI model.", "Clear instructions give better results.", "“Classify this message as one of…”."],
            ["Structured output", "Asking the AI to reply in a fixed shape, such as JSON.", "Lets the next step use the answer reliably.", "{ \"category\": \"complaint\", \"urgency\": \"high\" }"],
            ["Database", "Organized storage for records.", "Lets a system remember.", "A table of customers."],
            ["Error handling", "What the workflow does when a step fails.", "Failures are normal, not rare.", "Retry, then alert someone."],
            ["Logging", "A record of what happened.", "You can’t fix what you can’t see.", "Store each run’s input and result."],
          ]}
        />
        <h3>Seeing JSON and structured output</h3>
        <p>Data moves between steps in JSON. It looks like a labelled list, where each label (the “key”) has a value:</p>
        <ExampleBlock label="What the workflow receives" text={`{
  "name": "Amaka",
  "email": "amaka@example.com",
  "message": "My order hasn't arrived and nobody replies."
}`} />
        <p>If you ask the AI to reply in a fixed shape, the next step can read it without guessing:</p>
        <ExampleBlock label="What the AI sends back (structured output)" text={`{
  "category": "complaint",
  "urgency": "high",
  "summary": "Order not delivered; customer cannot reach support."
}`} />
        <p>OpenAI, Anthropic and Google all document ways to make a model answer in a schema you define. Even then, treat the answer as something to check, since a correctly shaped answer can still have a wrong value.</p>
        <h3>GET and POST in one line each</h3>
        <p><strong>GET</strong> asks for information (“show me this customer”). <strong>POST</strong> sends information (“create this customer”). Many API calls in automation are one of those two.</p>
      </>
    ),
  },
  {
    id: "agents",
    nav: "AI agents",
    title: "Are AI agents the same as AI automation?",
    body: (
      <>
        <Audience who="both" />
        <p>You will hear a lot about “AI agents”. They are related to AI automation, but they are not the same thing. There are three levels:</p>
        <DataTable
          caption="Three levels of automation"
          columns={["Level", "How it works", "Example in customer support"]}
          rows={[
            ["Traditional automation", "Fixed rules, same steps every time.", "Every form submission gets a confirmation email."],
            ["AI-powered workflow", "Fixed steps, with AI used inside some of them.", "AI classifies the message, then a rule routes it."],
            ["AI agent", "The AI is given a goal and a set of tools, and decides which steps to take.", "The agent looks up the order, checks the refund policy, drafts a reply and asks a person to approve it."],
          ]}
        />
        <p>An <strong>AI agent</strong> is an AI model that can use tools, such as searching a database, reading an order or sending a message, and chooses its next action as it goes, within the instructions and permissions you give it. Workflow platforms such as n8n offer building blocks for this.</p>
        <h3>Which one do you need?</h3>
        <ul>
          <li><strong>A normal workflow is enough</strong> when the steps are known and don’t change.</li>
          <li><strong>AI inside a workflow</strong> helps when one step needs language understanding, such as sorting or summarizing.</li>
          <li><strong>An agent may be worth considering</strong> when the path is not known in advance, for example a question that may need several different lookups.</li>
        </ul>
        <p>Agents are harder to predict and test, because the AI chooses the steps. They can take wrong actions, use tools in unexpected ways and cost more. Most business problems do not need one.</p>
        <Callout title="Keep agents on a short lead" tone="warning">
          <ul>
            <li>Give the agent only the permissions it needs. Read access is safer than write access.</li>
            <li>Ask for human approval before consequential actions such as refunds, deletions or sending to many people.</li>
            <li>Set clear limits on what it may do, and log every action.</li>
            <li>Test it with difficult and strange inputs before it meets a real customer.</li>
          </ul>
        </Callout>
        <p>An agent is not a magic employee. It is a piece of software that can be useful when it is carefully limited and supervised.</p>
      </>
    ),
  },
];
