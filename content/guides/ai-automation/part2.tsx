import { Audience, Callout, ExampleBlock, Flow, UseCase } from "@/components/guides/Blocks";
import type { GuideSection } from "@/content/types";

export const part2: GuideSection[] = [
  {
    id: "use-cases",
    nav: "What can be automated",
    title: "Where can AI automation actually be used?",
    body: (
      <>
        <Audience who="both" />
        <p>Almost every business has the same kinds of repetitive work. Here are six areas where automation is commonly used. For each one you will see the problem, the manual way, the automation, the benefit and, importantly, where a person should still be involved.</p>
        <UseCase
          title="A. Customer support"
          problem="A business gets the same questions all day, such as opening hours, delivery times and refund rules, and urgent complaints are buried among them."
          manual="Staff read every message, type the same answers again and again, and forward complaints by hand."
          automation="An assistant answers common questions from approved information, sorts incoming messages by type, logs complaints and sends hard or sensitive cases to a person, along with a short summary of the conversation."
          benefit="Customers get quick answers to simple questions, and staff spend their time on the cases that need them."
          human="Refunds, complaints, anything emotional or legal, and any question the assistant cannot answer."
        />
        <UseCase
          title="B. Sales and lead management"
          problem="Enquiries arrive from a website, social media and email. Some are hot leads, some are time-wasters, and follow-ups get forgotten."
          manual="Someone copies details into a spreadsheet, reads each message and decides who to call."
          automation="Each enquiry is captured, organized in a CRM (a tool for tracking customers and leads), labelled by interest and urgency, and the right sales person is notified. A friendly acknowledgement goes to the customer and a follow-up is scheduled."
          benefit="Fewer leads are lost and replies are faster."
          human="Personal conversations, pricing, negotiation and deciding which leads are worth the time."
        />
        <UseCase
          title="C. Marketing"
          problem="A creator or business has long videos, articles and customer feedback but little time to reuse them."
          manual="Someone rewatches a video, picks key points, writes posts and tracks ideas in a notebook."
          automation="A workflow takes a transcript, pulls out the main ideas, drafts short posts and captions, and files them in one place for review. It can also group customer feedback into themes."
          benefit="Less time on first drafts and a steadier flow of content."
          human="Reading and editing every draft before publishing. AI-written text can be wrong, bland or off-brand."
        />
        <UseCase
          title="D. E-commerce and order processing"
          problem="Every order triggers several small jobs, and mistakes mean wrong deliveries and unhappy customers."
          manual="Staff copy order details into records, email the warehouse and send confirmations."
          automation="New orders are recorded, checked for missing information, passed to the right staff and confirmed to the customer. Orders that look unusual are flagged."
          benefit="Fewer typing mistakes and no forgotten confirmations."
          human="Refunds, suspected fraud, high-value or unusual orders, and anything that touches payments."
        />
        <UseCase
          title="E. Administration and operations"
          problem="Back-office work such as invoices, reports, reminders and meeting notes eats hours every week."
          manual="Someone opens each document, types key numbers into a spreadsheet and writes the weekly report."
          automation="Documents are read and key details extracted, spreadsheets are updated, reminders are sent and meeting notes are summarized into action items."
          benefit="Hours saved on routine data entry and fewer missed deadlines."
          human="Approving payments, checking extracted numbers and anything with legal or financial consequences."
        />
        <UseCase
          title="F. Education and institutions"
          problem="Schools and universities receive the same enquiries about admissions, fees and timetables, and complaints can get lost between departments."
          manual="Office staff answer by phone or email and pass complaints from desk to desk."
          automation="A student assistant answers common questions from official information, complaints are registered and sent to the right department, feedback is grouped by theme, and applicants are told about status changes."
          benefit="Students get answers outside office hours and nothing gets lost."
          human="Admissions decisions, discipline, welfare and mental-health concerns, and anything personal or sensitive."
        />
        <Callout title="Notice the pattern" tone="insight">
          <p>In every case the automation handles the repetitive, predictable part, and a person handles the judgement, the exceptions and the relationship. “Faster support” does not mean “no humans”.</p>
        </Callout>
      </>
    ),
  },
  {
    id: "examples",
    nav: "Systems you could build",
    title: "Let’s look at systems you could actually build",
    body: (
      <>
        <Audience who="both" />
        <p>The following six examples show how the ideas fit together. They describe how each system is designed. They are not finished products, and any real version would need to be built around a particular business’s tools and rules, and tested properly.</p>

        <h3>Example 1: AI customer support assistant</h3>
        <p>A business adds a chat box to its website. A visitor types a question, and the assistant answers from information the business has approved.</p>
        <Flow
          label="A support assistant with a safety exit to a human."
          steps={[
            { title: "Visitor asks", text: "Types a question in the chat box." },
            { title: "Message reaches the workflow", text: "The chat tool sends it to the automation." },
            { title: "AI understands the question", text: "What is the visitor asking about?" },
            { title: "Find the facts", text: "Look up the business’s own information." },
            { title: "Write the reply", text: "The AI answers using only those facts." },
            { title: "Can’t answer or sensitive?", text: "Hand over to a person with a summary." },
            { title: "Log the conversation", text: "Save it so the team can review it." },
          ]}
        />
        <Callout title="What is RAG? (optional)">
          <p><strong>RAG</strong> stands for Retrieval-Augmented Generation. In plain English: before the AI writes an answer, the system first <em>looks up</em> relevant passages from the business’s own documents, such as FAQs, policies or a price list, and gives them to the AI to use. This helps the assistant answer from real company information, not from guesswork. It does not remove mistakes, so answers still need to be tested.</p>
          <p>Not every assistant needs RAG. A small business with ten fixed answers can simply put them in the AI’s instructions.</p>
        </Callout>

        <h3>Example 2: Automated lead capture and follow-up</h3>
        <Flow
          label="From a website form to a follow-up reminder."
          steps={[
            { title: "Form received", text: "A visitor asks about a service." },
            { title: "Extract details", text: "Name, contact, what they want." },
            { title: "AI understands the enquiry", text: "Interest level and urgency." },
            { title: "Categorize the lead", text: "For example hot, warm or general." },
            { title: "Save to CRM or spreadsheet", text: "One tidy record per lead." },
            { title: "Notify sales", text: "The right person gets an alert." },
            { title: "Acknowledge and schedule", text: "The lead gets a reply; a follow-up is set." },
          ]}
        />
        <p><strong>Human involvement:</strong> a person decides how to follow up and writes anything personal. Automatic replies should be short and honest about what happens next.</p>

        <h3>Example 3: Complaint and feedback management</h3>
        <Flow
          label="Complaints are recorded, sorted and escalated when serious."
          steps={[
            { title: "Complaint submitted", text: "A student or customer writes in." },
            { title: "Extract the key facts", text: "Who, what, when, and which department." },
            { title: "Categorize and rate urgency", text: "The AI suggests a category and urgency." },
            { title: "Record it", text: "Save to a database or spreadsheet." },
            { title: "Notify the department", text: "The responsible team gets it." },
            { title: "Acknowledge receipt", text: "The person knows it was received." },
            { title: "Escalate serious cases", text: "Safety, legal or welfare issues go straight to a senior person." },
          ]}
        />
        <p><strong>Human involvement:</strong> every complaint is handled by a person. The automation organizes and routes; it does not decide outcomes.</p>

        <h3>Example 4: E-commerce order processing</h3>
        <Flow
          label="Most steps are plain automation. AI is optional here."
          steps={[
            { title: "Order notification arrives", text: "The shop platform sends it to the workflow." },
            { title: "Record the order", text: "Save the details." },
            { title: "Validate", text: "Check required fields such as address and phone." },
            { title: "Notify staff", text: "Warehouse or fulfilment gets the job." },
            { title: "Confirm to the customer", text: "An order confirmation is sent." },
            { title: "Flag oddities", text: "Unusual or failed orders go to a person." },
          ]}
        />
        <p>Recording orders, notifying staff and sending confirmations need the workflow to connect to the shop’s systems through their <strong>API</strong> (more on that later), so the shop’s platform must allow it. <strong>Human approval</strong> should be kept for refunds, cancellations of paid orders and anything that looks like fraud.</p>

        <h3>Example 5: AI content workflow</h3>
        <Flow
          label="Content is drafted automatically but only published after review."
          steps={[
            { title: "Transcript received", text: "From a video or a long article." },
            { title: "Extract key ideas", text: "The AI lists the main points." },
            { title: "Suggest angles", text: "Different ways to present each idea." },
            { title: "Draft short posts and captions", text: "First drafts only." },
            { title: "File drafts for review", text: "Put them in a spreadsheet or board." },
            { title: "A person approves", text: "Edit, fix and approve." },
            { title: "Publish", text: "Approved items move to a scheduling tool." },
          ]}
        />
        <p><strong>Human involvement:</strong> a person reads and edits everything before it goes out. This step should never be skipped.</p>

        <h3>Example 6: Document and invoice processing</h3>
        <Flow
          label="Invoices are read automatically and approved by a person."
          steps={[
            { title: "Invoice email arrives", text: "The workflow notices the attachment." },
            { title: "Read the document", text: "Pull out supplier, date, number and total." },
            { title: "Organize the data", text: "Put the fields in a standard shape." },
            { title: "Check for problems", text: "Flag missing or inconsistent information." },
            { title: "Send for approval", text: "A person looks at the result." },
            { title: "Update the record", text: "Only after approval." },
          ]}
        />
        <p><strong>Human involvement:</strong> a person confirms the figures before anything is recorded or paid. AI can misread a number, and a mistake with money is expensive.</p>

        <ExampleBlock label="Which examples need AI, and which are mostly plain automation?" text={`1. Support assistant   -> AI is central (understanding and writing)
2. Lead capture        -> AI helps (reading the enquiry); rest is rules
3. Complaints          -> AI helps (category, urgency); people decide
4. Order processing    -> Mostly rules; AI is optional
5. Content workflow    -> AI drafts; people approve
6. Invoice processing  -> AI reads; people confirm`} />
      </>
    ),
  },
];
