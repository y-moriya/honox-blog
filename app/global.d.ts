import {} from "hono";
import type { PostFrontmatter } from "./types/post";

type Head = {
  title?: string;
  frontmatter?: PostFrontmatter;
};

declare module "hono" {
  interface Env {
    Variables: Record<string, unknown>;
    Bindings: Record<string, unknown>;
  }
  interface Props {
    title?: string;
    frontmatter?: PostFrontmatter;
  }
  interface ContextRenderer {
    (content: string | Promise<string>, head?: Head): Response | Promise<Response>;
  }
}
