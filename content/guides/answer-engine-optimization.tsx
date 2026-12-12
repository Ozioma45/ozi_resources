import type { ReactNode } from "react";
import { Callout, Compare, DataTable, ExampleBlock, Flow, Steps } from "@/components/guides/Blocks";
import { Checklist } from "@/components/guides/Checklist";
import { CopyButton } from "@/components/CopyButton";
import type { GuideContent } from "@/content/types";

const Next = ({ children }: { children: ReactNode }) => (
  <Callout title="Do this next" tone="action">{children}</Callout>
);

const GOOGLE_AI = "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide";

const checklist = [
  ["Website clarity", ["A first-time visitor can tell within a few seconds what the business does and who it serves.", "Important pages load and work well on a phone.", "Key information is written as text, not only inside images or videos."]],
  ["Business information", ["Business name, contact details and location or service area are correct on the website.", "The same facts match on social profiles, maps and directories.", "There is an About page that says who is behind the business."]],
  ["Service pages", ["Each main service or product has its own useful page.", "Each page says who it’s for, what’s included and what happens next.", "Pages link to related services, examples and contact details."]],
  ["Content quality", ["Content includes first-hand knowledge, examples or opinions a generic article wouldn’t have.", "Facts and prices are current, and dated where that matters.", "Nothing was published only to target a keyword or fill a calendar."]],
  ["Frequently asked questions", ["The questions come from real customers.", "Each answer is direct, specific and visible on the page."]],
  ["Customer reviews", ["Reviews come from real customers, with no payment, discount or gift in exchange.", "All customers can leave a review, not only the happy ones.", "The business replies politely, including to criticism."]],
  ["Credibility", ["Examples of real work, case studies or results are shown, with permission.", "Qualifications, experience and policies are stated accurately."]],
  ["Structured data", ["Any schema markup matches what visitors can see on the page.", "Markup has been tested for errors, and nothing in it is invented."]],
  ["Local presence (skip if not relevant)", ["Eligible local businesses have claimed and verified their Google Business Profile.", "Opening hours, categories, services and photos are current."]],
  ["Brand mentions", ["The business is listed accurately in directories its customers actually use.", "Mentions come from real activity such as partnerships, events, press or associations."]],
  ["AI visibility testing", ["The site is indexed, doesn’t accidentally block search crawlers and isn’t unintentionally excluded from Google’s AI features in Search Console.", "A list of real customer questions has been tested and the results recorded.", "A date is set to repeat the test."]],
] as const;

const checklistGroups = checklist.map(([title, items], g) => ({
  title,
  items: items.map((text, i) => ({ id: `${g}-${i}`, text })),
}));

const trackerColumns = ["Question asked", "AI platform", "Was the business mentioned?", "Which competitors appeared?", "Sources cited", "Notes / opportunity"];

