import Link from "next/link";
import { Audience, Callout, DataTable, Faq, ToolCards } from "@/components/guides/Blocks";
import { Checklist } from "@/components/guides/Checklist";
import type { GuideSection } from "@/content/types";

const starter = [
  { title: "Understanding", items: [
    "I understand what AI automation means.",
    "I understand the difference between traditional automation and AI automation.",
    "I understand how workflows work.",
    "I understand triggers and actions.",
    "I understand the basic purpose of APIs.",
    "I understand what webhooks do.",
  ] },
  { title: "Building", items: [
    "I have chosen an automation platform to learn.",
    "I have explored how to connect an AI model to a workflow.",
    "I have built my first simple automation.",
    "I have tested my workflow with different inputs.",
    "I understand basic error handling.",
    "I can identify a real business problem that automation could solve.",
  ] },
].map((g, gi) => ({ title: g.title, items: g.items.map((text, i) => ({ id: `s${gi}-${i}`, text })) }));

const audit = [
  { title: "Find the repetitive work", items: [
    "I listed the tasks my team repeats every day or week.",
    "I noted how long each one takes and who does it.",
    "I listed questions customers ask again and again.",
  ] },
  { title: "Pick one to start", items: [
    "I listed the software we already use.",
    "I chose one small process with a clear start and end.",
    "I wrote down what “better” would look like, for example hours saved or fewer missed leads.",
    "I decided which steps must always involve a person.",
  ] },
  { title: "Test and learn", items: [
    "Staff tested it before customers did.",
    "We compared the results with the old way.",
    "We fixed the problems before adding anything new.",
  ] },
].map((g, gi) => ({ title: g.title, items: g.items.map((text, i) => ({ id: `a${gi}-${i}`, text })) }));

