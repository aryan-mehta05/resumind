import type { Config } from "@react-router/dev/config";

export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: false, // Change this to "false" for deployment/production. Keep "true" in development.
} satisfies Config;
