import { NOT_FOUND_HEAD, NotFound } from "@/components/not-found";
import type { NotFoundHandler } from "hono";

const handler: NotFoundHandler = (c) => {
  c.status(404);
  return c.render(<NotFound />, NOT_FOUND_HEAD);
};

export default handler;
