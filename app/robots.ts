import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        // AI search crawler allow-list (GEO-first)
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "anthropic-ai",
          "PerplexityBot",
          "CCBot",
          "Bytespider",
          "cohere-ai",
          "Google-Extended",
          "GoogleOther",
          "Applebot-Extended",
          "FacebookBot",
          "Amazonbot",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://veragya.com/sitemap.xml",
    host: "https://veragya.com",
  };
}
