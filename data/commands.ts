export const categories = ["Planning", "Context & Memory", "Workflow", "Productivity"] as const;
export type Category = (typeof categories)[number];

export type Command = {
  slug: string;
  /** What gets typed, and what the card's main copy button copies. */
  name: string;
  /** Full form including optional arguments. */
  syntax: string;
  aliases?: string[];
  category: Category;
  featured?: boolean;
  title: string;
  summary: string;
  what: string[];
  when: string[];
  example: {
    scenario: string;
    /** Exactly what you type into Claude Code. */
    input: string;
    result: string;
  };
  tip: string;
  /** Accuracy caveats: version changes and limits. */
  note?: { label: string; text: string };
  keywords: string[];
  docs: string;
};

const DOCS = "https://code.claude.com/docs/en";

/** Order matters: the first five are the commands featured in the video. */
export const commands: Command[] = [
  {
    slug: "memory",
    name: "/memory",
    syntax: "/memory",
    category: "Context & Memory",
    featured: true,
    title: "Give Claude context that lasts.",
    summary: "View and edit the instructions and notes Claude carries into future sessions.",
    what: [
      "Each new session starts with a fresh context window (Claude's working memory). Two things carry knowledge across: CLAUDE.md files, which are instructions you write, and auto memory, which is notes Claude saves for itself based on your corrections and preferences.",
      "/memory lists your memory files. You can open one in your editor (choosing a file that doesn't exist yet creates it), turn auto memory on or off, and open the auto memory folder to read or delete what Claude saved.",
      "Where you write matters. ./CLAUDE.md is for the project and can be shared with your team through Git. ~/.claude/CLAUDE.md holds your preferences for every project. CLAUDE.local.md is for private project notes, so add it to .gitignore.",
    ],
    when: [
      "You keep repeating the same rule, such as which package manager to use.",
      "You want teammates' sessions to follow the same project conventions.",
      "Claude seems to be working from an outdated or wrong note, and you want to find and fix it.",
    ],
    example: {
      scenario: "Your project uses pnpm and tests must pass before a commit. To save that as a project rule, type this as a normal message:",
      input: "Add to CLAUDE.md: use pnpm, not npm. Run pnpm test before committing. API handlers live in src/api/.",
      result: "Claude writes the rules to CLAUDE.md. Run /memory to open the file and check the wording. If you only say \"remember that we use pnpm\", Claude saves it to auto memory instead.",
    },
    tip: "Keep each CLAUDE.md under about 200 lines and make rules concrete. \"Run pnpm test before committing\" works better than \"test your changes\".",
    note: {
      label: "Good to know",
      text: "Memory is guidance, not enforcement. To actually block an action, use /permissions. Auto memory stays on your machine and isn't synced to other computers or cloud environments.",
    },
    keywords: ["claude.md", "remember", "instructions", "preferences", "persistent", "auto memory", "conventions", "rules"],
    docs: `${DOCS}/memory`,
  },
  {
    slug: "agents",
    name: "/agents",
    syntax: "/agents",
    category: "Workflow",
    featured: true,
    title: "Delegate work to specialized agents.",
    summary: "Your starting point for subagents: helpers that do a side task separately and report back.",
    what: [
      "A subagent is a helper with its own context window. It handles one job, such as searching a codebase or reviewing a file, and sends a summary back, so the detailed searching doesn't crowd your main conversation.",
      "In current versions, /agents does not open a manager. It prints a reminder: ask Claude to create or manage subagents, or edit the files yourself. Project subagents live in .claude/agents/ and personal ones in ~/.claude/agents/. Each file needs a name and a description.",
      "You don't always need your own. Claude Code includes built-in subagents such as Explore (read-only code search), and you can ask for delegation in plain English.",
    ],
    when: [
      "A task produces lots of output you don't need to keep, like test logs or a wide code search.",
      "Independent areas can be investigated at the same time.",
      "You want a focused reviewer with limited tools, for example one that can read but not edit.",
      "Skip it for a quick, targeted change or work that needs back-and-forth. A subagent you create starts without your chat history, and delegating adds time.",
    ],
    example: {
      scenario: "You've joined an unfamiliar codebase and need to understand how a few parts connect. Send this as a normal message:",
      input: "Use separate subagents in parallel to investigate authentication, the database layer, and the API routes. Don't edit anything. Summarize how they connect and list any risks.",
      result: "Each subagent explores one area, and Claude combines their findings into one answer. To make a reusable helper, ask: \"Create a read-only code-reviewer subagent for this project.\"",
    },
    tip: "Give each subagent a clear job, a limit on what it may change, and the format you want back. Use /tasks to see which ones are running.",
    note: {
      label: "Changed command",
      text: "The interactive /agents screen exists only in Claude Code v2.1.197 and earlier. Many older tutorials still show it. Also, /rewind usually can't restore every file a subagent edits, so keep your work in Git.",
    },
    keywords: ["subagent", "delegate", "parallel", "explore", "review", "specialist", "investigate codebase", "split task"],
    docs: `${DOCS}/sub-agents`,
  },
  {
    slug: "plan",
    name: "/plan",
    syntax: "/plan [task]",
    category: "Planning",
    featured: true,
    title: "Think through the task before implementing.",
    summary: "Have Claude investigate and propose an approach before it edits your code.",
    what: [
      "/plan switches Claude into plan mode. Add a task after it and Claude starts planning that task right away. It can read files and run commands to explore, then writes a plan. In the standard setup, it doesn't edit your source code until you approve.",
      "When the plan is ready, you can approve it and let Claude work more independently, approve it and review each edit yourself, or keep planning and say what to change.",
    ],
    when: [
      "A feature touches several files.",
      "You're not sure how the existing code works.",
      "A wrong approach would be expensive, such as a database or login change.",
      "For a typo or a one-line fix, just ask for the change.",
    ],
    example: {
      scenario: "You want to add password reset, but first you want to see how it fits your current sign-in code.",
      input: "/plan Add password reset by email. First study the current auth flow, then list the files to change, edge cases, and how we'll test it.",
      result: "Claude investigates and presents a plan. Check it for missed cases, such as expired links, before you approve.",
    },
    tip: "Press Ctrl+G to edit the proposed plan in your text editor. Press Shift+Tab to cycle permission modes, including leaving plan mode without approving.",
    note: {
      label: "Safety",
      text: "In an interactive terminal session where bypass permissions mode is available, plan mode's edit block is not enforced. Claude is still told not to edit, but an attempted edit would run without a prompt.",
    },
    keywords: ["plan mode", "design", "architecture", "new feature", "before coding", "approve", "investigate"],
    docs: `${DOCS}/permission-modes`,
  },
  {
    slug: "rewind",
    name: "/rewind",
    syntax: "/rewind",
    aliases: ["/checkpoint", "/undo"],
    category: "Workflow",
    featured: true,
    title: "Return to an earlier point.",
    summary: "Roll back the conversation, Claude's file edits, or both to an earlier prompt.",
    what: [
      "Claude Code saves a checkpoint of your code before each prompt that starts a turn. /rewind lists your earlier prompts. Pick one, then choose what to do.",
      "You can restore code and conversation, only the conversation (keeping current code), or only the code (keeping the chat). Code options appear only when there are tracked file changes to undo. You can also summarize the messages before or after that point to free up context, without changing files.",
    ],
    when: [
      "Claude went in the wrong direction and you want to try a better prompt.",
      "An experiment broke working code.",
      "A long debugging detour is filling your context and a summary would do.",
    ],
    example: {
      scenario: "You asked Claude to refactor your data fetching. Two prompts later, pages are broken and you dislike the approach. Run:",
      input: "/rewind",
      result: "Select the refactor prompt, then \"Restore code and conversation\". Your original prompt returns to the input box so you can rewrite it. You can also press Esc twice when the input is empty.",
    },
    tip: "Commit to Git before risky work. Checkpoints are a quick safety net, not version history.",
    note: {
      label: "What it can't undo",
      text: "Files changed only by terminal commands aren't tracked (later command changes to a file Claude had already edited can be undone). Manual edits and other sessions' edits normally aren't captured, many subagent edits aren't, and symlinked or hard-linked files are skipped. It doesn't reverse outside actions such as a deploy, a push, or a database change. File snapshots cover the 100 most recent checkpoints and are cleaned up after about 30 days by default.",
    },
    keywords: ["undo", "revert", "restore", "checkpoint", "rollback", "mistake", "recover", "summarize"],
    docs: `${DOCS}/checkpointing`,
  },
  {
    slug: "goal",
    name: "/goal",
    syntax: "/goal [condition | clear]",
    category: "Productivity",
    featured: true,
    title: "Keep the task focused on the outcome.",
    summary: "Set a finish line, and Claude keeps working across turns until it's reached.",
    what: [
      "/goal is a built-in command. You describe what \"done\" looks like and Claude starts right away. After each turn, a separate small, fast model checks the conversation against your condition. If it isn't met, Claude continues without waiting for you.",
      "The goal clears when the condition is met, judged impossible, or stopped by an error you need to fix. Type /goal alone to check progress, or /goal clear to stop early. There is one active goal per session.",
    ],
    when: [
      "The task is substantial and has a result you can verify: tests pass, a build succeeds, or a list of issues is empty.",
      "A migration or refactor will take many steps.",
      "Avoid vague goals such as \"make the code better\".",
    ],
    example: {
      scenario: "Your sign-in tests are failing and you want Claude to keep going until they're fixed.",
      input: "/goal all tests in test/auth pass and the lint step is clean, without changing any test files, or stop after 20 turns",
      result: "Claude works turn by turn and runs the checks. The checker can't run commands or open files itself, so the proof needs to appear in the conversation.",
    },
    tip: "Include one measurable result, how to prove it, what must not change, and a turn or time limit. A condition can be up to 4,000 characters.",
    note: {
      label: "Permissions and limits",
      text: "A goal doesn't change your permission mode, so Claude may still stop to ask for approval. The extra checks use some tokens. /goal needs a trusted workspace and is unavailable if hooks are disabled by your settings or organization.",
    },
    keywords: ["objective", "autonomous", "done", "completion condition", "keep working", "until tests pass", "outcome", "loop"],
    docs: `${DOCS}/goal`,
  },
  {
    slug: "init",
    name: "/init",
    syntax: "/init",
    category: "Planning",
    title: "Set up a project guide.",
    summary: "Generate a starting CLAUDE.md so Claude has a guide to your project.",
    what: [
      "/init sets up your project with a CLAUDE.md guide, the instruction file Claude reads for project context. Treat the result as a first draft that you review and edit.",
    ],
    when: [
      "You're using Claude Code in a repository for the first time.",
      "Your project has no written guidance for Claude yet.",
    ],
    example: {
      scenario: "You've just opened an existing web app in Claude Code. Run:",
      input: "/init",
      result: "Review the new CLAUDE.md. Check that build and test commands are right, and add team rules Claude couldn't work out from the code.",
    },
    tip: "Delete anything obvious or wrong. A short, accurate file is more useful than a long one. Use /memory to edit it later.",
    keywords: ["setup", "onboarding", "new project", "claude.md", "getting started", "repository"],
    docs: `${DOCS}/memory`,
  },
  {
    slug: "context",
    name: "/context",
    syntax: "/context [all]",
    category: "Planning",
    title: "See what's filling the context window.",
    summary: "Check how much working space is left and what is using it.",
    what: [
      "The context window is everything Claude can consider at once: your messages, files it has read, memory files, tools, and more. /context shows usage as a colored grid, with warnings and suggestions. Add all to expand the item-by-item breakdown.",
    ],
    when: [
      "Before starting a large task in a long session.",
      "You want to confirm that your CLAUDE.md actually loaded.",
      "You're deciding whether to compact or start fresh.",
    ],
    example: {
      scenario: "You've been debugging for an hour and are about to start another feature. Run:",
      input: "/context",
      result: "See what takes the most space. If you still need the history, use /compact. If the next task is unrelated, use /clear.",
    },
    tip: "If Claude ignores a project rule, first check here that the file containing it is loaded.",
    keywords: ["tokens", "context window", "usage", "space", "limit", "debug", "loaded files"],
    docs: `${DOCS}/context-window`,
  },
  {
    slug: "compact",
    name: "/compact",
    syntax: "/compact [instructions]",
    category: "Context & Memory",
    title: "Free up room and keep going.",
    summary: "Summarize a long conversation so you can continue with more space.",
    what: [
      "/compact replaces the conversation history Claude is working with by a summary, which frees context. You can add instructions saying what the summary should focus on.",
    ],
    when: [
      "A session is getting long but you're still on the same task.",
      "You've finished a stage, such as investigation, and are moving to implementation.",
    ],
    example: {
      scenario: "You've found a bug's cause after a lot of searching and want to keep only what matters.",
      input: "/compact Keep the root cause, the files we changed, the test commands, and what is still left to do",
      result: "You continue the same task from a focused summary.",
    },
    tip: "A summary can drop detail. Put rules that must last in CLAUDE.md: your project-root file survives compaction, but instructions given only in chat may not.",
    keywords: ["summarize", "context window", "tokens", "long session", "shrink", "free space"],
    docs: `${DOCS}/commands`,
  },
  {
    slug: "clear",
    name: "/clear",
    syntax: "/clear [name]",
    aliases: ["/reset", "/new"],
    category: "Context & Memory",
    title: "Start the next task fresh.",
    summary: "Begin a new conversation with empty context, without losing the old one.",
    what: [
      "/clear starts a new conversation with empty context. The previous one can still be reopened with /resume. A name after the command labels the old conversation so it's easier to find. It also removes any active /goal.",
    ],
    when: [
      "You're switching to an unrelated task.",
      "The conversation is cluttered with failed attempts and a clean start would help.",
    ],
    example: {
      scenario: "You've fixed a checkout bug and now want to work on the settings page.",
      input: "/clear checkout-bugfix",
      result: "You get a clean conversation, and the old one is labeled checkout-bugfix in the /resume list.",
    },
    tip: "Same task? Use /compact. New task? Use /clear. Clearing the chat is not a way to undo file changes.",
    keywords: ["reset", "new conversation", "fresh start", "wipe context", "switch task"],
    docs: `${DOCS}/commands`,
  },
  {
    slug: "resume",
    name: "/resume",
    syntax: "/resume [session]",
    aliases: ["/continue"],
    category: "Workflow",
    title: "Pick up where you left off.",
    summary: "Reopen an earlier conversation by name or ID, or choose it from a list.",
    what: [
      "/resume brings back a past conversation. Run it alone to open the session picker, or add a session name or ID to go straight there.",
    ],
    when: [
      "You're returning to unfinished work the next day.",
      "You cleared the chat and need the earlier discussion again.",
    ],
    example: {
      scenario: "Yesterday you saved your checkout work with /clear checkout-bugfix. Today you need it back.",
      input: "/resume checkout-bugfix",
      result: "The earlier conversation reopens. Your files may have changed since then, so ask Claude to check their current state before editing.",
    },
    tip: "From your normal terminal, claude --continue reopens the most recent conversation in the current folder, and claude --resume lets you choose one.",
    keywords: ["history", "previous session", "continue", "reopen", "past conversation"],
    docs: `${DOCS}/sessions`,
  },
  {
    slug: "diff",
    name: "/diff",
    syntax: "/diff",
    category: "Workflow",
    title: "Check what changed.",
    summary: "Inspect changed files and line-by-line edits without leaving Claude Code.",
    what: [
      "/diff shows the changes in your working tree: Claude's edits along with anything else you haven't committed. A diff marks which lines were added and removed. Depending on your display, it opens as a side panel or a dialog.",
    ],
    when: [
      "After Claude finishes an edit.",
      "Before you commit.",
      "Something broke and you want to see what's different.",
    ],
    example: {
      scenario: "Claude says your form validation is finished. Before accepting that, run:",
      input: "/diff",
      result: "Read the changed files, including any tests. Look for edits you didn't ask for, removed checks, and leftover debugging code.",
    },
    tip: "Per-turn views only include changes made with Claude's file editing tools. Check the Current view to include changes made by terminal commands.",
    note: {
      label: "Don't miss files",
      text: "In current versions, the side panel's file list skips test files and generated files, and collapses changes from before this session into one line. Click those count lines to expand them. The panel needs fullscreen rendering, a Git repository, a terminal at least 110 columns wide, and Claude Code v2.1.287 or later.",
    },
    keywords: ["changes", "git", "review edits", "compare", "uncommitted", "files changed"],
    docs: `${DOCS}/interactive-mode`,
  },
  {
    slug: "code-review",
    name: "/code-review",
    syntax: "/code-review [effort] [--fix] [target]",
    aliases: ["/review"],
    category: "Workflow",
    title: "Get a bug check before you ship.",
    summary: "Ask Claude to look for bugs in your branch, a pull request, or a folder.",
    what: [
      "With no target, it reviews your branch's unpushed commits and uncommitted changes. You can instead give a pull request number, branch, path, or commit range. It looks for correctness bugs and may also suggest cleanups.",
      "It asks for a report only, unless you add --fix to have Claude apply the findings. Effort levels from low to max trade fewer, more confident findings for broader coverage.",
    ],
    when: [
      "Before opening a pull request.",
      "After a large change.",
      "When you want a second look at one sensitive folder.",
    ],
    example: {
      scenario: "You changed your sign-in code and want it checked before a teammate sees it.",
      input: "/code-review src/auth",
      result: "Claude reports its findings. Verify each one, then ask it to fix the ones you agree with.",
    },
    tip: "A level you type, such as /code-review high, is remembered for later reviews. A review can miss things, so still run your tests.",
    note: {
      label: "Version and usage",
      text: "This is a skill bundled with Claude Code, and /review is its alias (before v2.1.223, /review worked differently). Reviews count toward your usage. Files changed by a background --fix may not be restorable with /rewind. The ultra option is a separate, deeper cloud review.",
    },
    keywords: ["review", "bugs", "pull request", "pr", "quality", "before commit", "fix"],
    docs: `${DOCS}/code-review-local`,
  },
  {
    slug: "btw",
    name: "/btw",
    syntax: "/btw [question]",
    category: "Productivity",
    title: "Ask a side question without derailing the task.",
    summary: "Get a quick answer that doesn't get added to your conversation history.",
    what: [
      "/btw answers a question using what's already in the conversation. The question and answer stay out of the history, and you can ask while Claude is working without interrupting it.",
      "It has no tools: it can't open new files, run commands, or search to answer you.",
    ],
    when: [
      "You forgot a file name or a decision from earlier.",
      "You want a quick clarification while Claude is mid-task.",
    ],
    example: {
      scenario: "Claude is halfway through a change and you can't remember which settings file it mentioned.",
      input: "/btw What was the name of that config file again?",
      result: "A separate answer appears while the main task carries on.",
    },
    tip: "If the answer needs new research, send a normal message or ask Claude to use a subagent.",
    keywords: ["side question", "quick question", "interrupt", "by the way", "clarify"],
    docs: `${DOCS}/interactive-mode`,
  },
  {
    slug: "permissions",
    name: "/permissions",
    syntax: "/permissions",
    aliases: ["/allowed-tools"],
    category: "Productivity",
    title: "Decide what Claude can do.",
    summary: "Manage which actions are allowed, need your approval, or are blocked.",
    what: [
      "/permissions opens your rules and shows which settings file each comes from. Allow lets a matching action run without asking, Ask requires confirmation, and Deny blocks it.",
      "Deny is checked first, then Ask, then Allow. A narrow Allow rule can't make an exception to a broader Deny rule.",
    ],
    when: [
      "You're tired of approving the same safe command.",
      "You want a confirmation or a block on riskier commands.",
      "Something is being blocked and you want to know which rule did it.",
    ],
    example: {
      scenario: "You trust your project's test script and don't want to approve it every time. Open the dialog:",
      input: "/permissions",
      result: "Add an Allow rule such as Bash(npm test *). Check what your script actually runs before you allow it.",
    },
    tip: "Keep Allow rules narrow. Bash(git log *) allows only git log commands, while Bash(git *) allows every git command.",
    note: {
      label: "Safety",
      text: "Command rules match the command text, so a differently written command may not match. Don't rely on one Deny rule as a complete security barrier; use sandboxing or hooks when you need stronger guarantees.",
    },
    keywords: ["security", "allow", "deny", "ask", "approval", "tools", "safety", "prompts"],
    docs: `${DOCS}/permissions`,
  },
  {
    slug: "doctor",
    name: "/doctor",
    syntax: "/doctor",
    aliases: ["/checkup"],
    category: "Productivity",
    title: "Check your setup when something's off.",
    summary: "Diagnose installation and configuration problems and get proposed fixes.",
    what: [
      "/doctor runs a setup checkup covering things like installation health, invalid settings files, unused extensions, and CLAUDE.md problems. It proposes fixes, and Claude applies them after you confirm.",
    ],
    when: [
      "A setting or extension isn't behaving as expected.",
      "Something stopped working after a setup change or update.",
    ],
    example: {
      scenario: "A setting you added seems to have no effect. Run:",
      input: "/doctor",
      result: "Read the diagnosis and each proposed fix before you confirm it.",
    },
    tip: "If you can't start a session, run claude doctor in your normal terminal. It prints read-only diagnostics.",
    note: {
      label: "Good to know",
      text: "In current versions /doctor is a skill bundled with Claude Code. For sign-in, installation, or connection failures, also check the official troubleshooting guide.",
    },
    keywords: ["troubleshoot", "diagnose", "broken", "installation", "settings", "error", "health check", "fix setup"],
    docs: `${DOCS}/debug-your-config`,
  },
];
