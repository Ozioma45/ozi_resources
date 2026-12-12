import { Audience, Callout, Compare, DataTable, ExampleBlock, Flow } from "@/components/guides/Blocks";
import type { GuideSection } from "@/content/types";

export const part1: GuideSection[] = [
  {
    id: "what-is-ai-automation",
    nav: "What is AI automation?",
    title: "What exactly is AI automation?",
    body: (
      <>
        <Audience who="both" />
        <p>Picture a small online shop. Every day, hundreds of messages arrive from customers. Someone on the team has to:</p>
        <ul>
          <li>read each message and work out what the customer wants;</li>
          <li>answer common questions;</li>
          <li>write down the customer’s details;</li>
          <li>pass complaints to the right person;</li>
          <li>process orders and send confirmations;</li>
          <li>follow up a few days later.</li>
        </ul>
        <p>Most of this is done by hand, message by message. It is slow, and people get tired and make mistakes. Good customers wait because the inbox is full.</p>
        <p>Now imagine a system that does part of that work by itself. A message arrives. The system reads it, works out whether it is a question, a complaint or an order, saves the details, sends it to the right person and replies to the customer to say it was received. A person only steps in when the case is unusual or important.</p>
        <p>That is <strong>AI automation</strong>.</p>
        <Callout title="In plain English">
          <p><strong>AI automation</strong> is the use of an automated workflow, where software does a series of steps on its own, together with an AI model that can handle the parts that need some understanding. That could be reading a message, sorting it into a category, summarizing it or writing a reply.</p>
        </Callout>
        <p>Two ideas are joined here, and it helps to keep them apart:</p>
        <DataTable
          caption="The two halves of AI automation"
          columns={["Part", "What it does", "Example"]}
          rows={[
            ["The workflow", "Moves information between apps and does steps in a set order.", "When a form is sent, save the answers to a spreadsheet and email the team."],
            ["The AI model", "Handles tasks that need language, context or judgement.", "Read the customer’s own words and decide whether it is a complaint."],
          ]}
        />
        <p>Neither half is magic. The workflow does what you tell it. The AI model gives a best guess based on the instructions and the information it receives, and sometimes that guess is wrong. Good systems are designed with that in mind.</p>
        <Flow
          label="A simple AI automation: a message comes in, AI reads it, the workflow does the rest."
          steps={[
            { title: "Customer message", text: "Arrives by form, email or chat." },
            { title: "AI reads it", text: "Decides: question, complaint or order?" },
            { title: "Workflow acts", text: "Saves details, notifies the right person." },
            { title: "Customer hears back", text: "Gets a confirmation. Hard cases go to a person." },
          ]}
        />
        <Callout title="What this guide covers">
          <p>This guide is for two kinds of reader. <strong>Business owners</strong> will learn where automation can help and how to start. <strong>People who want to build these systems</strong> will learn how they work, which tools are used and how to practise. Each section is labelled so you can see who it is for. Nothing here assumes you can code.</p>
        </Callout>
      </>
    ),
  },
  {
    id: "traditional-vs-ai",
    nav: "Traditional vs AI automation",
    title: "Not all automation is AI automation",
    body: (
      <>
        <Audience who="both" />
        <p>People often call any automatic process “AI”. It is not the same thing, and knowing the difference helps you choose the right tool for each job.</p>
        <h3>Traditional automation follows rules</h3>
        <p>When a customer submits a form, the system sends a confirmation email. It does the same thing every time. There is no understanding involved, only a rule: <em>if this happens, do that.</em></p>
        <h3>AI automation can deal with messy, human input</h3>
        <p>A customer writes: “Hi, I paid on Monday but my order still hasn’t arrived and nobody is answering my calls.” There is no dropdown and no tick box. An AI model can read that in the customer’s own words, see that it is about a late order, notice that the customer is upset and label it as a complaint. The workflow then sends it down the complaints route.</p>
        <Compare
          before={{ title: "Traditional automation", items: ["Follows fixed rules you write in advance.", "Works best with structured input such as form fields and numbers.", "Gives the same result every time for the same input.", "Easy to predict and test."] }}
          after={{ title: "AI automation", items: ["Uses an AI model for tasks involving language and context.", "Can handle free text such as emails, chats and documents.", "Results can vary and are sometimes wrong.", "Needs checking, testing and a plan for mistakes."] }}
        />
        <DataTable
          caption="When is a plain rule enough, and when does AI add value?"
          columns={["Task", "Plain rules are enough", "AI can help"]}
          rows={[
            ["Send a confirmation after a form is submitted", "Yes. The trigger and the reply are fixed.", "Not needed."],
            ["Copy a new order into a spreadsheet", "Yes. It is just moving data.", "Not needed."],
            ["Send a reminder three days before an appointment", "Yes. It is based on a date.", "Not needed."],
            ["Work out what a customer’s free-text message is about", "Hard. People write in endless ways.", "Yes. Classifying text is a good fit."],
            ["Summarize a long email thread for a manager", "No. Rules can’t summarize.", "Yes."],
            ["Pull the invoice number and total from a PDF", "Only if every invoice looks the same.", "Yes, with checking, when layouts differ."],
            ["Write a first draft of a reply", "Only with fixed templates.", "Yes, with a person reviewing it."],
          ]}
        />
        <Callout title="The best systems use both" tone="insight">
          <p>Most useful automations are mostly ordinary rules, with AI used in one or two steps where understanding is needed. If a rule can do the job, use the rule. It is cheaper, faster and more predictable. Add AI only where it earns its place.</p>
        </Callout>
      </>
    ),
  },
  {
    id: "how-workflows-work",
    nav: "How a workflow works",
    title: "How does an automation system actually work?",
    body: (
      <>
        <Audience who="both" />
        <p>A <strong>workflow</strong> is a series of steps that run automatically, one after another, whenever something happens. Almost every automation, simple or advanced, is made of the same eight parts.</p>
        <DataTable
          caption="The eight parts of an automation workflow"
          columns={["Part", "What it means", "Example"]}
          rows={[
            ["1. Trigger", "The event that starts the workflow.", "A customer submits an enquiry form."],
            ["2. Input", "The information that comes in.", "Name, email and the message text."],
            ["3. Processing", "Cleaning or reshaping the information.", "Remove extra spaces; check the email looks valid."],
            ["4. Logic and decisions", "Rules that decide what happens next.", "If the category is “complaint”, take the complaints route."],
            ["5. AI", "A step where understanding or writing is needed.", "Classify the enquiry and rate how urgent it is."],
            ["6. Actions", "What the system does in other apps.", "Save a row, send a message, create a task."],
            ["7. Output", "The result that people or other systems receive.", "The sales team is notified; the customer gets an acknowledgement."],
            ["8. Monitoring", "How you find out whether it worked.", "A log of every run, and an alert when something fails."],
          ]}
        />
        <p>Here is the same idea as a picture, using a real example:</p>
        <Flow
          label="Example: handling an enquiry from a website form."
          steps={[
            { title: "Form submitted", text: "The trigger. A customer sends an enquiry." },
            { title: "Automation receives it", text: "The details enter the workflow as input." },
            { title: "AI classifies it", text: "Sales question, support request or complaint?" },
            { title: "Check the type", text: "A rule sends it down the matching route." },
            { title: "Right team is notified", text: "The action. A message or task is created." },
            { title: "Customer gets an acknowledgement", text: "The output. They know it was received." },
          ]}
        />
        <p>Not every workflow needs every part. A reminder email needs only a trigger and an action. AI is optional, and so is a database.</p>
        <Callout title="An automation is a system, not a pile of connected apps" tone="insight">
          <p>Connecting two apps is easy. Designing a workflow that still works when the data is messy, the customer writes something strange or a service is down is the real skill. Every automation exists to solve one particular problem, so start from the problem and not from the apps.</p>
        </Callout>
        <ExampleBlock label="The same workflow written as plain steps" text={`WHEN a new enquiry form is submitted
  1. Check that name, email and message are present
  2. Ask the AI: what type is this, and how urgent?
  3. IF type = complaint -> notify the support lead
     IF type = sales    -> notify the sales team
     OTHERWISE          -> notify the general inbox
  4. Save everything in a spreadsheet
  5. Email the customer: "We got your message"`} />
      </>
    ),
  },
];
