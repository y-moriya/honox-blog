import { NOT_FOUND_HEAD, NotFound } from "@/components/not-found";
import { createRoute } from "honox/factory";

export default createRoute((c) => {
  return c.render(<NotFound />, NOT_FOUND_HEAD);
});
