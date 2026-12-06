import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import iosPrivacy from "./src/data/ios-privacy.json";

const escapeText = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const privacyMarkup = [
  `<h1>${escapeText(iosPrivacy.title)}</h1>`,
  `<p class="updated">Updated ${escapeText(iosPrivacy.updated)}</p>`,
  ...iosPrivacy.sections.map(({ heading, body }) =>
    `<section><h2>${escapeText(heading)}</h2><p>${escapeText(body)}</p></section>`
  ),
].join("\n");

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        privacy: path.resolve(__dirname, "privacy/index.html"),
        chickenHop: path.resolve(__dirname, "games/chicken-hop/index.html"),
        hunterGuy: path.resolve(__dirname, "games/hunter-guy/index.html"),
        burb: path.resolve(__dirname, "games/burb/index.html"),
        gunny: path.resolve(__dirname, "games/gunny/index.html"),
        torpedo: path.resolve(__dirname, "games/torpedo/index.html"),
        main: path.resolve(__dirname, "index.html"),
      },
    },
  },
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    {
      name: "ios-privacy-page",
      transformIndexHtml: (html: string) => html.replace("<!-- ios-privacy-policy -->", () => privacyMarkup),
    },
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
