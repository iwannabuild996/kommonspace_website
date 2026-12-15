import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { PAY_META } from "./src/lib/payMeta";

// The site is a client-rendered SPA, and WhatsApp/Facebook link previews don't run JS,
// so they only see the tags in the served HTML. After the build, write dist/pay/index.html
// (a copy of index.html with /pay's own tags). Vercel serves real files before the SPA rewrite.
const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const payPreviewPage = () => ({
  name: "pay-preview-page",
  apply: "build" as const,
  closeBundle() {
    const dist = path.resolve(__dirname, "dist");
    const src = path.join(dist, "index.html");
    if (!fs.existsSync(src)) return;
    const m = PAY_META;
    let html = fs.readFileSync(src, "utf-8");
    const swap = (re: RegExp, to: string) => {
      if (!re.test(html)) throw new Error(`pay-preview-page: tag not found: ${re}`);
      html = html.replace(re, () => to);
    };
    swap(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`);
    swap(/<meta name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${esc(m.description)}" />`);
    swap(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${m.url}" />`);
    swap(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(m.title)}" />`);
    swap(/<meta property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${esc(m.description)}" />`);
    swap(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${m.url}" />`);
    swap(
      /<meta property="og:image" content="[^"]*" \/>/,
      `<meta property="og:image" content="${m.image}" />\n  <meta property="og:image:width" content="1200" />\n  <meta property="og:image:height" content="630" />\n  <meta property="og:image:alt" content="${esc(m.imageAlt)}" />`
    );
    swap(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${m.image}" />`);
    swap(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(m.title)}" />`);
    swap(/<meta name="twitter:description"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${esc(m.description)}" />`);
    fs.mkdirSync(path.join(dist, "pay"), { recursive: true });
    fs.writeFileSync(path.join(dist, "pay", "index.html"), html);
  },
});
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 5173,
  },
  preview: {
    port: 5174,
  },
  plugins: [
    react(),
    payPreviewPage(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
