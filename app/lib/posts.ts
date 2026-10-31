import type { PaginatedPosts, Post, PostFrontmatter } from "@/types/post";

const rawPosts = import.meta.glob<{ frontmatter: PostFrontmatter }>("../routes/posts/**/*.mdx", {
  eager: true,
});

function parsePost(entryPath: string, frontmatter: PostFrontmatter): Post {
  const rawId = entryPath.replace("../routes", "");
  const slug = rawId.replace("/posts/", "").replace(/\.mdx$/, "");
  const path = `/posts/${slug}`;

  return {
    id: rawId,
    slug,
    path,
    frontmatter,
  };
}

const postsCache: Post[] = Object.entries(rawPosts)
  .filter(([, mod]) => !mod.frontmatter?.draft)
  .map(([key, mod]) => parsePost(key, mod.frontmatter))
  .sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime());

const postMap = new Map<string, Post>();
for (const post of postsCache) {
  postMap.set(post.id, post);
  postMap.set(post.slug, post);
  postMap.set(post.path, post);
  postMap.set(`${post.path}.mdx`, post);
}

export function getAllPosts(): Post[] {
  return [...postsCache];
}

export function getPostById(id: string): Post {
  const post = postMap.get(id);
  if (!post) {
    throw new Error(`Post not found: ${id}`);
  }
  return post;
}

export function getPaginatedPosts(page: number, perPage: number): PaginatedPosts {
  const allPosts = getAllPosts();
  const totalPage = Math.ceil(allPosts.length / perPage);
  const start = (page - 1) * perPage;
  const end = start + perPage;

  return { posts: allPosts.slice(start, end), totalPage };
}

export function getCategorizedPosts(category: string): Post[] {
  return postsCache.filter((post) => post.frontmatter.categories?.includes(category));
}

export function getCategories(): string[] {
  const categories = postsCache.flatMap((post) => post.frontmatter.categories ?? []);
  return Array.from(new Set(categories));
}

export function getCategoriesWithCount(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const post of postsCache) {
    if (post.frontmatter.categories) {
      for (const cat of post.frontmatter.categories) {
        counts[cat] = (counts[cat] || 0) + 1;
      }
    }
  }
  return counts;
}
