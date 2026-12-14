import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://reisdevx.com.br";

interface SitemapEntry {
  path: string;
  lastmod?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const { getAllPosts } = await import("@/lib/posts");
        const entries: SitemapEntry[] = [
          { path: "/" },
          { path: "/servicos" },
          { path: "/plaquinhas" },
          { path: "/portfolio" },
          { path: "/sobre" },
          { path: "/blog" },
          ...getAllPosts().map((p) => ({ path: `/blog/${p.slug}`, lastmod: p.updated || p.date })),
          { path: "/contato" },
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
