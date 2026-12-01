import { describe, expect, it } from "vite-plus/test";
import app from "@/server";

describe("Routes rendering contract", () => {
  it("renders the top page with post list and pagination", async () => {
    const res = await app.request("/");
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain("群青日和");
    expect(html).toContain('aria-label="Pagination"');
    expect(html).not.toContain("text-muted-foreground");
    expect(html).toContain('class="text-center text-sm text-gray-500"');
    const activeTopLinks = html.match(
      /<a href="\/" aria-current="page" class="font-bold menu-active">Top<\/a>/g,
    );
    expect(activeTopLinks).toHaveLength(2);
    expect(html).toContain('<a href="/fixed/about" class="font-bold">About</a>');
    expect(html).toContain('<a href="/fixed/contact" class="font-bold">Contact</a>');
  });

  it("renders a blog post page with title and content", async () => {
    const res = await app.request("/posts/20261017-vibe-coding");
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain("バイブコーディングで自分用アプリを量産する日々");
    expect(html).toContain("Antigravity CLI");
  });

  it("renders categories page and single category page", async () => {
    const listRes = await app.request("/categories");
    expect(listRes.status).toBe(200);
    const listHtml = await listRes.text();
    expect(listHtml).toContain("カテゴリ一覧");

    const catRes = await app.request(encodeURI("/categories/日記"));
    expect(catRes.status).toBe(200);
    const catHtml = await catRes.text();
    expect(catHtml).toContain("#日記");
  });

  it("renders fixed pages", async () => {
    const res = await app.request("/fixed/about");
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain("自己紹介");
    expect(html).toContain(
      '<a href="/fixed/about" aria-current="page" class="font-bold menu-active">About</a>',
    );
    expect(html).toContain('<a href="/" class="font-bold">Top</a>');
  });

  it("renders the contact fixed page with active navigation", async () => {
    const res = await app.request("/fixed/contact");
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain("<title>Contact - 群青日和</title>");
    expect(html).toContain('<h1 class="text-3xl font-bold text-center sm:text-left">Contact</h1>');
    expect(html).toContain(
      'href="https://userinput.app/s/did:plc:ahc72cqtqhigrlzkgjsbdv3a/3n3gxmvx6vc2z?lang=ja"',
    );
    const activeContactLinks = html.match(
      /<a href="\/fixed\/contact" aria-current="page" class="font-bold menu-active">Contact<\/a>/g,
    );
    expect(activeContactLinks).toHaveLength(2);
    expect(html).toContain('<a href="/" class="font-bold">Top</a>');
    expect(html).toContain('<a href="/fixed/about" class="font-bold">About</a>');
  });

  it("renders a post containing images with optimized attributes", async () => {
    const res = await app.request("/posts/20250420-tigers-daimotsu");
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('decoding="async"');
  });

  it("renders the static 404 route and runtime not-found handler consistently", async () => {
    const staticRes = await app.request("/404");
    expect(staticRes.status).toBe(200);
    const staticHtml = await staticRes.text();
    expect(staticHtml).toContain("ページが見つかりません");
    expect(staticHtml).toContain('<meta name="robots" content="noindex, nofollow"/>');
    expect(staticHtml).toContain('aria-label="Navigation menu"');
    expect(staticHtml).toContain('href="/app/global.css"');
    expect(staticHtml).not.toContain("text-muted-foreground");

    const runtimeRes = await app.request("/posts/nonexistent-post-slug");
    expect(runtimeRes.status).toBe(404);
    const runtimeHtml = await runtimeRes.text();
    expect(runtimeHtml).toContain("ページが見つかりません");
    expect(runtimeHtml).toContain('<meta name="robots" content="noindex, nofollow"/>');
    expect(runtimeHtml).not.toContain("/og/nonexistent-post-slug.png");
  });
});
