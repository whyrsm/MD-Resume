import { Marked } from "marked";
import DOMPurify from "dompurify";

const marked = new Marked();

let isFirstHeading = true;
let isContactLine = true;

marked.use({
  renderer: {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      if (depth === 1) {
        isFirstHeading = true;
        isContactLine = true;
        return `<h1 class="cv-name">${text}</h1>\n`;
      }
      if (depth === 2) {
        isFirstHeading = false;
        isContactLine = false;
        return `<h2 class="cv-section">${text}</h2>\n`;
      }
      return `<h${depth}>${text}</h${depth}>\n`;
    },
    paragraph({ tokens }) {
      const text = this.parser.parseInline(tokens);
      if (isFirstHeading) {
        return `<p class="cv-contact">${text}</p>\n`;
      }
      return `<p>${text}</p>\n`;
    },
  },
});

export function parseMarkdown(source: string): string {
  isFirstHeading = true;
  isContactLine = true;
  const html = marked.parse(source) as string;
  return DOMPurify.sanitize(html);
}