export const part5: GuideSection[] = [
  {
    id: "roadmap",
    nav: "Learning roadmap",
    title: "How to start learning AI automation from zero",
    body: (
      <>
        <Audience who="builders" />
        <p>There is no fixed number of weeks after which you will be “good”. Move to the next stage when the current one feels comfortable, and expect to repeat stages as you learn.</p>
        <DataTable
          caption="A seven-stage roadmap"
          columns={["Stage", "What to learn", "How you know you’re ready to move on"]}
          rows={[
            ["1. Understand automation", "What a workflow is; triggers and actions; conditional logic; how apps communicate; drawing a simple process map.", "You can sketch a manual process as a list of steps and decisions."],
            ["2. Learn one platform (n8n is a practical choice)", "Workflows, nodes, triggers, credentials, expressions, data mapping, executions and a few integrations.", "You can build and run a two- or three-step workflow without copying a tutorial."],
            ["3. Understand AI integration", "How to call an AI model, write clear instructions, classify and extract information, use structured outputs and limit what the AI does.", "You can get reliable, correctly shaped answers for your own examples."],
            ["4. Understand APIs and webhooks", "HTTP requests, GET and POST, authentication, webhook triggers, JSON.", "You can read an API’s documentation and make a successful request."],
            ["5. Build practical projects", "The five projects below.", "You have several small workflows that work on messy input."],
            ["6. Build for real problems", "Find a real process, a family business or a volunteer group, and design a solution.", "Someone other than you uses something you built."],
            ["7. Reliability and deployment", "Hosting, environment variables, credentials, error handling, monitoring, maintenance and documentation.", "You are told when it breaks, and you can fix it."],
          ]}
        />
        <h3>Five practice projects</h3>
        <DataTable
          caption="What each project teaches"
          columns={["Project", "Skill it teaches"]}
          rows={[
            ["1. Automated email responder", "Triggers, actions and mapping data."],
            ["2. AI enquiry classifier", "Prompts, structured output and routing."],
            ["3. Lead capture and follow-up workflow", "Storing data and connecting several apps."],
            ["4. AI customer support assistant", "Conversations, using business information and knowing when to hand over."],
            ["5. Document information extraction system", "Handling files, checking results and human approval."],
          ]}
        />
        <p>Watching tutorials is a good start, but real problems teach more. They have messy data, unclear requirements and people who change their minds, and handling those is the actual job.</p>
      </>
    ),
  },
  {
    id: "owner-plan",
    nav: "For business owners",
    title: "If you own a business, where should you start?",
    body: (
      <>
        <Audience who="owners" />
        <p>You do not need to learn to build automation to benefit from it. You need to know where your time goes. Follow these steps:</p>
        <ol className="g-ol">
          <li>List the repetitive tasks your staff do regularly.</li>
          <li>Find the processes that eat the most time.</li>
          <li>Look for repeated questions and routine admin.</li>
          <li>Write down the software you already use.</li>
          <li>Decide which processes might benefit.</li>
          <li>Start with <strong>one</strong> small, measurable workflow.</li>
          <li>Test it with your staff.</li>
          <li>Measure the results.</li>
          <li>Improve it before you add more.</li>
        </ol>
        <h3>A simple business automation audit</h3>
        <Checklist storageKey="ai-automation-audit" groups={audit} progressLabel="Business audit progress" note="Your ticks stay in this browser only. Nothing is sent anywhere." />
        <h3>Questions to ask before you hire an automation builder</h3>
        <ul>
          <li>What problem will this solve, and how will we measure it?</li>
          <li>Which tools will you use, and who owns the accounts and the workflows afterwards?</li>
          <li>Where will our data go, including to AI providers?</li>
          <li>What happens when something breaks, and who will be told?</li>
          <li>Which steps will still involve a person?</li>
          <li>How will you test it before it goes live?</li>
          <li>What are the ongoing costs, for tools, AI usage and maintenance?</li>
          <li>Can you show examples of similar work, or explain your approach clearly?</li>
        </ul>
        <Callout title="Be careful with big promises" tone="warning">
          <p>Be wary of anyone who promises that automation will replace your staff or fix every problem. Good automation takes away repetitive work, and it works best with people who understand the business.</p>
        </Callout>
      </>
    ),
  },
  {
    id: "starter-checklist",
    nav: "Starter checklist",
    title: "Your AI automation starter checklist",
    body: (
      <>
        <Audience who="builders" />
        <p>Tick each item when you can honestly say it is true. Your progress is saved in your own browser, so you can close the page and come back.</p>
        <Checklist storageKey="ai-automation-starter" groups={starter} progressLabel="Starter checklist progress" note="Your ticks stay in this browser only. Nothing is sent anywhere." />
      </>
    ),
  },
  {
    id: "resources",
    nav: "Tools and learning links",
    title: "Useful tools and learning links",
    body: (
      <>
        <Audience who="both" />
        <p>These are the official places to learn from. Product pages change, so if a link moves, search for the name on the official site.</p>
        <h3>Workflow platforms</h3>
        <ToolCards
          items={[
            { name: "n8n", tag: "Website", href: "https://n8n.io/", text: <p>The main site, with hosted and self-hosted options.</p> },
            { name: "n8n documentation", tag: "Docs", href: "https://docs.n8n.io/", text: <p>The official guide to nodes, workflows, hosting and error handling.</p> },
            { name: "n8n learning resources", tag: "Learn", href: "https://n8n.io/education/", text: <p>n8n’s education pages for people who are learning.</p> },
            { name: "n8n Webhook node", tag: "Docs", href: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook", text: <p>How test and production webhook addresses work.</p> },
            { name: "n8n error handling", tag: "Docs", href: "https://docs.n8n.io/flow-logic/error-handling", text: <p>Error workflows and the Error Trigger.</p> },
            { name: "Make help centre", tag: "Docs", href: "https://help.make.com/get-started", text: <p>Official getting-started guides for Make.</p> },
            { name: "Make Academy", tag: "Learn", href: "https://academy.make.com/", text: <p>Courses for learning Make step by step.</p> },
            { name: "Zapier: key concepts", tag: "Docs", href: "https://help.zapier.com/hc/en-us/articles/8496181725453", text: <p>What Zaps, triggers, actions and tasks mean.</p> },
          ]}
        />
        <h3>AI model documentation</h3>
        <ToolCards
          items={[
            { name: "OpenAI: Structured outputs", tag: "Docs", href: "https://developers.openai.com/api/docs/guides/structured-outputs", text: <p>How to make a model reply in a fixed JSON shape.</p> },
            { name: "OpenAI: Prompt engineering", tag: "Docs", href: "https://developers.openai.com/api/docs/guides/prompt-engineering", text: <p>How to write clearer instructions for models.</p> },
            { name: "Anthropic: Structured outputs", tag: "Docs", href: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs", text: <p>How to get JSON that matches a schema from Claude.</p> },
            { name: "Google: Gemini structured outputs", tag: "Docs", href: "https://ai.google.dev/gemini-api/docs/structured-output", text: <p>How to ask Gemini for structured JSON.</p> },
          ]}
        />
        <h3>Basics of APIs and data</h3>
        <ToolCards
          items={[
            { name: "MDN: Overview of HTTP", tag: "Learn", href: "https://developer.mozilla.org/docs/Web/HTTP/Guides/Overview", text: <p>A clear introduction to how web requests work.</p> },
            { name: "MDN: Working with JSON", tag: "Learn", href: "https://developer.mozilla.org/docs/Learn_web_development/Core/Scripting/JSON", text: <p>What JSON is and how it is structured.</p> },
          ]}
        />
      </>
    ),
  },
  {
    id: "faq-and-takeaway",
    nav: "FAQ and final takeaway",
    title: "Common questions and the final takeaway",
    body: (
      <>
        <Audience who="both" />
        <Faq
          items={[
            { q: "Do I need to know how to code?", a: <p>Not to start. Platforms like n8n, Make and Zapier are visual. Basic ideas about data, JSON and APIs help a lot, and some coding becomes useful for more advanced work.</p> },
            { q: "Will AI automation replace my staff?", a: <p>It can take over repetitive tasks, but it makes mistakes and cannot handle judgement, relationships or unusual cases well. Most good systems are designed to support people.</p> },
            { q: "Does every business need an AI chatbot?", a: <p>No. Many problems are better solved with a plain workflow, a good FAQ page or a form. Start from the problem.</p> },
            { q: "Is it expensive?", a: <p>Costs vary with the tools, the amount of AI use and the support needed. Check each provider’s current pricing. Start with a small workflow and measure before you scale.</p> },
            { q: "Is it safe to send customer data to an AI model?", a: <p>It depends on the data, the provider’s terms and your legal duties. Send only what is needed, avoid sensitive data unless you are sure, and read the provider’s data policies.</p> },
            { q: "Can I make money with this?", a: <p>Some people build paid services around it, but nobody can promise income. Skill, real problem-solving and trust matter more than any single tool.</p> },
            { q: "Where do I begin?", a: <p>Pick one platform, build the enquiry classifier from this guide, and test it with real messages. Then try it on a real problem.</p> },
          ]}
        />
        <h3>The final takeaway</h3>
        <blockquote className="g-quote">AI automation isn’t about using AI tools. It is about understanding how work happens and designing systems that help people work better.</blockquote>
        <p><strong>If you are learning to build:</strong> the opportunity is not another tool. It is the ability to understand problems and build reliable solutions.</p>
        <p><strong>If you own a business:</strong> look at your repetitive processes differently. Somewhere there are tasks that could save time, reduce manual work and improve how you operate. Start with one.</p>
        <p>Keep exploring. There are more guides in the library, and you can find them on the <Link href="/guides">guides page</Link>.</p>
      </>
    ),
  },
];
