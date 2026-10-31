import { createRoute } from "honox/factory";
import { secureHeaders } from "hono/secure-headers";
import { logger } from "hono/logger";
import { mdxComponents } from "@/components/image";

export default createRoute(logger(), secureHeaders(), async (c, next) => {
  (c as unknown as { components: typeof mdxComponents }).components = mdxComponents;
  await next();
});
