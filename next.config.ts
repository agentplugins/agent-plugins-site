import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";

const withMDX = createMDX();

const publishedSchemaPaths = [
  "/schemas/1.0.0/plugin.schema.json",
  "/schemas/1.0.0/mcp.schema.json",
  "/schemas/1.1.0/plugin.schema.json",
  "/schemas/1.1.0/mcp.schema.json",
  "/schemas/1.1.0/hooks.schema.json",
] as const;

const immutableSchemaHeaders = [
  {
    key: "Cache-Control",
    value: "public, max-age=31536000, immutable",
  },
];

const redirectHosts = [
  "open-plugins.com",
  "www.open-plugins.com",
  "agent-plugins.io",
  "www.agent-plugins.io",
  "www.agent-plugins.org",
] as const;

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// `has.value` is a regular expression. Group the complete alternation because
// Next.js anchors the value when it compiles the host condition.
const redirectHostPattern = `(?:${redirectHosts.map(escapeRegex).join("|")})`;

const legacyPageMapping = [
  ["/plugin-authors/client-extensions", "/plugin-authors/extensions"],
  [
    "/agent-builders",
    "/client-implementers/implement-an-agent-plugins-client",
  ],
  [
    "/agent-builders/components/mcp-servers",
    "/client-implementers/mcp-runtime",
  ],
  ["/agent-builders/components/skills", "/plugin-authors/skills"],
  ["/plugin-builders", "/plugin-authors/build-an-agent-plugin"],
  [
    "/plugin-builders/installation",
    "/plugin-authors/build-an-agent-plugin",
  ],
  ["/plugin-builders/specification", "/specification"],
  [
    "/supported-agents",
    "/client-implementers/implement-an-agent-plugins-client",
  ],
  ["/plugin-authors", "/plugin-authors/build-an-agent-plugin"],
  [
    "/client-implementers",
    "/client-implementers/implement-an-agent-plugins-client",
  ],
] as const;

const legacyPageRedirects = legacyPageMapping.flatMap(([source, destination]) => [
  { source, destination, permanent: true as const },
  {
    source: `${source}.:extension(md|mdx)`,
    destination: `${destination}.:extension`,
    permanent: true as const,
  },
]);

const config: NextConfig = {
  // Repository instructions are maintained by contributors, not the framework.
  agentRules: false,
  experimental: {
    turbopackFileSystemCacheForDev: true,
  },

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return publishedSchemaPaths.map((source) => ({
      source,
      headers: immutableSchemaHeaders,
    }));
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: redirectHostPattern }],
        destination: "https://agent-plugins.org/:path*",
        permanent: true,
      },
      ...legacyPageRedirects,
      {
        source: "/agent-builders/components/hooks",
        destination: "/plugin-authors/hooks",
        permanent: false,
      },
      {
        source: "/agent-builders/components/hooks.:extension(md|mdx)",
        destination: "/plugin-authors/hooks.:extension",
        permanent: false,
      },
      {
        source:
          "/agent-builders/components/:component(agents|lsp-servers|rules)",
        destination: "/specification#why-these-component-types",
        permanent: false,
      },
      {
        source:
          "/agent-builders/components/:component(agents|lsp-servers|rules).:extension(md|mdx)",
        destination:
          "/specification.:extension#why-these-component-types",
        permanent: false,
      },
      {
        source: "/plugin-builders/marketplace",
        destination: "/",
        permanent: true,
      },
      {
        source: "/plugin-builders/marketplace.:extension(md|mdx)",
        destination: "/docs.:extension",
        permanent: true,
      },
    ];
  },
};

export default withMDX(config);
