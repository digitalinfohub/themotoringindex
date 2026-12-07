import { Marked, type RendererObject, type Tokens } from "marked";
import { slugifyHeading } from "@/lib/markdown";
import { withBasePath } from "@/lib/paths";

const marked = new Marked({
  gfm: true,
  breaks: false,
});

const renderer: RendererObject = {
  heading(this: { parser: { parseInline: (tokens: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
    const text = this.parser.parseInline(token.tokens);
    const id = slugifyHeading(token.text);
    const classes =
      token.depth === 2
        ? "scroll-mt-28"
        : token.depth === 3
          ? "scroll-mt-28"
          : "";
    return `<h${token.depth} id="${id}" class="${classes}">${text}</h${token.depth}>`;
  },
  link(this: { parser: { parseInline: (tokens: Tokens.Generic[]) => string } }, token: Tokens.Link) {
    const text = this.parser.parseInline(token.tokens);
    const href = withBasePath(token.href).replace(/"/g, "&quot;");
    const external = /^https?:\/\//i.test(href);
    const attrs = external
      ? ' target="_blank" rel="noopener noreferrer"'
      : "";
    const title = token.title ? ` title="${token.title.replace(/"/g, "&quot;")}"` : "";
    return `<a href="${href}"${title}${attrs}>${text}</a>`;
  },
  image(token: Tokens.Image) {
    const alt = token.text.replace(/"/g, "&quot;");
    return `<img src="${withBasePath(token.href)}" alt="${alt}" loading="lazy" decoding="async" />`;
  },
};

marked.use({ renderer });

export function Markdown({
  content,
  className = "",
}: {
  content: string;
  className?: string;
}) {
  const html = marked.parse(content, { async: false }) as string;
  return (
    <div
      className={`prose-editorial ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
