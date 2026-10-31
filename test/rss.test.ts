import { describe, expect, it } from "vite-plus/test";
import app from "@/server";
import { SITE_CONFIG } from "@/constants/config";
import { getAllPosts } from "@/lib/posts";

describe("RSS feed contract", () => {
  it("generates valid RSS XML matching the posts", async () => {
    const res = await app.request("/rss.xml");
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("application/xml");

    const xml = await res.text();
    expect(xml).toContain(`<?xml version="1.0" encoding="UTF-8" ?>`);
    expect(xml).toContain(`<rss version="2.0">`);
    expect(xml).toContain(`<title><![CDATA[${SITE_CONFIG.title}]]></title>`);
    expect(xml).toContain(`<link>${SITE_CONFIG.baseUrl}</link>`);

    const allPosts = getAllPosts();
    for (const post of allPosts.slice(0, 5)) {
      expect(xml).toContain(`<title><![CDATA[${post.frontmatter.title}]]></title>`);
      const link = `${SITE_CONFIG.baseUrl}${post.id.replace(/\.mdx$/, "")}`;
      expect(xml).toContain(`<link>${link}</link>`);
    }
  });
});
