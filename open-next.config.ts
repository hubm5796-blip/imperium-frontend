import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

// Without this, every single request fully re-renders from scratch --
// no caching layer at all between the Worker and Next.js's own render
// pipeline. Under rapid repeated navigation that was enough to exceed the
// Worker's CPU/subrequest budget outright ("Worker exceeded resource
// limits", reproduced directly by hitting a handful of pages in a tight
// loop). The R2 bucket is bound as NEXT_INC_CACHE_R2_BUCKET in
// wrangler.jsonc -- see https://opennext.js.org/cloudflare/caching.
export default defineCloudflareConfig({
	incrementalCache: r2IncrementalCache,
});
