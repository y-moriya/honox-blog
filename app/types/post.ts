export type PostFrontmatter = {
  title: string;
  date: string;
  description: string;
  categories?: string[];
  draft?: boolean;
};

export type Post = {
  id: string;
  slug: string;
  path: string;
  frontmatter: PostFrontmatter;
};

export type PaginatedPosts = {
  posts: Post[];
  totalPage: number;
};
