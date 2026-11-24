import { defineConfig, type HtmlTagDescriptor, type Plugin } from "vite";
import figmaConfig from "./vite.config";

function keepFigmaTag({ tag, attrs }: HtmlTagDescriptor) {
  if (tag === "link") return attrs?.rel !== "icon";
  if (tag !== "meta") return true;

  return (
    attrs?.name !== "description" &&
    !String(attrs?.name ?? "").startsWith("twitter:") &&
    !String(attrs?.property ?? "").startsWith("og:")
  );
}

export default defineConfig((env) => {
  const config = figmaConfig(env);
  // Figma Make regenerates its config and site settings on export. The
  // branding in index.html takes precedence over its generated defaults.
  const figmaSite = config.plugins?.find(
    (plugin): plugin is Plugin =>
      !!plugin && "name" in plugin && plugin.name === "figma-site-configuration",
  );
  const hook = figmaSite?.transformIndexHtml;
  if (!figmaSite || !hook) return config;

  const handler = typeof hook === "function" ? hook : hook.handler;
  figmaSite.transformIndexHtml = {
    order: typeof hook === "function" ? undefined : hook.order,
    async handler(html, context) {
      const result = await handler.call(this, html, context);
      if (Array.isArray(result)) return result.filter(keepFigmaTag);
      if (!result || typeof result === "string") return result;
      return { ...result, tags: result.tags?.filter(keepFigmaTag) };
    },
  };
  return config;
});
