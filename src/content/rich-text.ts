import type { PortableTextBlock } from "next-sanity";

/**
 * Builds CMS rich text from short strings, for the seed content only.
 * "## " starts a heading, "- " a list item, and **two stars** make bold.
 */
export function rich(...lines: string[]): PortableTextBlock[] {
  return lines.map((line, i) => {
    const [style, listItem, text] = line.startsWith("## ")
      ? ["h2", undefined, line.slice(3)]
      : line.startsWith("- ")
        ? ["normal", "bullet", line.slice(2)]
        : ["normal", undefined, line];
    const key = `b${i}`;
    return {
      _type: "block" as const,
      _key: key,
      style,
      ...(listItem && { listItem, level: 1 }),
      markDefs: [],
      children: text
        .split(/\*\*(.+?)\*\*/)
        .map((part, j) => ({
          _type: "span" as const,
          _key: `${key}s${j}`,
          text: part,
          marks: j % 2 ? ["strong"] : [],
        }))
        .filter((span) => span.text),
    };
  });
}
