import { describe, expect, it } from "vite-plus/test";
import {
  getAllPosts,
  getCategories,
  getCategorizedPosts,
  getPaginatedPosts,
  getPostById,
} from "@/lib/posts";

describe("posts library contract", () => {
  it("loads all non-draft posts sorted descending by date", () => {
    const posts = getAllPosts();
    expect(posts.length).toBeGreaterThan(0);

    for (let i = 0; i < posts.length - 1; i++) {
      const current = new Date(posts[i].frontmatter.date).getTime();
      const next = new Date(posts[i + 1].frontmatter.date).getTime();
      expect(current).toBeGreaterThanOrEqual(next);
    }

    for (const post of posts) {
      expect(post.frontmatter.draft).toBeFalsy();
      expect(post.frontmatter.title).toBeTruthy();
      expect(post.frontmatter.date).toBeTruthy();
    }
  });

  it("retrieves a post by full path, slug, or with .mdx extension", () => {
    const posts = getAllPosts();
    const first = posts[0];
    const slug = first.id.replace("/posts/", "").replace(/\.mdx$/, "");

    expect(getPostById(first.id)).toEqual(first);
    expect(getPostById(slug)).toEqual(first);
    expect(getPostById(`/posts/${slug}`)).toEqual(first);
    expect(getPostById(`/posts/${slug}.mdx`)).toEqual(first);
  });

  it("throws an error when post is not found", () => {
    expect(() => getPostById("non-existent-slug-xyz")).toThrow("Post not found");
  });

  it("paginates posts accurately", () => {
    const all = getAllPosts();
    const perPage = 10;
    const expectedTotal = Math.ceil(all.length / perPage);

    const page1 = getPaginatedPosts(1, perPage);
    expect(page1.posts.length).toBe(perPage);
    expect(page1.totalPage).toBe(expectedTotal);
    expect(page1.posts[0].id).toBe(all[0].id);

    const lastPage = getPaginatedPosts(expectedTotal, perPage);
    const expectedLastPageCount = all.length - (expectedTotal - 1) * perPage;
    expect(lastPage.posts.length).toBe(expectedLastPageCount);
    expect(lastPage.totalPage).toBe(expectedTotal);
  });

  it("returns unique categories and categorized posts", () => {
    const categories = getCategories();
    expect(categories.length).toBeGreaterThan(0);
    expect(new Set(categories).size).toBe(categories.length);

    for (const cat of categories) {
      const postsInCat = getCategorizedPosts(cat);
      expect(postsInCat.length).toBeGreaterThan(0);
      for (const p of postsInCat) {
        expect(p.frontmatter.categories).toContain(cat);
      }
    }
  });
});
