export const mcpTransports = [
  "stdio",
  "streamable-http",
  "sse",
] as const;

export type McpTransport = (typeof mcpTransports)[number];

type McpSupport = {
  transports: readonly [McpTransport, ...McpTransport[]];
};

export type CompatibleClient = {
  name: string;
  description: string;
  homepageUrl: string;
  instructionsUrl?: string;
  sourceUrl?: string;
  logo?: {
    lightSrc: string;
    darkSrc?: string;
    alt?: string;
    scale?: number;
  };
  supports: {
    skills?: true;
    mcp?: McpSupport;
    hooks?: true;
  };
};

export const compatibleClients: readonly CompatibleClient[] = [
  {
    name: "VS Code",
    description:
      "Visual Studio Code combines the simplicity of a code editor with what developers need for their core edit-build-debug cycle.",
    homepageUrl: "https://code.visualstudio.com/",
    instructionsUrl:
      "https://code.visualstudio.com/docs/agent-customization/agent-plugins",
    sourceUrl: "https://github.com/microsoft/vscode",
    logo: {
      lightSrc: "/images/logos/vscode/light.svg",
      darkSrc: "/images/logos/vscode/dark.svg",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http", "sse"],
      },
    },
  },
  {
    name: "Cursor",
    description:
      "Cursor is an AI editor and coding agent. Use it to understand your codebase, plan and build features, fix bugs, review changes, and work with the tools you already use.",
    homepageUrl: "https://cursor.com/",
    instructionsUrl: "https://cursor.com/docs/plugins",
    logo: {
      lightSrc: "/images/logos/cursor/light.svg",
      darkSrc: "/images/logos/cursor/dark.svg",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http", "sse"],
      },
      hooks: true,
    },
  },
  {
    name: "GitHub Copilot",
    description:
      "GitHub Copilot is an AI coding assistant that helps developers build, understand, and ship software across editors, terminals, GitHub, and its desktop app.",
    homepageUrl: "https://github.com/features/copilot",
    instructionsUrl:
      "https://docs.github.com/en/copilot/concepts/agents/about-plugins",
    logo: {
      lightSrc: "/images/logos/github/light.svg",
      darkSrc: "/images/logos/github/dark.svg",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http", "sse"],
      },
      hooks: true,
    },
  },
  {
    name: "ChatGPT & Codex",
    description:
      "ChatGPT brings together agents for different kinds of work, including Codex for software development and ChatGPT Work for broader work. Use ChatGPT across desktop, web, and mobile, with Codex also available in your editor and terminal.",
    homepageUrl: "https://chatgpt.com/codex/",
    instructionsUrl: "https://developers.openai.com/plugins",
    sourceUrl: "https://github.com/openai/codex",
    logo: {
      lightSrc: "/images/logos/chatgpt/light.svg",
      darkSrc: "/images/logos/chatgpt/dark.svg",
      alt: "ChatGPT",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http"],
      },
      hooks: true,
    },
  },
  {
    name: "Kiro",
    description:
      "Kiro helps you do your best work by bringing structure to AI coding with spec-driven development.",
    homepageUrl: "https://kiro.dev/",
    instructionsUrl: "https://kiro.dev/docs/powers/",
    logo: {
      lightSrc: "/images/logos/kiro/light.svg",
      darkSrc: "/images/logos/kiro/dark.svg",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http", "sse"],
      },
      hooks: true,
    },
  },
  {
    name: "Hermes Agent",
    description:
      "Hermes Agent is a personal AI agent that runs across a CLI, a desktop app, and messaging platforms. It learns across sessions, runs scheduled jobs, and drives a real terminal and browser.",
    homepageUrl: "https://hermes-agent.nousresearch.com/",
    instructionsUrl:
      "https://hermes-agent.nousresearch.com/docs/developer-guide/plugins#portable-agent-plugins-v1-packages",
    sourceUrl: "https://github.com/NousResearch/hermes-agent",
    logo: {
      lightSrc: "/images/logos/hermes/light.svg",
      darkSrc: "/images/logos/hermes/dark.svg",
      alt: "Hermes Agent",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http"],
      },
    },
  },
  {
    name: "OpenClaw",
    description:
      "OpenClaw is an open-source personal AI assistant that runs locally and connects to the messaging platforms and tools you already use.",
    homepageUrl: "https://openclaw.ai/",
    instructionsUrl: "https://docs.openclaw.ai/plugins/bundles",
    sourceUrl: "https://github.com/openclaw/openclaw",
    logo: {
      lightSrc: "/images/logos/openclaw/light.svg",
      darkSrc: "/images/logos/openclaw/dark.svg",
      alt: "OpenClaw",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http", "sse"],
      },
    },
  },
  {
    name: "Grok Bot",
    description:
      "AI teammates you can give real work to. Bots can sign in to your tools, use them just like you do, and come back with finished work.",
    homepageUrl: "https://x.ai/bot",
    instructionsUrl:
      "https://docs.x.ai/grok-bot/skills-routines-and-automations",
    logo: {
      lightSrc: "/images/logos/grok-bot/light.svg",
      darkSrc: "/images/logos/grok-bot/dark.svg",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http", "sse"],
      },
    },
  },
  {
    name: "NanoClaw",
    description:
      "NanoClaw is a lightweight personal AI assistant that runs each agent in an isolated container and connects to WhatsApp, Telegram, Slack, and other messaging apps.",
    homepageUrl: "https://nanoclaw.dev/",
    instructionsUrl:
      "https://github.com/nanocoai/nanoclaw/blob/main/docs/templates.md",
    sourceUrl: "https://github.com/nanocoai/nanoclaw",
    logo: {
      lightSrc: "/images/logos/nanoclaw/light.svg",
      darkSrc: "/images/logos/nanoclaw/dark.svg",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http"],
      },
    },
  },
  {
    name: "OpenHands",
    description:
      "OpenHands is an open-source platform for AI software development agents that write code, run commands, and use tools in a sandboxed workspace.",
    homepageUrl: "https://openhands.dev/",
    instructionsUrl: "https://docs.openhands.dev/overview/agent-plugins",
    sourceUrl: "https://github.com/OpenHands/software-agent-sdk",
    logo: {
      lightSrc: "/images/logos/openhands/light.svg",
      darkSrc: "/images/logos/openhands/dark.svg",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http"],
      },
    },
  },
  {
    name: "Perplexity Computer",
    description:
      "Perplexity Computer is an AI agent that researches, creates files, and uses connected tools to complete tasks.",
    homepageUrl: "https://www.perplexity.ai/computer",
    instructionsUrl:
      "https://www.perplexity.ai/help-center/en/articles/2026100802-create-or-upload-a-custom-plugin",
    logo: {
      lightSrc: "/images/logos/perplexity/light.svg",
      darkSrc: "/images/logos/perplexity/dark.svg",
      alt: "Perplexity",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["streamable-http", "sse"],
      },
    },
  },
  {
    name: "Google Antigravity",
    description:
      "Google Antigravity is an agentic development platform, allowing anyone to build in the agent-first era on a desktop app, IDE, and CLI.",
    homepageUrl: "https://antigravity.google/",
    instructionsUrl: "https://antigravity.google/docs/plugins",
    logo: {
      lightSrc: "/images/logos/antigravity/light.png",
      darkSrc: "/images/logos/antigravity/dark.png",
      alt: "Antigravity",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http"],
      },
      hooks: true,
    },
  },
  {
    name: "Devin",
    description:
      "Devin is an AI software engineer that plans, writes, tests, and reviews code. It works in the cloud, in the Devin CLI, and in Devin Desktop.",
    homepageUrl: "https://devin.ai/",
    instructionsUrl:
      "https://docs.devin.ai/cli/extensibility/plugins/overview#compatible-formats",
    logo: {
      lightSrc: "/images/logos/devin/light.svg",
      darkSrc: "/images/logos/devin/dark.svg",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http", "sse"],
      },
    },
  },
  {
    name: "Command Code",
    description:
      "Command Code is a coding agent built for open models, available in the terminal, desktop app, and IDE.",
    homepageUrl: "https://commandcode.ai/",
    instructionsUrl: "https://commandcode.ai/docs/plugins",
    logo: {
      lightSrc: "/images/logos/command-code/light.svg",
      darkSrc: "/images/logos/command-code/dark.svg",
    },
    supports: {
      skills: true,
      mcp: {
        transports: ["stdio", "streamable-http", "sse"],
      },
    },
  },
];

const markdownMcpTransportLabels: Record<McpTransport, string> = {
  stdio: "stdio",
  "streamable-http": "Streamable HTTP",
  sse: "legacy SSE",
};

export const renderCompatibleClientsMarkdown = (): string =>
  compatibleClients
    .map((client) => {
      const lines = [
        `## [${client.name}](${client.homepageUrl})`,
        "",
        client.description,
        "",
        client.supports.skills ? "- Agent Skills" : null,
        client.supports.mcp
          ? `- MCP: ${client.supports.mcp.transports
              .map((transport) => markdownMcpTransportLabels[transport])
              .join(", ")}`
          : null,
        client.instructionsUrl
          ? `- [Setup instructions](${client.instructionsUrl})`
          : null,
        client.sourceUrl ? `- [Source code](${client.sourceUrl})` : null,
      ];

      return lines
        .filter((line): line is string => line !== null)
        .join("\n");
    })
    .join("\n\n");