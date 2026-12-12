import { Callout } from "@/components/guides/Blocks";
import type { GuideContent } from "@/content/types";
import { part1 } from "./part1";
import { part2 } from "./part2";
import { part3 } from "./part3";
import { part4 } from "./part4";
import { part5 } from "./part5";

const content: GuideContent = {
  standfirst:
    "Understand how AI and automation work together, the problems they solve, the tools behind them, and how to start building systems businesses actually need.",
  lastChecked: "12 December 2026",
  intro: (
    <Callout title="The short version">
      <ul>
        <li>AI automation connects an automated workflow to an AI model that can read, sort, summarize or write, so repetitive work needs less manual effort.</li>
        <li>Use plain rules wherever they are enough, and add AI only where understanding is needed.</li>
        <li>AI makes mistakes. Good systems are tested, monitored and keep people in charge of important decisions.</li>
        <li>For builders: start with the problem, then the tool. For business owners: start with one small, measurable process.</li>
      </ul>
    </Callout>
  ),
  sections: [...part1, ...part2, ...part3, ...part4, ...part5],
  sources: [
    { label: "n8n documentation", url: "https://docs.n8n.io/" },
    { label: "n8n: Webhook node", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook" },
    { label: "n8n: Error handling", url: "https://docs.n8n.io/flow-logic/error-handling" },
    { label: "n8n: Choose how to use n8n (Cloud or self-hosted)", url: "https://docs.n8n.io/choose-how-to-use-n8n" },
    { label: "n8n: Community licence FAQ", url: "https://docs.n8n.io/n8n-community-license/community-license/license-faq" },
    { label: "n8n: AI Agent node (tools agent)", url: "https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/tools-agent" },
    { label: "Make: Help centre, getting started", url: "https://help.make.com/get-started" },
    { label: "Make Academy", url: "https://academy.make.com/" },
    { label: "Zapier: Learn key concepts in Zaps", url: "https://help.zapier.com/hc/en-us/articles/8496181725453" },
    { label: "OpenAI API: Structured outputs", url: "https://developers.openai.com/api/docs/guides/structured-outputs" },
    { label: "OpenAI API: Prompt engineering", url: "https://developers.openai.com/api/docs/guides/prompt-engineering" },
    { label: "Anthropic: Structured outputs", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs" },
    { label: "Google Gemini API: Structured outputs", url: "https://ai.google.dev/gemini-api/docs/structured-output" },
    { label: "MDN: Overview of HTTP", url: "https://developer.mozilla.org/docs/Web/HTTP/Guides/Overview" },
    { label: "MDN: Working with JSON", url: "https://developer.mozilla.org/docs/Learn_web_development/Core/Scripting/JSON" },
  ],
};

export default content;