const content: GuideContent = {
  standfirst:
    "How businesses can become easier to find, understand and trust when people ask AI tools for answers. Written for beginners, with no technical background needed.",
  lastChecked: "30 November 2026",
  intro: (
    <Callout title="The short version">
      <ul>
        <li>AEO means improving the chance that AI-powered answers can find your business, describe it correctly and mention it when it fits.</li>
        <li>It builds on SEO. Clear pages, useful content, accurate information and a good reputation do much of the work.</li>
        <li>Nobody can guarantee a mention or recommendation. Be wary of anyone who says they can.</li>
      </ul>
    </Callout>
  ),
  sections: [
    {
      id: "what-is-aeo",
      nav: "What is AEO?",
      title: "What is AEO?",
      body: (
        <>
          <p><strong>Answer Engine Optimization (AEO)</strong> is the work of making your business easier to find, understand and trust when a tool answers a question directly. These tools include AI assistants such as ChatGPT, Claude, Gemini and Perplexity, and AI answers inside search engines, such as Google’s AI Overviews.</p>
          <p>You may also hear “GEO”, or Generative Engine Optimization. People often use the two to mean much the same thing. The labels are newer than the work behind them.</p>
          <p>Being “more visible” in an AI answer can mean different things:</p>
          <DataTable
            caption="Three kinds of visibility"
            columns={["Kind", "What it looks like"]}
            rows={[
              ["Mentioned", "Your business name appears in the answer."],
              ["Cited", "Your website, or a page about you, is linked as a source."],
              ["Recommended", "The answer suggests you as a suitable choice for what the person asked."],
            ]}
          />
          <p>These don’t always happen together. A tool might cite your article without recommending your service, or mention you without linking to you.</p>
          <ExampleBlock label="A question someone might ask" text="Can you recommend a reliable web design company for my small business?" />
          <p>If the tool searches the web, it may find company websites, directory listings, reviews and articles. It may then name a few businesses and say why each could fit. A company has a better chance of being understood if public information clearly shows:</p>
          <ul>
            <li>that it builds websites, and for what kinds of businesses;</li>
            <li>where it works, or whether it works remotely;</li>
            <li>examples of past work and what real clients say; and</li>
            <li>how to contact it.</li>
          </ul>
          <p>None of this guarantees a place in the answer. It gives the tool accurate material to work with. Businesses care because a person reading that answer may use it to decide whom to look at first.</p>
          <Next><p>Ask an AI tool one question your customers might ask about your type of business. Notice whom it names and what reasons it gives.</p></Next>
        </>
      ),
    },
    {
      id: "seo-vs-aeo",
      nav: "SEO vs AEO",
      title: "SEO vs AEO",
      body: (
        <>
          <p><strong>Search Engine Optimization (SEO)</strong> helps your pages get found in search engines. AEO pays closer attention to answers written by AI. The table shows typical differences, but the line between them is blurry.</p>
          <DataTable
            caption="How traditional SEO and AEO usually differ"
            columns={["Question", "Traditional SEO", "AEO"]}
            rows={[
              ["How do people search?", "Often with short phrases, though full questions are common too.", "Often with longer, conversational questions and follow-ups."],
              ["How are results shown?", "Mainly a list of links, maps and other result features.", "A written answer that may name businesses and link to sources."],
              ["What is the goal?", "Appear prominently for relevant searches and earn useful visits.", "Be described accurately, cited or suggested where relevant."],
              ["What is the role of your website?", "The main thing being ranked and visited.", "One important source of facts. Other sites may shape the answer too."],
              ["How is visibility earned?", "Crawlable pages, relevant content, good user experience, reputation and links.", "Much of the same, with extra care for clear facts and answers to specific questions."],
              ["How is progress measured?", "Rankings, impressions, clicks, enquiries and sales.", "Mentions and citations over repeated tests, AI reports where offered, referral visits, enquiries and sales."],
            ]}
          />
          <Callout title="SEO is not dead">
            <p>Google’s own guide says that, for its search engine, optimizing for generative AI search is still SEO. To be eligible as a link in its AI features, a page needs to be indexed and eligible to appear in Google Search with a snippet. The site must also not be excluded from Search’s generative AI features in its Search Console settings. No special AI markup is required, and meeting these conditions doesn’t guarantee you’ll be shown.</p>
          </Callout>
          <p>That statement is about Google. Other platforms work in their own ways. Still, the practical advice is to treat AEO as an addition to good SEO, not a replacement for it.</p>
          <Next><p>Check the basics first. Search Google for your business name. If you manage the website, set up Google Search Console and use URL Inspection to confirm your main pages are indexed.</p></Next>
        </>
      ),
    },
    {
      id: "why-it-matters",
      nav: "Why businesses should care",
      title: "Why businesses should care",
      body: (
        <>
          <p>Some people now ask a full question and read a summary before they visit any website. Some of those questions come just before choosing or buying something:</p>
          <ul className="g-questions">
            <li>Who is the best photographer in Enugu for a wedding?</li>
            <li>Which company builds websites for small businesses?</li>
            <li>Where can I find a reliable plumber near me?</li>
            <li>What are the best skincare brands for sensitive skin?</li>
            <li>Which accounting software is suitable for a small business?</li>
          </ul>
          <p>Each one carries a need, and often a limit such as a place, budget or type of customer. If public information about your business doesn’t show that you meet that need, a tool has little reason to connect you with it.</p>
          <p>People may also click differently when there’s an AI summary. In a <a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" target="_blank" rel="noreferrer">Pew Research Center study</a> of 900 US adults’ browsing in March 2025, people clicked a regular result in 8% of visits to Google results pages with an AI summary, compared with 15% of visits to pages without one. They clicked a link inside the summary in 1% of visits to pages that had one.</p>
          <Callout title="Read that number carefully" tone="warning">
            <p>It shows a difference, not proof that the summary caused it. Researchers also identified summaries by rerunning the searches in April 2025, so some pages may have differed from what people saw. It covers Google in the US only. It doesn’t tell you how your customers behave, or that every business will lose visits. It is a reason to check, not to panic. Asking new customers how they found you is a good place to start.</p>
          </Callout>
          <p>AEO may matter more if customers research or compare before buying. If most of your business comes from referrals or walk-ins, the basics still help, but this may not be your first priority.</p>
          <Next><p>Write down ten questions customers asked before buying from you. Check your messages, call notes and sales conversations. You’ll use this list again.</p></Next>
        </>
      ),
    },
    {
      id: "how-answers-work",
      nav: "How AI answers work",
      title: "How AI tools find and present information",
      body: (
        <>
          <p>An AI tool can answer in two broad ways, and some answers mix them.</p>
          <DataTable
            caption="Where an answer can come from"
            columns={["Source", "What it means", "What it means for you"]}
            rows={[
              ["The model’s training", "The model answers from patterns learned from data collected earlier.", "Information may be missing or out of date. Changes to your website won’t show up straight away, and you can’t tell when or whether they will."],
              ["Search or retrieval", "The tool looks up information while answering, then writes a reply using what it found.", "Pages it can access may be used and sometimes cited."],
            ]}
          />
          <p>Not every answer uses a live web search. It depends on the tool, its settings and the question. A tool can also use things such as your location, the earlier conversation or saved preferences.</p>
          <Flow
            label="A simplified view of an answer that uses search. Real systems differ."
            steps={[
              { title: "Question", text: "A person asks for something, often with details." },
              { title: "Search", text: "The tool may run one or several searches." },
              { title: "Select", text: "It picks material that seems relevant and useful." },
              { title: "Answer", text: "It writes a reply and may link to sources." },
            ]}
          />
          <p>Google, for example, says its AI features use its core Search ranking systems to retrieve pages. They may also use “query fan-out”: running several related searches to answer one question.</p>
          <h3>Information that may play a part</h3>
          <DataTable
            caption="Possible inputs. This is not a ranking formula, and each platform differs."
            columns={["Input", "In plain words"]}
            rows={[
              ["Web content and website information", "Your service pages, About page, articles, prices, policies and contact details."],
              ["Trusted and authoritative sources", "Sources a system treats as dependable for the topic, such as official bodies or respected publications. How this is judged varies."],
              ["Business information", "Facts in business profiles, maps and directories: category, address, hours and services."],
              ["Brand mentions", "Other websites talking about you, such as news, partner pages or community discussions."],
              ["Reviews", "What customers say on review platforms."],
              ["Structured information", "Clearly organized facts, including tables, product feeds and schema markup. Their use varies by platform."],
              ["Context and relevance", "How well the information fits this particular question, place and need."],
            ]}
          />
          <h3>Can search tools reach your site?</h3>
          <p>Websites use a file called <code>robots.txt</code> to tell automated visitors, known as crawlers, what they may access. Some AI companies use separate crawlers for search and for model training:</p>
          <DataTable
            caption="Examples from each company’s own documentation"
            columns={["Company", "Search-related crawler", "Worth knowing"]}
            rows={[
              ["OpenAI", <code key="o">OAI-SearchBot</code>, "OpenAI says sites that opt out won’t be shown in ChatGPT search answers, though they can still appear as navigational links. GPTBot, used for training, is a separate setting."],
              ["Anthropic", <code key="a">Claude-SearchBot</code>, "Anthropic says blocking it may reduce a site’s visibility and accuracy in search results. ClaudeBot, used for training, is separate. Blocking Claude-User stops Claude fetching your pages for a user’s question, which may also reduce visibility."],
              ["Perplexity", <code key="p">PerplexityBot</code>, "Perplexity recommends allowing it so your site can appear in its search results."],
              ["Google Search", <code key="g">Googlebot</code>, "Controls crawling for Search. Search Console has a separate setting that can exclude a site from Search’s generative AI features."],
            ]}
          />
          <p>Allowing a crawler only makes access possible. It doesn’t promise a citation. Security tools or hosting settings can also block crawlers. OpenAI and Perplexity publish their crawlers’ IP addresses so website managers can let them through.</p>
          <Callout title="Google-Extended is more than a training switch" tone="warning">
            <p>This robots.txt setting covers training of future Google AI models and also “grounding” (looking up your content to support answers) in some Google products outside Search, including the Gemini app. Google says it doesn’t affect inclusion or ranking in Google Search. Consider both effects before blocking it.</p>
          </Callout>
          <Next><p>Ask your web person: “Are we blocking any AI or search crawlers, in robots.txt or our firewall?” Check what each setting affects before changing it.</p></Next>
        </>
      ),
    },
    {
      id: "foundation",
      nav: "The foundation",
      title: "The foundation: a clear online presence",
      body: (
        <>
          <p>Before trying anything advanced, make sure a stranger could understand your business from what’s public. A website is not strictly the only way to be found, but it is the main place where you control the full story.</p>
          <DataTable
            caption="What to have in place"
            columns={["Item", "What good looks like"]}
            rows={[
              ["A well-structured website", "Simple menus, one clear purpose per page, and it works on phones."],
              ["Products or services", "Plain descriptions of what you sell and what’s included."],
              ["Who you serve", "The kinds of customers, industries or situations you’re suited to."],
              ["Location", "Your address or service area, where this applies. Say if you work remotely."],
              ["Contact details", "Current phone, email or form, and when people can expect a reply."],
              ["About page", "Who runs the business, relevant experience and how you work."],
              ["Frequently asked questions", "Real questions about price, timing, process and policies."],
              ["Individual service pages", "A separate page for each important service, if you have enough useful detail for it."],
              ["Consistent information", "The same core facts on your website, profiles and listings."],
            ]}
          />
          <h3>Vague versus clear</h3>
          <DataTable
            caption="Example wording. Only state things that are true for your business."
            columns={["Vague", "Clearer"]}
            rows={[
              ["“We provide innovative digital solutions.”", "“We design and build websites for small shops, clinics and schools in Lagos.”"],
              ["“Capturing your special moments.”", "“Wedding and traditional marriage photography in Enugu, with printed albums as an option.”"],
              ["“Your trusted plumbing experts.”", "“Leak repairs, pump installation and bathroom plumbing for homes in Ibadan. Call us to check availability.”"],
              ["“Accounting made easy for everyone.”", "“Bookkeeping software for small retailers to record sales, track expenses and send invoices.”"],
            ]}
          />
          <p>Simply having a website is not enough if it leaves out basic facts, contradicts itself or hides answers behind slogans. People struggle with that, and software has less to work with.</p>
          <Next><p>Show your homepage to someone outside your business. Ask them what you do, whom you serve and how to reach you. Rewrite whatever they can’t answer.</p></Next>
        </>
      ),
    },
    {
      id: "how-to-optimize",
      nav: "How to optimize",
      title: "How to optimize a business for AEO",
      body: (
        <>
          <p>These eight strategies make your business more useful to people and clearer to search and answer systems. None is a guaranteed ranking trick.</p>

          <h3>1. Answer real customer questions</h3>
          <p>Collect questions from sales calls, WhatsApp chats, emails, reviews and your front desk. Group similar ones. Start with those that affect a buying decision: cost, suitability, timing, risks and what happens next. Answer each where a customer would expect it, whether on a service page, an FAQ or an article.</p>

          <h3>2. Create specific, useful content</h3>
          <p>Share what you know from doing the work: how you price a job, common mistakes, real examples and honest trade-offs. Generic articles that repeat what everyone says give readers little reason to trust or choose you. Google advises creating unique content from your own knowledge. It also warns that mass-producing pages mainly to manipulate rankings or AI responses can break its spam policies.</p>

          <h3>3. Make services easy to understand</h3>
          <p>For each service, cover four things: what you offer, who it’s for, the problem it solves and what is different about how you work. Add what’s included, where you deliver it and the next step.</p>
          <ExampleBlock
            label="Service description template"
            text={"We offer [service] for [type of customer] in [location or service area].\nIt helps when [problem the customer has].\nIt includes [what they get].\nWhat’s different: [a specific, true detail about how you work].\nNext step: [how to enquire or buy]."}
          />

          <h3>4. Build credibility and trust</h3>
          <p>Use evidence a reader can weigh: honest reviews, case studies shared with permission, photos of your own work, relevant experience, real qualifications, clear policies and accurate contact details. A case study can be short: the problem, what you did and what happened.</p>
          <Callout title="Never fake trust" tone="warning">
            <p>Don’t invent reviews, clients, awards or results. On Google Maps, the rules include these: don’t offer rewards for posting, changing or removing a review; don’t discourage bad reviews or ask only happy customers; don’t pressure people to leave one while on your premises; and don’t ask for particular wording or content. Don’t give staff review targets or have them ask customers to name them. Other sites differ: Yelp, for example, tells businesses not to ask for reviews at all. Check each site’s rules and any consumer protection laws that apply to you.</p>
          </Callout>

          <h3>5. Maintain consistent business information</h3>
          <p>List every place your business appears: website, Google Business Profile, other map services, social profiles, directories and marketplaces. Make the name, location, contact details, hours and services accurate. Update old listings after a move or a change of number.</p>
          <p>For local searches on Google, a complete and accurate Business Profile matters. Google says local results are mainly based on relevance, distance and popularity, and that you can’t pay or ask for a better local ranking. To qualify, Google says a business must make in-person contact with customers during its stated hours. Online-only businesses aren’t eligible, so check the rules before creating a profile.</p>

          <h3>6. Improve website structure</h3>
          <ul>
            <li><strong>Descriptive titles:</strong> “Website Design for Schools” says more than “Our Solutions”.</li>
            <li><strong>Headings:</strong> use them to organize a page so readers can find what they need.</li>
            <li><strong>One clear topic per page:</strong> give important services their own page.</li>
            <li><strong>Internal links:</strong> link related pages, for example from a service to examples, FAQs and contact details.</li>
            <li><strong>Readable text:</strong> don’t lock important facts inside images or downloads.</li>
          </ul>
          <p>You don’t need to chop pages into tiny pieces for AI. Google says there is no ideal page length and no need to rewrite content in a special way for its AI features. Write for your readers.</p>

          <h3>7. Use structured data appropriately</h3>
          <p><strong>Structured data</strong>, often called <strong>schema markup</strong>, is code that labels facts on a page. It can tell a search engine “this is the business name” or “these are the opening hours”. Common types include <code>LocalBusiness</code>, <code>Organization</code>, <code>Product</code> and <code>Article</code>. Many website platforms and plugins can add some of it.</p>
          <ul>
            <li>It must describe content visitors can actually see. Never mark up invented reviews or facts.</li>
            <li>It can make pages eligible for some enhanced Google results, but doesn’t guarantee them.</li>
            <li>Don’t expect review stars from marking up reviews of your own business on your own site. Google makes those <code>LocalBusiness</code> and <code>Organization</code> pages ineligible, even when a third-party widget shows the reviews.</li>
            <li>Google says it isn’t required for its generative AI search features, and no special AI schema exists for them. This guide makes no claim that markup earns citations on any platform.</li>
            <li>Google stopped showing FAQ rich results in May 2026. A helpful FAQ is still useful to readers, but don’t add FAQ markup expecting that display.</li>
          </ul>
          <Callout title="What about llms.txt?">
            <p>It is a proposed text file meant to guide AI systems. Google says its Search doesn’t use it, so it neither helps nor harms visibility there. Don’t put it ahead of the basics in this guide.</p>
          </Callout>

          <h3>8. Build meaningful online mentions</h3>
          <p>Being discussed in relevant, credible places gives people, and some systems, more information about you beyond your own claims. Google cautions that chasing inauthentic mentions isn’t as helpful as it might seem. Earn them through real activity: join a professional association, speak at an event, work with partners, share useful knowledge with local media or ask suppliers to list you as a partner where that’s true.</p>
          <p>Avoid bought links meant to manipulate rankings, spammy directory blasts, fake forum posts, fake reviews and mass-produced content. Google’s spam policies cover link spam and attempts to manipulate its generative AI responses. Label paid promotion honestly.</p>
          <Next><p>Pick your most important service. Rewrite its page with the template above, then add three real customer questions and one piece of evidence.</p></Next>
        </>
      ),
    },
    {
      id: "practical-example",
      nav: "A practical example",
      title: "A practical AEO example",
      body: (
        <>
          <p><strong>Palmgate Web Studio</strong> is a made-up web design company in Lagos, used only for this example. It builds good websites, but a stranger would struggle to tell that from what’s online.</p>
          <Compare
            before={{ title: "Before", items: ["A basic website", "Homepage says “We create digital experiences”", "No individual service pages", "Few answers about cost, timing or process", "Different phone numbers and descriptions online"] }}
            after={{ title: "After", items: ["Homepage says what it builds, for whom and where", "Separate pages for business websites, online shops and redesigns", "Helpful articles answering customer questions", "A clear, well-organized FAQ", "Matching, accurate contact details", "Genuine client reviews, collected within each platform’s rules", "Accurate listings in relevant places", "Examples of completed work, shown with permission"] }}
          />
          <DataTable
            caption="Why each change may help"
            columns={["Improvement", "How it may help"]}
            rows={[
              ["Clear homepage", "Visitors and search systems can connect the company with a service, audience and city."],
              ["Service pages", "A question about online shops now has a relevant page to match."],
              ["Articles and FAQ", "Specific questions have specific answers that could be found or cited."],
              ["Accurate information and listings", "There are fewer conflicting facts to confuse customers or tools."],
              ["Reviews and past work", "People can judge the quality, and public sources say more than the company’s own claims."],
            ]}
          />
          <p>These changes may make Palmgate easier to understand and discover in search and AI-assisted tools. They don’t mean ChatGPT, Gemini or any other tool will recommend it. Competitors, the exact question, location and each platform’s own systems also affect the result. The changes should still help a human visitor decide.</p>
          <Next><p>Make your own two-column list. Be honest in the “before” column, then circle three fixes you can finish this month.</p></Next>
        </>
      ),
    },
    {
      id: "content-ideas",
      nav: "Content ideas",
      title: "AEO content ideas for businesses",
      body: (
        <>
          <p>The best ideas usually come from your customers. Here are examples:</p>
          <DataTable
            caption="Content ideas by type of business"
            columns={["Article idea", "Who might write it", "What would make it useful"]}
            rows={[
              ["How much does a website cost in Nigeria?", "Web designer", "Your real price ranges, what changes the price, ongoing costs and the date."],
              ["How to choose a wedding photographer", "Photographer", "Questions to ask, contract points, delivery times and sample full galleries."],
              ["What should I look for before hiring an interior designer?", "Interior designer", "How fees work, who buys materials and how changes are approved."],
              ["Best ways to maintain a generator", "Generator technician", "Safe routine checks, when to call a professional and a reminder to follow the manufacturer’s manual."],
              ["How to choose the right skincare product for your skin", "Skincare seller or professional", "Honest limits, reading ingredients, patch testing and when to see a dermatologist."],
              ["What to consider when hiring an accountant", "Accounting firm", "Services covered, fees, relevant registration and what records the client must provide."],
            ]}
          />
          <h3>Turn a question into content</h3>
          <Steps
            items={[
              { title: "Write the question as customers ask it", text: "Keep their wording and the details they care about." },
              { title: "Answer it first", text: "Give a direct answer near the top, including “it depends” and what it depends on." },
              { title: "Add the detail", text: "Explain the factors, steps, examples and exceptions." },
              { title: "Show how you know", text: "Name the author, use real experience and link to reliable sources for outside facts." },
              { title: "Give a next step, then keep it current", text: "Link to the related service and review facts and prices regularly." },
            ]}
          />
          <h3>Two example structures</h3>
          <p>Replace everything in brackets with true information. Don’t publish a price or promise you can’t support.</p>
          <ExampleBlock
            label="Structure for a cost question"
            text={"How much does a website cost in Nigeria?\n\nShort answer: our [type of website] projects usually cost [your real range] as of [month and year]. The final price depends mainly on [two or three factors].\n\nWhat changes the price: [factor and why]\nWhat’s included: [list]\nCosts that continue: [domain, hosting, maintenance]\nExample: [a real project, with permission]\nHow to get a quote: [next step]"}
          />
          <ExampleBlock
            label="Structure for a how-to-choose question"
            text={"How do I choose a wedding photographer?\n\nShort answer: look at full galleries from real weddings, confirm what you’ll receive and when, and agree the terms in writing.\n\n1. Style: [what to look for]\n2. Experience: [what to ask]\n3. Package: [hours, photos, albums, delivery date]\n4. Contract: [deposit, cancellation, backup plan]\n5. Warning signs: [specific examples]"}
          />
          <Next><p>Take one question from your list and publish a complete, honest answer. One page you can stand behind is better than ten thin ones.</p></Next>
        </>
      ),
    },
    {
      id: "check-visibility",
      nav: "Check your AI visibility",
      title: "How to check your AI visibility",
      body: (
        <>
          <Steps
            items={[
              { title: "Identify customer questions", text: "Choose 5 to 10 real ones. Mix general questions with ones that include your location or specialty." },
              { title: "Ask them across relevant AI tools", text: "Use the tools your customers are likely to use. Use the same wording each time." },
              { title: "See whether the business appears", text: "Note whether it is mentioned, cited or recommended, and whether the details are correct." },
              { title: "Record other businesses", text: "Write down which competitors are named." },
              { title: "Check the sources", text: "Where links are shown, open them. See what they say and whether they support the answer." },
              { title: "Look for patterns and gaps", text: "Do the same sources recur? Do competitors explain something you don’t? Is anything about you wrong?" },
              { title: "Improve what you can", text: "Fix your website and listings. Ask publishers to correct factual errors about you." },
              { title: "Repeat over time", text: "A monthly check is a reasonable start. Keep the same core questions so you can compare." },
            ]}
          />
          <Callout title="Keep the test fair">
            <p>Start a new chat for each question. Turn off memory and personalization where the tool allows, including inside temporary chats. Don’t put your business name in a discovery question. Note the date, your location and whether the tool searched the web. Run important questions more than once.</p>
          </Callout>
          <ExampleBlock label="Discovery prompt (no business name)" text="I run a small business in [city] and need a website. Which web design companies should I consider, and why? Please show your sources." />
          <ExampleBlock label="Accuracy prompt (checks what a tool says about you)" text="What does [business name] in [city] do, who does it serve, and how can I contact it? Search the web and show your sources." />
          <h3>Sample tracking table</h3>
          <DataTable
            caption="Invented entries that show how to record results"
            columns={trackerColumns}
            rows={[
              ["Which company builds websites for small businesses in Lagos?", "Tool A (searched web)", "No", "Studio X, Studio Y", "A directory; Studio X’s services page", "We aren’t in that directory. Check whether it’s reputable and relevant."],
              ["How much does a small business website cost in Nigeria?", "Tool B (searched web)", "Cited, not recommended", "None named", "Our pricing article; a blog", "Update the article and link it to our service page."],
              ["What does Palmgate Web Studio do?", "Tool A (searched web)", "Yes, with an old phone number", "Not applicable", "An old listing", "Correct the listing."],
            ]}
          />
          <div className="g-copyrow">
            <span>Start your own sheet. Paste the column headings into the first cell of a spreadsheet.</span>
            <CopyButton text={["Date", ...trackerColumns].join("\t")} label="Copy headings" what="tracking table headings" />
          </div>
          <h3>First-party reports</h3>
          <ul>
            <li><strong>Google Search Console</strong> has generative AI performance reports for Search and for Discover. At the time of checking, they showed impressions (how often your pages appeared), not clicks. You may not see them if your site has too few AI impressions, is excluded from these features or doesn’t have access yet. Google also reported a logging error that undercounted impressions for 9 to 11 November 2026, so don’t read a dip on those dates as a real loss.</li>
            <li><strong>Bing Webmaster Tools</strong> has an AI Performance report showing how often your pages are cited across supported Microsoft AI experiences. A citation count doesn’t show how prominent you were.</li>
            <li><strong>Your website analytics and your customers</strong> can show visits from AI tools and whether those lead to enquiries. Some visits won’t be identifiable, so ask people how they found you.</li>
          </ul>
          <Callout title="One test proves very little" tone="warning">
            <p>Results can vary by question wording, location, platform, personalization and time. The same question can even give different answers minutes apart. A single test is not definitive evidence that you are or aren’t visible. Treat your records as samples and look for patterns.</p>
          </Callout>
          <Next><p>Run your first round now, before making changes. This baseline gives you something to compare with later.</p></Next>
        </>
      ),
    },
    {
      id: "audit-checklist",
      nav: "Audit checklist",
      title: "AEO audit checklist",
      body: (
        <>
          <p>Use this on your own business or a client’s. An unticked box is something to investigate. This is a working checklist, not an official score, and a full list doesn’t guarantee AI visibility.</p>
          <Checklist storageKey="aeo-audit-v1" groups={checklistGroups} />
          <Next><p>From the unticked items, fix wrong or missing facts first. Then improve pages for your most important services.</p></Next>
        </>
      ),
    },
    {
      id: "action-plan",
      nav: "30-day action plan",
      title: "A simple 30-day AEO action plan",
      body: (
        <>
          <p>This plan suits a small business, or someone helping a client, with a few hours each week. Make it smaller if you need to. Thirty days is enough to improve the basics, but don’t expect a particular visibility result in that time.</p>
          <div className="g-weeks">
            {[
              { week: "Week 1", focus: "Foundation and business information", tasks: ["Write your ten real customer questions.", "Run a quick baseline test using the method in Section 9.", "Write a one-page fact sheet: name, services, audience, location, hours and contacts.", "Correct your website, business profile and main listings.", "Check indexing, crawler access and the generative AI setting in Search Console."], done: "Your main public facts match." },
              { week: "Week 2", focus: "Website structure and service pages", tasks: ["Rewrite the homepage’s opening in plain words.", "Improve or create pages for your one to three most important services.", "Update the About and Contact pages.", "Fix page titles, headings and links between related pages."], done: "A new visitor can understand what you offer and contact you." },
              { week: "Week 3", focus: "Useful content and customer questions", tasks: ["Add a focused FAQ.", "Publish one or two detailed answers to important questions.", "Add one case study or example of your work, with permission.", "On sites that allow asking, set up a no-reward, no-pressure way to invite all customers to leave honest reviews."], done: "Your key buying questions have honest answers." },
              { week: "Week 4", focus: "Visibility testing, review and improvements", tasks: ["Repeat your questions and record results.", "Review Search Console, Bing Webmaster Tools and analytics where available.", "Fix errors and note content or listing gaps.", "Add suitable structured data if your platform supports it, and test it.", "Plan next month and set a retest date."], done: "You have a record and three priorities for next month." },
            ].map((w) => (
              <div key={w.week} className="g-week">
                <p className="g-week-num">{w.week}</p>
                <h3>{w.focus}</h3>
                <ul>{w.tasks.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="g-done"><strong>Done when:</strong> {w.done}</p>
              </div>
            ))}
          </div>
          <p>Changes you see after one month may be normal variation. Pages and listings can take time to be crawled again, and model knowledge may not change on any schedule you can see.</p>
          <Next><p>Put four one-hour or longer work sessions in your calendar and name an owner for each task.</p></Next>
        </>
      ),
    },
    {
      id: "no-guarantees",
      nav: "What AEO can’t guarantee",
      title: "What AEO cannot guarantee",
      body: (
        <>
          <p>Honest AEO work starts by being clear about its limits.</p>
          <DataTable
            caption="Limits to understand before you start, or before you hire someone"
            columns={["The limit", "What it means"]}
            rows={[
              ["No guaranteed recommendation", "There is no guaranteed way to force an AI platform to recommend a business."],
              ["Platforms differ", "Being named by one tool says little about what another will do."],
              ["Answers change", "What you see today may be different tomorrow."],
              ["Visibility isn’t quality", "It can’t replace a good product, fair treatment or a good customer experience."],
              ["SEO still matters", "Being crawlable, indexed and useful in search remains important."],
              ["More isn’t automatically better", "Publishing more pages doesn’t mean better visibility. Thin, mass-produced pages can do harm."],
              ["AI can be wrong", "Answers may include outdated or incorrect facts, even when your website is correct."],
            ]}
          />
          <p>The sensible aim is to help your business become <strong>genuinely useful, understandable, credible and discoverable</strong>.</p>
          <Callout title="Questions to ask anyone selling AEO" tone="warning">
            <ul>
              <li>What exactly will you change?</li>
              <li>How will you measure results, and what can’t you measure?</li>
              <li>Do you use paid or fake reviews, spam links or mass-produced pages?</li>
              <li>Are you promising a ranking or recommendation? If so, how could you control it?</li>
            </ul>
          </Callout>
          <Next><p>If you do this for clients, put these limits in writing before work begins. Promise specific tasks and honest reporting.</p></Next>
        </>
      ),
    },
    {
      id: "takeaway",
      nav: "Final takeaway",
      title: "Final takeaway",
      body: (
        <>
          <p>Don’t focus only on getting AI to mention you. Build a strong, credible, informative online presence that helps both people and search and answer systems understand <strong>who you are, what you offer and why you may be relevant</strong>.</p>
          <blockquote className="g-quote">Be clear enough to understand, useful enough to consult and honest enough to trust.</blockquote>
          <p>Start small: correct your facts, improve your most important service page and answer one real customer question well. Then test, learn and repeat.</p>
        </>
      ),
    },
  ],
  sources: [
    { label: "Google: Optimizing your website for generative AI features on Google Search", url: GOOGLE_AI },
    { label: "Google: AI features and your website", url: "https://developers.google.com/search/docs/appearance/ai-features" },
    { label: "Google: Control how your content is used for generative AI", url: "https://developers.google.com/search/docs/fundamentals/gen-ai-controls" },
    { label: "Google: Spam policies for web search", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
    { label: "Google: General structured data guidelines", url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies" },
    { label: "Google: Search documentation updates (FAQ rich results)", url: "https://developers.google.com/search/updates" },
    { label: "Google Business Profile: Tips to improve local ranking", url: "https://support.google.com/business/answer/7091?hl=en" },
    { label: "Google Maps: Prohibited and restricted content (reviews)", url: "https://support.google.com/contributionpolicy/answer/7400114?hl=en" },
    { label: "Google: Google-Extended", url: "https://developers.google.com/crawling/docs/google-extended" },
    { label: "Google Business Profile: Eligibility and ownership guidelines", url: "https://support.google.com/business/answer/13763036" },
    { label: "Google: Review snippet structured data", url: "https://developers.google.com/search/docs/appearance/structured-data/review-snippet" },
    { label: "Yelp: Don’t Ask for Reviews", url: "https://www.yelp-support.com/article/Don-t-Ask-for-Reviews?l=en_US" },
    { label: "OpenAI: Overview of OpenAI crawlers", url: "https://developers.openai.com/api/docs/bots" },
    { label: "Anthropic: Web crawling and how site owners can block it", url: "https://support.claude.com/en/articles/8896518" },
    { label: "Perplexity: Perplexity crawlers", url: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers" },
    { label: "Microsoft Bing: AI Performance in Bing Webmaster Tools", url: "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview" },
    { label: "Search Engine Journal: Search Console AI reports rolled out worldwide", url: "https://www.searchenginejournal.com/google-search-console-ai-reports-rolled-out-worldwide/587836/" },
    { label: "Reputation Insider: Search Console undercounted AI search impressions (November 2026)", url: "https://www.reputation-insider.com/google-confirms-search-console-undercounted-ai-search-impressions/" },
    { label: "Pew Research Center: Clicks when an AI summary appears (2025)", url: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" },
  ],
};

export default content;
