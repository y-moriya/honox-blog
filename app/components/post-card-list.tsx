import type { Post } from "@/types/post";
import { PostCard } from "./post-card";

interface PostCardListProps {
  posts: Post[];
}

export function PostCardList({ posts }: PostCardListProps) {
  if (posts.length === 0) {
    return <div>No posts found.</div>;
  }

  return (
    <section>
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        {posts.map((post) => (
          <li key={post.slug} class="m-2">
            <PostCard
              title={post.frontmatter.title}
              date={post.frontmatter.date}
              description={post.frontmatter.description}
              url={post.path}
              categories={post.frontmatter.categories}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
