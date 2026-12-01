import type { NextConfig } from 'next';
import bundleAnalyzer from '@next/bundle-analyzer';

const config: NextConfig = {
  output: 'export', // static site in out/ (Vercel or any static host)
  trailingSlash: true, // /to/sharma-family/ → out/to/sharma-family/index.html
  images: { unoptimized: true },
  turbopack: { root: __dirname }, // a stray lockfile in the home folder otherwise confuses root detection
  agentRules: false, // don't let `next dev` write AGENTS.md into the repo
};

// ANALYZE=static|json npx next build --webpack  → .next/analyze/client.(html|json). Turbopack builds: `npx next analyze`.
const analyze = process.env.ANALYZE as 'static' | 'json' | undefined;
export default bundleAnalyzer({ enabled: !!analyze, analyzerMode: analyze, openAnalyzer: false })(config);
