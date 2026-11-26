import {} from "hono";
import type { PostFrontmatter } from "./types/post";

export type PageHead = {
  title?: string;
  description?: string;
  noindex?: boolean;
  frontmatter?: PostFrontmatter;
};

declare module "hono" {
  interface Env {
    Variables: Record<string, unknown>;
    Bindings: Record<string, unknown>;
  }
  interface Props extends PageHead {}
  interface ContextRenderer {
    (content: string | Promise<string>, head?: PageHead): Response | Promise<Response>;
  }
}
