import { describe, expect, it } from "vite-plus/test";
import { Image, MarkdownImage } from "@/components/image";

describe("Image component", () => {
  it("renders an accessible figure with link, lazy image, and caption", async () => {
    const vnode = Image({
      src: "/static/images/test.webp",
      alt: "Alternative text",
      caption: "A nice photo caption",
    });

    const html = String(await vnode);
    expect(html).toContain('href="/static/images/test.webp"');
    expect(html).toContain('src="/static/images/test.webp"');
    expect(html).toContain('alt="Alternative text"');
    expect(html).toContain("A nice photo caption");
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('decoding="async"');
  });

  it("renders eager loading when priority is true", async () => {
    const vnode = Image({
      src: "/static/images/hero.webp",
      alt: "Hero image",
      priority: true,
    });

    const html = String(await vnode);
    expect(html).toContain('loading="eager"');
    expect(html).toContain('fetchpriority="high"');
  });

  it("renders markdown image with lazy loading and styling classes", async () => {
    const vnode = MarkdownImage({
      src: "/static/images/sample.webp",
      alt: "Sample image",
    });

    const html = String(await vnode);
    expect(html).toContain('src="/static/images/sample.webp"');
    expect(html).toContain('alt="Sample image"');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('decoding="async"');
    expect(html).toContain("rounded-lg");
  });
});
