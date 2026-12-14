// ../../packages/coworker-ui/src/markdownMessage.test.tsx
import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

// ../../packages/coworker-ui/src/MarkdownMessage.tsx
import React from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var codeMarker = String.fromCharCode(96);
var fenceMarker = codeMarker.repeat(3);
var inlinePattern = new RegExp(
  "(" + codeMarker + "[^" + codeMarker + "\\n]+" + codeMarker + `|\\*\\*[^*\\n]+\\*\\*|__[^_\\n]+__|~~[^~\\n]+~~|\\*[^*\\n]+\\*|_[^_\\n]+_|\\[([^\\]\\n]+)\\]\\(([^)\\s]+)(?:\\s+["']([^"']*)["'])?\\))`,
  "g"
);
var openingFencePattern = new RegExp(
  "^" + fenceMarker + "([A-Za-z0-9_+.-]{0,24})[^\\n]*$"
);
var closingFencePattern = new RegExp("^" + fenceMarker + "\\s*$");
function safeHref(value) {
  const candidate = value.trim();
  if (!candidate || candidate.length > 2048 || /[\s\\\u0000-\u001f\u007f]/.test(candidate))
    return null;
  try {
    const url = new URL(candidate);
    if (!["http:", "https:", "mailto:"].includes(url.protocol) || url.username || url.password)
      return null;
    return url.href;
  } catch {
    return null;
  }
}
function inlineNodes(value) {
  const nodes = [];
  let last = 0;
  let index = 0;
  for (const match of value.matchAll(inlinePattern)) {
    const token = match[0];
    const start = match.index ?? 0;
    if (start > last) nodes.push(value.slice(last, start));
    if (token.startsWith(codeMarker)) {
      nodes.push(/* @__PURE__ */ jsx("code", { children: token.slice(1, -1) }, "code-" + index++));
    } else if (token.startsWith("**") || token.startsWith("__")) {
      nodes.push(
        /* @__PURE__ */ jsx("strong", { children: inlineNodes(token.slice(2, -2)) }, "strong-" + index++)
      );
    } else if (token.startsWith("~~")) {
      nodes.push(
        /* @__PURE__ */ jsx("del", { children: inlineNodes(token.slice(2, -2)) }, "del-" + index++)
      );
    } else if (token.startsWith("*") || token.startsWith("_")) {
      nodes.push(
        /* @__PURE__ */ jsx("em", { children: inlineNodes(token.slice(1, -1)) }, "em-" + index++)
      );
    } else {
      const label = match[2] ?? token;
      const href = safeHref(match[3] ?? "");
      nodes.push(
        href ? /* @__PURE__ */ jsx(
          "a",
          {
            href,
            target: href.startsWith("mailto:") ? void 0 : "_blank",
            rel: "noopener noreferrer",
            children: label
          },
          "link-" + index++
        ) : label
      );
    }
    last = start + token.length;
  }
  if (last < value.length) nodes.push(value.slice(last));
  return nodes;
}
function tableCells(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}
function isTableSeparator(line) {
  const cells = tableCells(line);
  return cells.length >= 2 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}
function isTableAt(lines, index) {
  return index + 1 < lines.length && lines[index].includes("|") && isTableSeparator(lines[index + 1]);
}
function isHorizontalRule(line) {
  return /^(?:-{3,}|_{3,}|\*{3,})\s*$/.test(line.trim());
}
function isListLine(line) {
  return /^\s*(?:[-*+]\s+|\d+[.)]\s+)/.test(line);
}
function startsBlock(lines, index) {
  const line = lines[index] ?? "";
  return line.startsWith(fenceMarker) || /^#{1,6}\s+/.test(line) || /^>\s?/.test(line) || isHorizontalRule(line) || isListLine(line) || isTableAt(lines, index);
}
function renderBlocks(source, prefix = "block") {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  let index = 0;
  let blockIndex = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    const fence = line.match(openingFencePattern);
    if (fence) {
      const language = fence[1];
      const code = [];
      index += 1;
      while (index < lines.length && !closingFencePattern.test(lines[index])) {
        code.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      const className = language ? "language-" + language : void 0;
      blocks.push(
        /* @__PURE__ */ jsx("pre", { children: /* @__PURE__ */ jsx("code", { className, children: code.join("\n") }) }, prefix + "-code-" + blockIndex++)
      );
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (heading) {
      const tag = "h" + heading[1].length;
      blocks.push(
        React.createElement(
          tag,
          { key: prefix + "-heading-" + blockIndex++ },
          inlineNodes(heading[2])
        )
      );
      index += 1;
      continue;
    }
    if (isHorizontalRule(line)) {
      blocks.push(/* @__PURE__ */ jsx("hr", {}, prefix + "-hr-" + blockIndex++));
      index += 1;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quote.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }
      blocks.push(
        /* @__PURE__ */ jsx("blockquote", { children: renderBlocks(quote.join("\n"), prefix + "-quote") }, prefix + "-quote-" + blockIndex++)
      );
      continue;
    }
    if (isListLine(line)) {
      const ordered = /^\s*\d+[.)]\s+/.test(line);
      const items = [];
      let start = 1;
      while (index < lines.length && isListLine(lines[index]) && /^\s*\d+[.)]\s+/.test(lines[index]) === ordered) {
        const current = lines[index];
        if (items.length === 0 && ordered)
          start = Number(current.match(/^\s*(\d+)/)?.[1] ?? 1);
        items.push(current.replace(/^\s*(?:[-*+]\s+|\d+[.)]\s+)/, ""));
        index += 1;
      }
      const children = items.map((item, itemIndex) => /* @__PURE__ */ jsx("li", { children: inlineNodes(item) }, prefix + "-item-" + itemIndex));
      blocks.push(
        ordered ? /* @__PURE__ */ jsx("ol", { start, children }, prefix + "-list-" + blockIndex++) : /* @__PURE__ */ jsx("ul", { children }, prefix + "-list-" + blockIndex++)
      );
      continue;
    }
    if (isTableAt(lines, index)) {
      const headers = tableCells(lines[index]);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].trim() && lines[index].includes("|")) {
        rows.push(tableCells(lines[index]));
        index += 1;
      }
      blocks.push(
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "rukh-markdown-table-scroll",
            role: "region",
            "aria-label": "Scrollable table",
            tabIndex: 0,
            children: /* @__PURE__ */ jsxs("table", { children: [
              /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: headers.map((cell, cellIndex) => /* @__PURE__ */ jsx("th", { children: inlineNodes(cell) }, cellIndex)) }) }),
              /* @__PURE__ */ jsx("tbody", { children: rows.map((row, rowIndex) => /* @__PURE__ */ jsx("tr", { children: headers.map((_, cellIndex) => /* @__PURE__ */ jsx("td", { children: inlineNodes(row[cellIndex] ?? "") }, cellIndex)) }, rowIndex)) })
            ] })
          },
          prefix + "-table-" + blockIndex++
        )
      );
      continue;
    }
    const paragraph = [line.trim()];
    index += 1;
    while (index < lines.length && lines[index].trim() && !startsBlock(lines, index)) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push(
      /* @__PURE__ */ jsx("p", { children: inlineNodes(paragraph.join(" ")) }, prefix + "-paragraph-" + blockIndex++)
    );
  }
  return blocks;
}
function MarkdownMessage({ content }) {
  return /* @__PURE__ */ jsx("div", { className: "rukh-markdown", dir: "auto", children: renderBlocks(content || "") });
}

// ../../packages/coworker-ui/src/markdownMessage.test.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
test("renders common Markdown blocks, inline formatting, code and tables", () => {
  const tick = String.fromCharCode(96);
  const markdownText = [
    "# Heading",
    "",
    "**Bold** and *italic* with " + tick + "inline code" + tick + ".",
    "",
    "- First",
    "- Second",
    "",
    tick.repeat(3) + "ts",
    "const answer = 42;",
    tick.repeat(3),
    "",
    "| Name | Value |",
    "| --- | --- |",
    "| Rukh | AI |"
  ].join("\n");
  const html = renderToStaticMarkup(/* @__PURE__ */ jsx2(MarkdownMessage, { content: markdownText }));
  assert.match(html, /<h1>Heading<\/h1>/);
  assert.match(html, /<strong>Bold<\/strong>/);
  assert.match(html, /<em>italic<\/em>/);
  assert.match(html, /<code>inline code<\/code>/);
  assert.match(html, /<pre><code/);
  assert.match(html, /<table>/);
  assert.match(html, /<th>Name<\/th>/);
});
test("raw HTML is escaped and never becomes executable markup", () => {
  const html = renderToStaticMarkup(
    /* @__PURE__ */ jsx2(
      MarkdownMessage,
      {
        content: '<img src=x onerror="alert(1)">\n<script>alert(1)</script>'
      }
    )
  );
  assert.doesNotMatch(html, /<img/);
  assert.doesNotMatch(html, /<script/);
  assert.match(html, /&lt;img/);
  assert.match(html, /&lt;script/);
});
test("an unfinished Markdown fence preserves escaped code text and Unicode", () => {
  const content = String.fromCharCode(96).repeat(3) + "html\n<demo-element>\u09AC\u09BE\u0982\u09B2\u09BE & text";
  const html = renderToStaticMarkup(/* @__PURE__ */ jsx2(MarkdownMessage, { content }));
  assert.match(
    html,
    /<pre><code[^>]*>&lt;demo-element&gt;বাংলা &amp; text<\/code><\/pre>/
  );
  assert.doesNotMatch(html, /<demo-element>/);
});
test("data, file and credential-bearing links are rejected while mail links remain safe", () => {
  const html = renderToStaticMarkup(
    /* @__PURE__ */ jsx2(
      MarkdownMessage,
      {
        content: "[data](data:text/html,hello) [file](file:///etc/passwd) [credentials](https://user:pass@example.com) [mail](mailto:help@example.com)"
      }
    )
  );
  assert.doesNotMatch(html, /href="data:/);
  assert.doesNotMatch(html, /href="file:/);
  assert.doesNotMatch(html, /user:pass@example\.com/);
  assert.match(html, /href="mailto:help@example\.com"/);
});
test("unsafe link schemes are rendered as plain text instead of anchors", () => {
  const html = renderToStaticMarkup(
    /* @__PURE__ */ jsx2(
      MarkdownMessage,
      {
        content: "[unsafe](javascript:alert(1)) and [safe](https://example.com/path)"
      }
    )
  );
  assert.doesNotMatch(html, /href="javascript:/i);
  assert.match(html, /href="https:\/\/example\.com\/path"/);
});
test("preserves Bangla text and long unbroken Unicode replies without truncation", () => {
  const bangla = "\u09AC\u09BE\u0982\u09B2\u09BE \u09AD\u09BE\u09B7\u09BE\u09AF\u09BC \u0989\u09A4\u09CD\u09A4\u09B0: \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u09AC\u09C1\u09A6\u09CD\u09A7\u09BF\u09AE\u09A4\u09CD\u09A4\u09BE \u09AE\u09BE\u09A8\u09C1\u09B7\u09C7\u09B0 \u09B8\u09B9\u09BE\u09AF\u09BC\u0995\u0964";
  const longUnicode = "\u0995".repeat(2048) + "\u{1F642}".repeat(64);
  const html = renderToStaticMarkup(
    /* @__PURE__ */ jsx2(MarkdownMessage, { content: bangla + "\n\n" + longUnicode })
  );
  assert.ok(html.includes(bangla));
  assert.ok(html.includes(longUnicode));
  assert.match(html, /dir="auto"/);
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL21hcmtkb3duTWVzc2FnZS50ZXN0LnRzeCIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci11aS9zcmMvTWFya2Rvd25NZXNzYWdlLnRzeCJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IGFzc2VydCBmcm9tIFwibm9kZTphc3NlcnQvc3RyaWN0XCI7XG5pbXBvcnQgdGVzdCBmcm9tIFwibm9kZTp0ZXN0XCI7XG5pbXBvcnQgUmVhY3QgZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgeyByZW5kZXJUb1N0YXRpY01hcmt1cCB9IGZyb20gXCJyZWFjdC1kb20vc2VydmVyXCI7XG5pbXBvcnQgTWFya2Rvd25NZXNzYWdlIGZyb20gXCIuL01hcmtkb3duTWVzc2FnZVwiO1xuXG50ZXN0KFwicmVuZGVycyBjb21tb24gTWFya2Rvd24gYmxvY2tzLCBpbmxpbmUgZm9ybWF0dGluZywgY29kZSBhbmQgdGFibGVzXCIsICgpID0+IHtcbiAgY29uc3QgdGljayA9IFN0cmluZy5mcm9tQ2hhckNvZGUoOTYpO1xuICBjb25zdCBtYXJrZG93blRleHQgPSBbXG4gICAgXCIjIEhlYWRpbmdcIixcbiAgICBcIlwiLFxuICAgIFwiKipCb2xkKiogYW5kICppdGFsaWMqIHdpdGggXCIgKyB0aWNrICsgXCJpbmxpbmUgY29kZVwiICsgdGljayArIFwiLlwiLFxuICAgIFwiXCIsXG4gICAgXCItIEZpcnN0XCIsXG4gICAgXCItIFNlY29uZFwiLFxuICAgIFwiXCIsXG4gICAgdGljay5yZXBlYXQoMykgKyBcInRzXCIsXG4gICAgXCJjb25zdCBhbnN3ZXIgPSA0MjtcIixcbiAgICB0aWNrLnJlcGVhdCgzKSxcbiAgICBcIlwiLFxuICAgIFwifCBOYW1lIHwgVmFsdWUgfFwiLFxuICAgIFwifCAtLS0gfCAtLS0gfFwiLFxuICAgIFwifCBSdWtoIHwgQUkgfFwiLFxuICBdLmpvaW4oXCJcXG5cIik7XG4gIGNvbnN0IGh0bWwgPSByZW5kZXJUb1N0YXRpY01hcmt1cCg8TWFya2Rvd25NZXNzYWdlIGNvbnRlbnQ9e21hcmtkb3duVGV4dH0gLz4pO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgLzxoMT5IZWFkaW5nPFxcL2gxPi8pO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgLzxzdHJvbmc+Qm9sZDxcXC9zdHJvbmc+Lyk7XG4gIGFzc2VydC5tYXRjaChodG1sLCAvPGVtPml0YWxpYzxcXC9lbT4vKTtcbiAgYXNzZXJ0Lm1hdGNoKGh0bWwsIC88Y29kZT5pbmxpbmUgY29kZTxcXC9jb2RlPi8pO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgLzxwcmU+PGNvZGUvKTtcbiAgYXNzZXJ0Lm1hdGNoKGh0bWwsIC88dGFibGU+Lyk7XG4gIGFzc2VydC5tYXRjaChodG1sLCAvPHRoPk5hbWU8XFwvdGg+Lyk7XG59KTtcblxudGVzdChcInJhdyBIVE1MIGlzIGVzY2FwZWQgYW5kIG5ldmVyIGJlY29tZXMgZXhlY3V0YWJsZSBtYXJrdXBcIiwgKCkgPT4ge1xuICBjb25zdCBodG1sID0gcmVuZGVyVG9TdGF0aWNNYXJrdXAoXG4gICAgPE1hcmtkb3duTWVzc2FnZVxuICAgICAgY29udGVudD17JzxpbWcgc3JjPXggb25lcnJvcj1cImFsZXJ0KDEpXCI+XFxuPHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pid9XG4gICAgLz4sXG4gICk7XG4gIGFzc2VydC5kb2VzTm90TWF0Y2goaHRtbCwgLzxpbWcvKTtcbiAgYXNzZXJ0LmRvZXNOb3RNYXRjaChodG1sLCAvPHNjcmlwdC8pO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgLyZsdDtpbWcvKTtcbiAgYXNzZXJ0Lm1hdGNoKGh0bWwsIC8mbHQ7c2NyaXB0Lyk7XG59KTtcblxudGVzdChcImFuIHVuZmluaXNoZWQgTWFya2Rvd24gZmVuY2UgcHJlc2VydmVzIGVzY2FwZWQgY29kZSB0ZXh0IGFuZCBVbmljb2RlXCIsICgpID0+IHtcbiAgY29uc3QgY29udGVudCA9XG4gICAgU3RyaW5nLmZyb21DaGFyQ29kZSg5NikucmVwZWF0KDMpICsgXCJodG1sXFxuPGRlbW8tZWxlbWVudD5cdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkUgJiB0ZXh0XCI7XG4gIGNvbnN0IGh0bWwgPSByZW5kZXJUb1N0YXRpY01hcmt1cCg8TWFya2Rvd25NZXNzYWdlIGNvbnRlbnQ9e2NvbnRlbnR9IC8+KTtcbiAgYXNzZXJ0Lm1hdGNoKFxuICAgIGh0bWwsXG4gICAgLzxwcmU+PGNvZGVbXj5dKj4mbHQ7ZGVtby1lbGVtZW50Jmd0O1x1MDlBQ1x1MDlCRVx1MDk4Mlx1MDlCMlx1MDlCRSAmYW1wOyB0ZXh0PFxcL2NvZGU+PFxcL3ByZT4vLFxuICApO1xuICBhc3NlcnQuZG9lc05vdE1hdGNoKGh0bWwsIC88ZGVtby1lbGVtZW50Pi8pO1xufSk7XG5cbnRlc3QoXCJkYXRhLCBmaWxlIGFuZCBjcmVkZW50aWFsLWJlYXJpbmcgbGlua3MgYXJlIHJlamVjdGVkIHdoaWxlIG1haWwgbGlua3MgcmVtYWluIHNhZmVcIiwgKCkgPT4ge1xuICBjb25zdCBodG1sID0gcmVuZGVyVG9TdGF0aWNNYXJrdXAoXG4gICAgPE1hcmtkb3duTWVzc2FnZVxuICAgICAgY29udGVudD17XG4gICAgICAgIFwiW2RhdGFdKGRhdGE6dGV4dC9odG1sLGhlbGxvKSBbZmlsZV0oZmlsZTovLy9ldGMvcGFzc3dkKSBbY3JlZGVudGlhbHNdKGh0dHBzOi8vdXNlcjpwYXNzQGV4YW1wbGUuY29tKSBbbWFpbF0obWFpbHRvOmhlbHBAZXhhbXBsZS5jb20pXCJcbiAgICAgIH1cbiAgICAvPixcbiAgKTtcbiAgYXNzZXJ0LmRvZXNOb3RNYXRjaChodG1sLCAvaHJlZj1cImRhdGE6Lyk7XG4gIGFzc2VydC5kb2VzTm90TWF0Y2goaHRtbCwgL2hyZWY9XCJmaWxlOi8pO1xuICBhc3NlcnQuZG9lc05vdE1hdGNoKGh0bWwsIC91c2VyOnBhc3NAZXhhbXBsZVxcLmNvbS8pO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgL2hyZWY9XCJtYWlsdG86aGVscEBleGFtcGxlXFwuY29tXCIvKTtcbn0pO1xuXG50ZXN0KFwidW5zYWZlIGxpbmsgc2NoZW1lcyBhcmUgcmVuZGVyZWQgYXMgcGxhaW4gdGV4dCBpbnN0ZWFkIG9mIGFuY2hvcnNcIiwgKCkgPT4ge1xuICBjb25zdCBodG1sID0gcmVuZGVyVG9TdGF0aWNNYXJrdXAoXG4gICAgPE1hcmtkb3duTWVzc2FnZVxuICAgICAgY29udGVudD17XG4gICAgICAgIFwiW3Vuc2FmZV0oamF2YXNjcmlwdDphbGVydCgxKSkgYW5kIFtzYWZlXShodHRwczovL2V4YW1wbGUuY29tL3BhdGgpXCJcbiAgICAgIH1cbiAgICAvPixcbiAgKTtcbiAgYXNzZXJ0LmRvZXNOb3RNYXRjaChodG1sLCAvaHJlZj1cImphdmFzY3JpcHQ6L2kpO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgL2hyZWY9XCJodHRwczpcXC9cXC9leGFtcGxlXFwuY29tXFwvcGF0aFwiLyk7XG59KTtcblxudGVzdChcInByZXNlcnZlcyBCYW5nbGEgdGV4dCBhbmQgbG9uZyB1bmJyb2tlbiBVbmljb2RlIHJlcGxpZXMgd2l0aG91dCB0cnVuY2F0aW9uXCIsICgpID0+IHtcbiAgY29uc3QgYmFuZ2xhID0gXCJcdTA5QUNcdTA5QkVcdTA5ODJcdTA5QjJcdTA5QkUgXHUwOUFEXHUwOUJFXHUwOUI3XHUwOUJFXHUwOUFGXHUwOUJDIFx1MDk4OVx1MDlBNFx1MDlDRFx1MDlBNFx1MDlCMDogXHUwOTk1XHUwOUMzXHUwOUE0XHUwOUNEXHUwOUIwXHUwOUJGXHUwOUFFIFx1MDlBQ1x1MDlDMVx1MDlBNlx1MDlDRFx1MDlBN1x1MDlCRlx1MDlBRVx1MDlBNFx1MDlDRFx1MDlBNFx1MDlCRSBcdTA5QUVcdTA5QkVcdTA5QThcdTA5QzFcdTA5QjdcdTA5QzdcdTA5QjAgXHUwOUI4XHUwOUI5XHUwOUJFXHUwOUFGXHUwOUJDXHUwOTk1XHUwOTY0XCI7XG4gIGNvbnN0IGxvbmdVbmljb2RlID0gXCJcdTA5OTVcIi5yZXBlYXQoMjA0OCkgKyBcIlx1RDgzRFx1REU0MlwiLnJlcGVhdCg2NCk7XG4gIGNvbnN0IGh0bWwgPSByZW5kZXJUb1N0YXRpY01hcmt1cChcbiAgICA8TWFya2Rvd25NZXNzYWdlIGNvbnRlbnQ9e2JhbmdsYSArIFwiXFxuXFxuXCIgKyBsb25nVW5pY29kZX0gLz4sXG4gICk7XG4gIGFzc2VydC5vayhodG1sLmluY2x1ZGVzKGJhbmdsYSkpO1xuICBhc3NlcnQub2soaHRtbC5pbmNsdWRlcyhsb25nVW5pY29kZSkpO1xuICBhc3NlcnQubWF0Y2goaHRtbCwgL2Rpcj1cImF1dG9cIi8pO1xufSk7XG4iLCAiaW1wb3J0IFJlYWN0LCB7IHR5cGUgUmVhY3ROb2RlIH0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgXCIuL21hcmtkb3duLW1lc3NhZ2UuY3NzXCI7XG5cbmNvbnN0IGNvZGVNYXJrZXIgPSBTdHJpbmcuZnJvbUNoYXJDb2RlKDk2KTtcbmNvbnN0IGZlbmNlTWFya2VyID0gY29kZU1hcmtlci5yZXBlYXQoMyk7XG5jb25zdCBpbmxpbmVQYXR0ZXJuID0gbmV3IFJlZ0V4cChcbiAgXCIoXCIgK1xuICAgIGNvZGVNYXJrZXIgK1xuICAgIFwiW15cIiArXG4gICAgY29kZU1hcmtlciArXG4gICAgXCJcXFxcbl0rXCIgK1xuICAgIGNvZGVNYXJrZXIgK1xuICAgIFwifFxcXFwqXFxcXCpbXipcXFxcbl0rXFxcXCpcXFxcKnxfX1teX1xcXFxuXStfX3x+flteflxcXFxuXSt+fnxcXFxcKlteKlxcXFxuXStcXFxcKnxfW15fXFxcXG5dK19cIiArXG4gICAgXCJ8XFxcXFsoW15cXFxcXVxcXFxuXSspXFxcXF1cXFxcKChbXilcXFxcc10rKSg/OlxcXFxzK1tcXFwiJ10oW15cXFwiJ10qKVtcXFwiJ10pP1xcXFwpKVwiLFxuICBcImdcIixcbik7XG5jb25zdCBvcGVuaW5nRmVuY2VQYXR0ZXJuID0gbmV3IFJlZ0V4cChcbiAgXCJeXCIgKyBmZW5jZU1hcmtlciArIFwiKFtBLVphLXowLTlfKy4tXXswLDI0fSlbXlxcXFxuXSokXCIsXG4pO1xuY29uc3QgY2xvc2luZ0ZlbmNlUGF0dGVybiA9IG5ldyBSZWdFeHAoXCJeXCIgKyBmZW5jZU1hcmtlciArIFwiXFxcXHMqJFwiKTtcblxuZnVuY3Rpb24gc2FmZUhyZWYodmFsdWU6IHN0cmluZyk6IHN0cmluZyB8IG51bGwge1xuICBjb25zdCBjYW5kaWRhdGUgPSB2YWx1ZS50cmltKCk7XG4gIGlmIChcbiAgICAhY2FuZGlkYXRlIHx8XG4gICAgY2FuZGlkYXRlLmxlbmd0aCA+IDIwNDggfHxcbiAgICAvW1xcc1xcXFxcXHUwMDAwLVxcdTAwMWZcXHUwMDdmXS8udGVzdChjYW5kaWRhdGUpXG4gIClcbiAgICByZXR1cm4gbnVsbDtcbiAgdHJ5IHtcbiAgICBjb25zdCB1cmwgPSBuZXcgVVJMKGNhbmRpZGF0ZSk7XG4gICAgaWYgKFxuICAgICAgIVtcImh0dHA6XCIsIFwiaHR0cHM6XCIsIFwibWFpbHRvOlwiXS5pbmNsdWRlcyh1cmwucHJvdG9jb2wpIHx8XG4gICAgICB1cmwudXNlcm5hbWUgfHxcbiAgICAgIHVybC5wYXNzd29yZFxuICAgIClcbiAgICAgIHJldHVybiBudWxsO1xuICAgIHJldHVybiB1cmwuaHJlZjtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cblxuZnVuY3Rpb24gaW5saW5lTm9kZXModmFsdWU6IHN0cmluZyk6IFJlYWN0Tm9kZVtdIHtcbiAgY29uc3Qgbm9kZXM6IFJlYWN0Tm9kZVtdID0gW107XG4gIGxldCBsYXN0ID0gMDtcbiAgbGV0IGluZGV4ID0gMDtcblxuICBmb3IgKGNvbnN0IG1hdGNoIG9mIHZhbHVlLm1hdGNoQWxsKGlubGluZVBhdHRlcm4pKSB7XG4gICAgY29uc3QgdG9rZW4gPSBtYXRjaFswXTtcbiAgICBjb25zdCBzdGFydCA9IG1hdGNoLmluZGV4ID8/IDA7XG4gICAgaWYgKHN0YXJ0ID4gbGFzdCkgbm9kZXMucHVzaCh2YWx1ZS5zbGljZShsYXN0LCBzdGFydCkpO1xuXG4gICAgaWYgKHRva2VuLnN0YXJ0c1dpdGgoY29kZU1hcmtlcikpIHtcbiAgICAgIG5vZGVzLnB1c2goPGNvZGUga2V5PXtcImNvZGUtXCIgKyBpbmRleCsrfT57dG9rZW4uc2xpY2UoMSwgLTEpfTwvY29kZT4pO1xuICAgIH0gZWxzZSBpZiAodG9rZW4uc3RhcnRzV2l0aChcIioqXCIpIHx8IHRva2VuLnN0YXJ0c1dpdGgoXCJfX1wiKSkge1xuICAgICAgbm9kZXMucHVzaChcbiAgICAgICAgPHN0cm9uZyBrZXk9e1wic3Ryb25nLVwiICsgaW5kZXgrK30+XG4gICAgICAgICAge2lubGluZU5vZGVzKHRva2VuLnNsaWNlKDIsIC0yKSl9XG4gICAgICAgIDwvc3Ryb25nPixcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmICh0b2tlbi5zdGFydHNXaXRoKFwifn5cIikpIHtcbiAgICAgIG5vZGVzLnB1c2goXG4gICAgICAgIDxkZWwga2V5PXtcImRlbC1cIiArIGluZGV4Kyt9PntpbmxpbmVOb2Rlcyh0b2tlbi5zbGljZSgyLCAtMikpfTwvZGVsPixcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmICh0b2tlbi5zdGFydHNXaXRoKFwiKlwiKSB8fCB0b2tlbi5zdGFydHNXaXRoKFwiX1wiKSkge1xuICAgICAgbm9kZXMucHVzaChcbiAgICAgICAgPGVtIGtleT17XCJlbS1cIiArIGluZGV4Kyt9PntpbmxpbmVOb2Rlcyh0b2tlbi5zbGljZSgxLCAtMSkpfTwvZW0+LFxuICAgICAgKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgbGFiZWwgPSBtYXRjaFsyXSA/PyB0b2tlbjtcbiAgICAgIGNvbnN0IGhyZWYgPSBzYWZlSHJlZihtYXRjaFszXSA/PyBcIlwiKTtcbiAgICAgIG5vZGVzLnB1c2goXG4gICAgICAgIGhyZWYgPyAoXG4gICAgICAgICAgPGFcbiAgICAgICAgICAgIGtleT17XCJsaW5rLVwiICsgaW5kZXgrK31cbiAgICAgICAgICAgIGhyZWY9e2hyZWZ9XG4gICAgICAgICAgICB0YXJnZXQ9e2hyZWYuc3RhcnRzV2l0aChcIm1haWx0bzpcIikgPyB1bmRlZmluZWQgOiBcIl9ibGFua1wifVxuICAgICAgICAgICAgcmVsPVwibm9vcGVuZXIgbm9yZWZlcnJlclwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAge2xhYmVsfVxuICAgICAgICAgIDwvYT5cbiAgICAgICAgKSA6IChcbiAgICAgICAgICBsYWJlbFxuICAgICAgICApLFxuICAgICAgKTtcbiAgICB9XG4gICAgbGFzdCA9IHN0YXJ0ICsgdG9rZW4ubGVuZ3RoO1xuICB9XG5cbiAgaWYgKGxhc3QgPCB2YWx1ZS5sZW5ndGgpIG5vZGVzLnB1c2godmFsdWUuc2xpY2UobGFzdCkpO1xuICByZXR1cm4gbm9kZXM7XG59XG5cbmZ1bmN0aW9uIHRhYmxlQ2VsbHMobGluZTogc3RyaW5nKTogc3RyaW5nW10ge1xuICByZXR1cm4gbGluZVxuICAgIC50cmltKClcbiAgICAucmVwbGFjZSgvXlxcfC8sIFwiXCIpXG4gICAgLnJlcGxhY2UoL1xcfCQvLCBcIlwiKVxuICAgIC5zcGxpdChcInxcIilcbiAgICAubWFwKChjZWxsKSA9PiBjZWxsLnRyaW0oKSk7XG59XG5cbmZ1bmN0aW9uIGlzVGFibGVTZXBhcmF0b3IobGluZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGNvbnN0IGNlbGxzID0gdGFibGVDZWxscyhsaW5lKTtcbiAgcmV0dXJuIGNlbGxzLmxlbmd0aCA+PSAyICYmIGNlbGxzLmV2ZXJ5KChjZWxsKSA9PiAvXjo/LXszLH06PyQvLnRlc3QoY2VsbCkpO1xufVxuXG5mdW5jdGlvbiBpc1RhYmxlQXQobGluZXM6IHN0cmluZ1tdLCBpbmRleDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIHJldHVybiAoXG4gICAgaW5kZXggKyAxIDwgbGluZXMubGVuZ3RoICYmXG4gICAgbGluZXNbaW5kZXhdLmluY2x1ZGVzKFwifFwiKSAmJlxuICAgIGlzVGFibGVTZXBhcmF0b3IobGluZXNbaW5kZXggKyAxXSlcbiAgKTtcbn1cblxuZnVuY3Rpb24gaXNIb3Jpem9udGFsUnVsZShsaW5lOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgcmV0dXJuIC9eKD86LXszLH18X3szLH18XFwqezMsfSlcXHMqJC8udGVzdChsaW5lLnRyaW0oKSk7XG59XG5cbmZ1bmN0aW9uIGlzTGlzdExpbmUobGluZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHJldHVybiAvXlxccyooPzpbLSorXVxccyt8XFxkK1suKV1cXHMrKS8udGVzdChsaW5lKTtcbn1cblxuZnVuY3Rpb24gc3RhcnRzQmxvY2sobGluZXM6IHN0cmluZ1tdLCBpbmRleDogbnVtYmVyKTogYm9vbGVhbiB7XG4gIGNvbnN0IGxpbmUgPSBsaW5lc1tpbmRleF0gPz8gXCJcIjtcbiAgcmV0dXJuIChcbiAgICBsaW5lLnN0YXJ0c1dpdGgoZmVuY2VNYXJrZXIpIHx8XG4gICAgL14jezEsNn1cXHMrLy50ZXN0KGxpbmUpIHx8XG4gICAgL14+XFxzPy8udGVzdChsaW5lKSB8fFxuICAgIGlzSG9yaXpvbnRhbFJ1bGUobGluZSkgfHxcbiAgICBpc0xpc3RMaW5lKGxpbmUpIHx8XG4gICAgaXNUYWJsZUF0KGxpbmVzLCBpbmRleClcbiAgKTtcbn1cblxuZnVuY3Rpb24gcmVuZGVyQmxvY2tzKHNvdXJjZTogc3RyaW5nLCBwcmVmaXggPSBcImJsb2NrXCIpOiBSZWFjdE5vZGVbXSB7XG4gIGNvbnN0IGxpbmVzID0gc291cmNlLnJlcGxhY2UoL1xcclxcbj8vZywgXCJcXG5cIikuc3BsaXQoXCJcXG5cIik7XG4gIGNvbnN0IGJsb2NrczogUmVhY3ROb2RlW10gPSBbXTtcbiAgbGV0IGluZGV4ID0gMDtcbiAgbGV0IGJsb2NrSW5kZXggPSAwO1xuXG4gIHdoaWxlIChpbmRleCA8IGxpbmVzLmxlbmd0aCkge1xuICAgIGNvbnN0IGxpbmUgPSBsaW5lc1tpbmRleF07XG4gICAgaWYgKCFsaW5lLnRyaW0oKSkge1xuICAgICAgaW5kZXggKz0gMTtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cblxuICAgIGNvbnN0IGZlbmNlID0gbGluZS5tYXRjaChvcGVuaW5nRmVuY2VQYXR0ZXJuKTtcbiAgICBpZiAoZmVuY2UpIHtcbiAgICAgIGNvbnN0IGxhbmd1YWdlID0gZmVuY2VbMV07XG4gICAgICBjb25zdCBjb2RlOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgaW5kZXggKz0gMTtcbiAgICAgIHdoaWxlIChpbmRleCA8IGxpbmVzLmxlbmd0aCAmJiAhY2xvc2luZ0ZlbmNlUGF0dGVybi50ZXN0KGxpbmVzW2luZGV4XSkpIHtcbiAgICAgICAgY29kZS5wdXNoKGxpbmVzW2luZGV4XSk7XG4gICAgICAgIGluZGV4ICs9IDE7XG4gICAgICB9XG4gICAgICBpZiAoaW5kZXggPCBsaW5lcy5sZW5ndGgpIGluZGV4ICs9IDE7XG4gICAgICBjb25zdCBjbGFzc05hbWUgPSBsYW5ndWFnZSA/IFwibGFuZ3VhZ2UtXCIgKyBsYW5ndWFnZSA6IHVuZGVmaW5lZDtcbiAgICAgIGJsb2Nrcy5wdXNoKFxuICAgICAgICA8cHJlIGtleT17cHJlZml4ICsgXCItY29kZS1cIiArIGJsb2NrSW5kZXgrK30+XG4gICAgICAgICAgPGNvZGUgY2xhc3NOYW1lPXtjbGFzc05hbWV9Pntjb2RlLmpvaW4oXCJcXG5cIil9PC9jb2RlPlxuICAgICAgICA8L3ByZT4sXG4gICAgICApO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgY29uc3QgaGVhZGluZyA9IGxpbmUubWF0Y2goL14oI3sxLDZ9KVxccysoLis/KVxccyojKlxccyokLyk7XG4gICAgaWYgKGhlYWRpbmcpIHtcbiAgICAgIGNvbnN0IHRhZyA9IChcImhcIiArIGhlYWRpbmdbMV0ubGVuZ3RoKSBhc1xuICAgICAgICBcImgxXCIgfCBcImgyXCIgfCBcImgzXCIgfCBcImg0XCIgfCBcImg1XCIgfCBcImg2XCI7XG4gICAgICBibG9ja3MucHVzaChcbiAgICAgICAgUmVhY3QuY3JlYXRlRWxlbWVudChcbiAgICAgICAgICB0YWcsXG4gICAgICAgICAgeyBrZXk6IHByZWZpeCArIFwiLWhlYWRpbmctXCIgKyBibG9ja0luZGV4KysgfSxcbiAgICAgICAgICBpbmxpbmVOb2RlcyhoZWFkaW5nWzJdKSxcbiAgICAgICAgKSxcbiAgICAgICk7XG4gICAgICBpbmRleCArPSAxO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgaWYgKGlzSG9yaXpvbnRhbFJ1bGUobGluZSkpIHtcbiAgICAgIGJsb2Nrcy5wdXNoKDxociBrZXk9e3ByZWZpeCArIFwiLWhyLVwiICsgYmxvY2tJbmRleCsrfSAvPik7XG4gICAgICBpbmRleCArPSAxO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgaWYgKC9ePlxccz8vLnRlc3QobGluZSkpIHtcbiAgICAgIGNvbnN0IHF1b3RlOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgd2hpbGUgKGluZGV4IDwgbGluZXMubGVuZ3RoICYmIC9ePlxccz8vLnRlc3QobGluZXNbaW5kZXhdKSkge1xuICAgICAgICBxdW90ZS5wdXNoKGxpbmVzW2luZGV4XS5yZXBsYWNlKC9ePlxccz8vLCBcIlwiKSk7XG4gICAgICAgIGluZGV4ICs9IDE7XG4gICAgICB9XG4gICAgICBibG9ja3MucHVzaChcbiAgICAgICAgPGJsb2NrcXVvdGUga2V5PXtwcmVmaXggKyBcIi1xdW90ZS1cIiArIGJsb2NrSW5kZXgrK30+XG4gICAgICAgICAge3JlbmRlckJsb2NrcyhxdW90ZS5qb2luKFwiXFxuXCIpLCBwcmVmaXggKyBcIi1xdW90ZVwiKX1cbiAgICAgICAgPC9ibG9ja3F1b3RlPixcbiAgICAgICk7XG4gICAgICBjb250aW51ZTtcbiAgICB9XG5cbiAgICBpZiAoaXNMaXN0TGluZShsaW5lKSkge1xuICAgICAgY29uc3Qgb3JkZXJlZCA9IC9eXFxzKlxcZCtbLildXFxzKy8udGVzdChsaW5lKTtcbiAgICAgIGNvbnN0IGl0ZW1zOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgbGV0IHN0YXJ0ID0gMTtcbiAgICAgIHdoaWxlIChcbiAgICAgICAgaW5kZXggPCBsaW5lcy5sZW5ndGggJiZcbiAgICAgICAgaXNMaXN0TGluZShsaW5lc1tpbmRleF0pICYmXG4gICAgICAgIC9eXFxzKlxcZCtbLildXFxzKy8udGVzdChsaW5lc1tpbmRleF0pID09PSBvcmRlcmVkXG4gICAgICApIHtcbiAgICAgICAgY29uc3QgY3VycmVudCA9IGxpbmVzW2luZGV4XTtcbiAgICAgICAgaWYgKGl0ZW1zLmxlbmd0aCA9PT0gMCAmJiBvcmRlcmVkKVxuICAgICAgICAgIHN0YXJ0ID0gTnVtYmVyKGN1cnJlbnQubWF0Y2goL15cXHMqKFxcZCspLyk/LlsxXSA/PyAxKTtcbiAgICAgICAgaXRlbXMucHVzaChjdXJyZW50LnJlcGxhY2UoL15cXHMqKD86Wy0qK11cXHMrfFxcZCtbLildXFxzKykvLCBcIlwiKSk7XG4gICAgICAgIGluZGV4ICs9IDE7XG4gICAgICB9XG4gICAgICBjb25zdCBjaGlsZHJlbiA9IGl0ZW1zLm1hcCgoaXRlbSwgaXRlbUluZGV4KSA9PiAoXG4gICAgICAgIDxsaSBrZXk9e3ByZWZpeCArIFwiLWl0ZW0tXCIgKyBpdGVtSW5kZXh9PntpbmxpbmVOb2RlcyhpdGVtKX08L2xpPlxuICAgICAgKSk7XG4gICAgICBibG9ja3MucHVzaChcbiAgICAgICAgb3JkZXJlZCA/IChcbiAgICAgICAgICA8b2wga2V5PXtwcmVmaXggKyBcIi1saXN0LVwiICsgYmxvY2tJbmRleCsrfSBzdGFydD17c3RhcnR9PlxuICAgICAgICAgICAge2NoaWxkcmVufVxuICAgICAgICAgIDwvb2w+XG4gICAgICAgICkgOiAoXG4gICAgICAgICAgPHVsIGtleT17cHJlZml4ICsgXCItbGlzdC1cIiArIGJsb2NrSW5kZXgrK30+e2NoaWxkcmVufTwvdWw+XG4gICAgICAgICksXG4gICAgICApO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgaWYgKGlzVGFibGVBdChsaW5lcywgaW5kZXgpKSB7XG4gICAgICBjb25zdCBoZWFkZXJzID0gdGFibGVDZWxscyhsaW5lc1tpbmRleF0pO1xuICAgICAgaW5kZXggKz0gMjtcbiAgICAgIGNvbnN0IHJvd3M6IHN0cmluZ1tdW10gPSBbXTtcbiAgICAgIHdoaWxlIChcbiAgICAgICAgaW5kZXggPCBsaW5lcy5sZW5ndGggJiZcbiAgICAgICAgbGluZXNbaW5kZXhdLnRyaW0oKSAmJlxuICAgICAgICBsaW5lc1tpbmRleF0uaW5jbHVkZXMoXCJ8XCIpXG4gICAgICApIHtcbiAgICAgICAgcm93cy5wdXNoKHRhYmxlQ2VsbHMobGluZXNbaW5kZXhdKSk7XG4gICAgICAgIGluZGV4ICs9IDE7XG4gICAgICB9XG4gICAgICBibG9ja3MucHVzaChcbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzTmFtZT1cInJ1a2gtbWFya2Rvd24tdGFibGUtc2Nyb2xsXCJcbiAgICAgICAgICByb2xlPVwicmVnaW9uXCJcbiAgICAgICAgICBhcmlhLWxhYmVsPVwiU2Nyb2xsYWJsZSB0YWJsZVwiXG4gICAgICAgICAgdGFiSW5kZXg9ezB9XG4gICAgICAgICAga2V5PXtwcmVmaXggKyBcIi10YWJsZS1cIiArIGJsb2NrSW5kZXgrK31cbiAgICAgICAgPlxuICAgICAgICAgIDx0YWJsZT5cbiAgICAgICAgICAgIDx0aGVhZD5cbiAgICAgICAgICAgICAgPHRyPlxuICAgICAgICAgICAgICAgIHtoZWFkZXJzLm1hcCgoY2VsbCwgY2VsbEluZGV4KSA9PiAoXG4gICAgICAgICAgICAgICAgICA8dGgga2V5PXtjZWxsSW5kZXh9PntpbmxpbmVOb2RlcyhjZWxsKX08L3RoPlxuICAgICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgICA8L3RyPlxuICAgICAgICAgICAgPC90aGVhZD5cbiAgICAgICAgICAgIDx0Ym9keT5cbiAgICAgICAgICAgICAge3Jvd3MubWFwKChyb3csIHJvd0luZGV4KSA9PiAoXG4gICAgICAgICAgICAgICAgPHRyIGtleT17cm93SW5kZXh9PlxuICAgICAgICAgICAgICAgICAge2hlYWRlcnMubWFwKChfLCBjZWxsSW5kZXgpID0+IChcbiAgICAgICAgICAgICAgICAgICAgPHRkIGtleT17Y2VsbEluZGV4fT57aW5saW5lTm9kZXMocm93W2NlbGxJbmRleF0gPz8gXCJcIil9PC90ZD5cbiAgICAgICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgICAgIDwvdHI+XG4gICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgPC90Ym9keT5cbiAgICAgICAgICA8L3RhYmxlPlxuICAgICAgICA8L2Rpdj4sXG4gICAgICApO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgY29uc3QgcGFyYWdyYXBoID0gW2xpbmUudHJpbSgpXTtcbiAgICBpbmRleCArPSAxO1xuICAgIHdoaWxlIChcbiAgICAgIGluZGV4IDwgbGluZXMubGVuZ3RoICYmXG4gICAgICBsaW5lc1tpbmRleF0udHJpbSgpICYmXG4gICAgICAhc3RhcnRzQmxvY2sobGluZXMsIGluZGV4KVxuICAgICkge1xuICAgICAgcGFyYWdyYXBoLnB1c2gobGluZXNbaW5kZXhdLnRyaW0oKSk7XG4gICAgICBpbmRleCArPSAxO1xuICAgIH1cbiAgICBibG9ja3MucHVzaChcbiAgICAgIDxwIGtleT17cHJlZml4ICsgXCItcGFyYWdyYXBoLVwiICsgYmxvY2tJbmRleCsrfT5cbiAgICAgICAge2lubGluZU5vZGVzKHBhcmFncmFwaC5qb2luKFwiIFwiKSl9XG4gICAgICA8L3A+LFxuICAgICk7XG4gIH1cblxuICByZXR1cm4gYmxvY2tzO1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBNYXJrZG93bk1lc3NhZ2UoeyBjb250ZW50IH06IHsgY29udGVudDogc3RyaW5nIH0pIHtcbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNsYXNzTmFtZT1cInJ1a2gtbWFya2Rvd25cIiBkaXI9XCJhdXRvXCI+XG4gICAgICB7cmVuZGVyQmxvY2tzKGNvbnRlbnQgfHwgXCJcIil9XG4gICAgPC9kaXY+XG4gICk7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsT0FBTyxZQUFZO0FBQ25CLE9BQU8sVUFBVTtBQUVqQixTQUFTLDRCQUE0Qjs7O0FDSHJDLE9BQU8sV0FBK0I7QUFzRHJCLGNBdU1QLFlBdk1PO0FBbkRqQixJQUFNLGFBQWEsT0FBTyxhQUFhLEVBQUU7QUFDekMsSUFBTSxjQUFjLFdBQVcsT0FBTyxDQUFDO0FBQ3ZDLElBQU0sZ0JBQWdCLElBQUk7QUFBQSxFQUN4QixNQUNFLGFBQ0EsT0FDQSxhQUNBLFVBQ0EsYUFDQTtBQUFBLEVBRUY7QUFDRjtBQUNBLElBQU0sc0JBQXNCLElBQUk7QUFBQSxFQUM5QixNQUFNLGNBQWM7QUFDdEI7QUFDQSxJQUFNLHNCQUFzQixJQUFJLE9BQU8sTUFBTSxjQUFjLE9BQU87QUFFbEUsU0FBUyxTQUFTLE9BQThCO0FBQzlDLFFBQU0sWUFBWSxNQUFNLEtBQUs7QUFDN0IsTUFDRSxDQUFDLGFBQ0QsVUFBVSxTQUFTLFFBQ25CLDRCQUE0QixLQUFLLFNBQVM7QUFFMUMsV0FBTztBQUNULE1BQUk7QUFDRixVQUFNLE1BQU0sSUFBSSxJQUFJLFNBQVM7QUFDN0IsUUFDRSxDQUFDLENBQUMsU0FBUyxVQUFVLFNBQVMsRUFBRSxTQUFTLElBQUksUUFBUSxLQUNyRCxJQUFJLFlBQ0osSUFBSTtBQUVKLGFBQU87QUFDVCxXQUFPLElBQUk7QUFBQSxFQUNiLFFBQVE7QUFDTixXQUFPO0FBQUEsRUFDVDtBQUNGO0FBRUEsU0FBUyxZQUFZLE9BQTRCO0FBQy9DLFFBQU0sUUFBcUIsQ0FBQztBQUM1QixNQUFJLE9BQU87QUFDWCxNQUFJLFFBQVE7QUFFWixhQUFXLFNBQVMsTUFBTSxTQUFTLGFBQWEsR0FBRztBQUNqRCxVQUFNLFFBQVEsTUFBTSxDQUFDO0FBQ3JCLFVBQU0sUUFBUSxNQUFNLFNBQVM7QUFDN0IsUUFBSSxRQUFRLEtBQU0sT0FBTSxLQUFLLE1BQU0sTUFBTSxNQUFNLEtBQUssQ0FBQztBQUVyRCxRQUFJLE1BQU0sV0FBVyxVQUFVLEdBQUc7QUFDaEMsWUFBTSxLQUFLLG9CQUFDLFVBQThCLGdCQUFNLE1BQU0sR0FBRyxFQUFFLEtBQXJDLFVBQVUsT0FBNkIsQ0FBTztBQUFBLElBQ3RFLFdBQVcsTUFBTSxXQUFXLElBQUksS0FBSyxNQUFNLFdBQVcsSUFBSSxHQUFHO0FBQzNELFlBQU07QUFBQSxRQUNKLG9CQUFDLFlBQ0Usc0JBQVksTUFBTSxNQUFNLEdBQUcsRUFBRSxDQUFDLEtBRHBCLFlBQVksT0FFekI7QUFBQSxNQUNGO0FBQUEsSUFDRixXQUFXLE1BQU0sV0FBVyxJQUFJLEdBQUc7QUFDakMsWUFBTTtBQUFBLFFBQ0osb0JBQUMsU0FBNEIsc0JBQVksTUFBTSxNQUFNLEdBQUcsRUFBRSxDQUFDLEtBQWpELFNBQVMsT0FBMEM7QUFBQSxNQUMvRDtBQUFBLElBQ0YsV0FBVyxNQUFNLFdBQVcsR0FBRyxLQUFLLE1BQU0sV0FBVyxHQUFHLEdBQUc7QUFDekQsWUFBTTtBQUFBLFFBQ0osb0JBQUMsUUFBMEIsc0JBQVksTUFBTSxNQUFNLEdBQUcsRUFBRSxDQUFDLEtBQWhELFFBQVEsT0FBMEM7QUFBQSxNQUM3RDtBQUFBLElBQ0YsT0FBTztBQUNMLFlBQU0sUUFBUSxNQUFNLENBQUMsS0FBSztBQUMxQixZQUFNLE9BQU8sU0FBUyxNQUFNLENBQUMsS0FBSyxFQUFFO0FBQ3BDLFlBQU07QUFBQSxRQUNKLE9BQ0U7QUFBQSxVQUFDO0FBQUE7QUFBQSxZQUVDO0FBQUEsWUFDQSxRQUFRLEtBQUssV0FBVyxTQUFTLElBQUksU0FBWTtBQUFBLFlBQ2pELEtBQUk7QUFBQSxZQUVIO0FBQUE7QUFBQSxVQUxJLFVBQVU7QUFBQSxRQU1qQixJQUVBO0FBQUEsTUFFSjtBQUFBLElBQ0Y7QUFDQSxXQUFPLFFBQVEsTUFBTTtBQUFBLEVBQ3ZCO0FBRUEsTUFBSSxPQUFPLE1BQU0sT0FBUSxPQUFNLEtBQUssTUFBTSxNQUFNLElBQUksQ0FBQztBQUNyRCxTQUFPO0FBQ1Q7QUFFQSxTQUFTLFdBQVcsTUFBd0I7QUFDMUMsU0FBTyxLQUNKLEtBQUssRUFDTCxRQUFRLE9BQU8sRUFBRSxFQUNqQixRQUFRLE9BQU8sRUFBRSxFQUNqQixNQUFNLEdBQUcsRUFDVCxJQUFJLENBQUMsU0FBUyxLQUFLLEtBQUssQ0FBQztBQUM5QjtBQUVBLFNBQVMsaUJBQWlCLE1BQXVCO0FBQy9DLFFBQU0sUUFBUSxXQUFXLElBQUk7QUFDN0IsU0FBTyxNQUFNLFVBQVUsS0FBSyxNQUFNLE1BQU0sQ0FBQyxTQUFTLGNBQWMsS0FBSyxJQUFJLENBQUM7QUFDNUU7QUFFQSxTQUFTLFVBQVUsT0FBaUIsT0FBd0I7QUFDMUQsU0FDRSxRQUFRLElBQUksTUFBTSxVQUNsQixNQUFNLEtBQUssRUFBRSxTQUFTLEdBQUcsS0FDekIsaUJBQWlCLE1BQU0sUUFBUSxDQUFDLENBQUM7QUFFckM7QUFFQSxTQUFTLGlCQUFpQixNQUF1QjtBQUMvQyxTQUFPLDhCQUE4QixLQUFLLEtBQUssS0FBSyxDQUFDO0FBQ3ZEO0FBRUEsU0FBUyxXQUFXLE1BQXVCO0FBQ3pDLFNBQU8sOEJBQThCLEtBQUssSUFBSTtBQUNoRDtBQUVBLFNBQVMsWUFBWSxPQUFpQixPQUF3QjtBQUM1RCxRQUFNLE9BQU8sTUFBTSxLQUFLLEtBQUs7QUFDN0IsU0FDRSxLQUFLLFdBQVcsV0FBVyxLQUMzQixhQUFhLEtBQUssSUFBSSxLQUN0QixRQUFRLEtBQUssSUFBSSxLQUNqQixpQkFBaUIsSUFBSSxLQUNyQixXQUFXLElBQUksS0FDZixVQUFVLE9BQU8sS0FBSztBQUUxQjtBQUVBLFNBQVMsYUFBYSxRQUFnQixTQUFTLFNBQXNCO0FBQ25FLFFBQU0sUUFBUSxPQUFPLFFBQVEsVUFBVSxJQUFJLEVBQUUsTUFBTSxJQUFJO0FBQ3ZELFFBQU0sU0FBc0IsQ0FBQztBQUM3QixNQUFJLFFBQVE7QUFDWixNQUFJLGFBQWE7QUFFakIsU0FBTyxRQUFRLE1BQU0sUUFBUTtBQUMzQixVQUFNLE9BQU8sTUFBTSxLQUFLO0FBQ3hCLFFBQUksQ0FBQyxLQUFLLEtBQUssR0FBRztBQUNoQixlQUFTO0FBQ1Q7QUFBQSxJQUNGO0FBRUEsVUFBTSxRQUFRLEtBQUssTUFBTSxtQkFBbUI7QUFDNUMsUUFBSSxPQUFPO0FBQ1QsWUFBTSxXQUFXLE1BQU0sQ0FBQztBQUN4QixZQUFNLE9BQWlCLENBQUM7QUFDeEIsZUFBUztBQUNULGFBQU8sUUFBUSxNQUFNLFVBQVUsQ0FBQyxvQkFBb0IsS0FBSyxNQUFNLEtBQUssQ0FBQyxHQUFHO0FBQ3RFLGFBQUssS0FBSyxNQUFNLEtBQUssQ0FBQztBQUN0QixpQkFBUztBQUFBLE1BQ1g7QUFDQSxVQUFJLFFBQVEsTUFBTSxPQUFRLFVBQVM7QUFDbkMsWUFBTSxZQUFZLFdBQVcsY0FBYyxXQUFXO0FBQ3RELGFBQU87QUFBQSxRQUNMLG9CQUFDLFNBQ0MsOEJBQUMsVUFBSyxXQUF1QixlQUFLLEtBQUssSUFBSSxHQUFFLEtBRHJDLFNBQVMsV0FBVyxZQUU5QjtBQUFBLE1BQ0Y7QUFDQTtBQUFBLElBQ0Y7QUFFQSxVQUFNLFVBQVUsS0FBSyxNQUFNLDRCQUE0QjtBQUN2RCxRQUFJLFNBQVM7QUFDWCxZQUFNLE1BQU8sTUFBTSxRQUFRLENBQUMsRUFBRTtBQUU5QixhQUFPO0FBQUEsUUFDTCxNQUFNO0FBQUEsVUFDSjtBQUFBLFVBQ0EsRUFBRSxLQUFLLFNBQVMsY0FBYyxhQUFhO0FBQUEsVUFDM0MsWUFBWSxRQUFRLENBQUMsQ0FBQztBQUFBLFFBQ3hCO0FBQUEsTUFDRjtBQUNBLGVBQVM7QUFDVDtBQUFBLElBQ0Y7QUFFQSxRQUFJLGlCQUFpQixJQUFJLEdBQUc7QUFDMUIsYUFBTyxLQUFLLG9CQUFDLFVBQVEsU0FBUyxTQUFTLFlBQWMsQ0FBRTtBQUN2RCxlQUFTO0FBQ1Q7QUFBQSxJQUNGO0FBRUEsUUFBSSxRQUFRLEtBQUssSUFBSSxHQUFHO0FBQ3RCLFlBQU0sUUFBa0IsQ0FBQztBQUN6QixhQUFPLFFBQVEsTUFBTSxVQUFVLFFBQVEsS0FBSyxNQUFNLEtBQUssQ0FBQyxHQUFHO0FBQ3pELGNBQU0sS0FBSyxNQUFNLEtBQUssRUFBRSxRQUFRLFNBQVMsRUFBRSxDQUFDO0FBQzVDLGlCQUFTO0FBQUEsTUFDWDtBQUNBLGFBQU87QUFBQSxRQUNMLG9CQUFDLGdCQUNFLHVCQUFhLE1BQU0sS0FBSyxJQUFJLEdBQUcsU0FBUyxRQUFRLEtBRGxDLFNBQVMsWUFBWSxZQUV0QztBQUFBLE1BQ0Y7QUFDQTtBQUFBLElBQ0Y7QUFFQSxRQUFJLFdBQVcsSUFBSSxHQUFHO0FBQ3BCLFlBQU0sVUFBVSxpQkFBaUIsS0FBSyxJQUFJO0FBQzFDLFlBQU0sUUFBa0IsQ0FBQztBQUN6QixVQUFJLFFBQVE7QUFDWixhQUNFLFFBQVEsTUFBTSxVQUNkLFdBQVcsTUFBTSxLQUFLLENBQUMsS0FDdkIsaUJBQWlCLEtBQUssTUFBTSxLQUFLLENBQUMsTUFBTSxTQUN4QztBQUNBLGNBQU0sVUFBVSxNQUFNLEtBQUs7QUFDM0IsWUFBSSxNQUFNLFdBQVcsS0FBSztBQUN4QixrQkFBUSxPQUFPLFFBQVEsTUFBTSxXQUFXLElBQUksQ0FBQyxLQUFLLENBQUM7QUFDckQsY0FBTSxLQUFLLFFBQVEsUUFBUSwrQkFBK0IsRUFBRSxDQUFDO0FBQzdELGlCQUFTO0FBQUEsTUFDWDtBQUNBLFlBQU0sV0FBVyxNQUFNLElBQUksQ0FBQyxNQUFNLGNBQ2hDLG9CQUFDLFFBQXdDLHNCQUFZLElBQUksS0FBaEQsU0FBUyxXQUFXLFNBQThCLENBQzVEO0FBQ0QsYUFBTztBQUFBLFFBQ0wsVUFDRSxvQkFBQyxRQUEwQyxPQUN4QyxZQURNLFNBQVMsV0FBVyxZQUU3QixJQUVBLG9CQUFDLFFBQTJDLFlBQW5DLFNBQVMsV0FBVyxZQUF3QjtBQUFBLE1BRXpEO0FBQ0E7QUFBQSxJQUNGO0FBRUEsUUFBSSxVQUFVLE9BQU8sS0FBSyxHQUFHO0FBQzNCLFlBQU0sVUFBVSxXQUFXLE1BQU0sS0FBSyxDQUFDO0FBQ3ZDLGVBQVM7QUFDVCxZQUFNLE9BQW1CLENBQUM7QUFDMUIsYUFDRSxRQUFRLE1BQU0sVUFDZCxNQUFNLEtBQUssRUFBRSxLQUFLLEtBQ2xCLE1BQU0sS0FBSyxFQUFFLFNBQVMsR0FBRyxHQUN6QjtBQUNBLGFBQUssS0FBSyxXQUFXLE1BQU0sS0FBSyxDQUFDLENBQUM7QUFDbEMsaUJBQVM7QUFBQSxNQUNYO0FBQ0EsYUFBTztBQUFBLFFBQ0w7QUFBQSxVQUFDO0FBQUE7QUFBQSxZQUNDLFdBQVU7QUFBQSxZQUNWLE1BQUs7QUFBQSxZQUNMLGNBQVc7QUFBQSxZQUNYLFVBQVU7QUFBQSxZQUdWLCtCQUFDLFdBQ0M7QUFBQSxrQ0FBQyxXQUNDLDhCQUFDLFFBQ0Usa0JBQVEsSUFBSSxDQUFDLE1BQU0sY0FDbEIsb0JBQUMsUUFBb0Isc0JBQVksSUFBSSxLQUE1QixTQUE4QixDQUN4QyxHQUNILEdBQ0Y7QUFBQSxjQUNBLG9CQUFDLFdBQ0UsZUFBSyxJQUFJLENBQUMsS0FBSyxhQUNkLG9CQUFDLFFBQ0Usa0JBQVEsSUFBSSxDQUFDLEdBQUcsY0FDZixvQkFBQyxRQUFvQixzQkFBWSxJQUFJLFNBQVMsS0FBSyxFQUFFLEtBQTVDLFNBQThDLENBQ3hELEtBSE0sUUFJVCxDQUNELEdBQ0g7QUFBQSxlQUNGO0FBQUE7QUFBQSxVQW5CSyxTQUFTLFlBQVk7QUFBQSxRQW9CNUI7QUFBQSxNQUNGO0FBQ0E7QUFBQSxJQUNGO0FBRUEsVUFBTSxZQUFZLENBQUMsS0FBSyxLQUFLLENBQUM7QUFDOUIsYUFBUztBQUNULFdBQ0UsUUFBUSxNQUFNLFVBQ2QsTUFBTSxLQUFLLEVBQUUsS0FBSyxLQUNsQixDQUFDLFlBQVksT0FBTyxLQUFLLEdBQ3pCO0FBQ0EsZ0JBQVUsS0FBSyxNQUFNLEtBQUssRUFBRSxLQUFLLENBQUM7QUFDbEMsZUFBUztBQUFBLElBQ1g7QUFDQSxXQUFPO0FBQUEsTUFDTCxvQkFBQyxPQUNFLHNCQUFZLFVBQVUsS0FBSyxHQUFHLENBQUMsS0FEMUIsU0FBUyxnQkFBZ0IsWUFFakM7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFNBQU87QUFDVDtBQUVlLFNBQVIsZ0JBQWlDLEVBQUUsUUFBUSxHQUF3QjtBQUN4RSxTQUNFLG9CQUFDLFNBQUksV0FBVSxpQkFBZ0IsS0FBSSxRQUNoQyx1QkFBYSxXQUFXLEVBQUUsR0FDN0I7QUFFSjs7O0FEdFJvQyxnQkFBQUEsWUFBQTtBQWxCcEMsS0FBSyxzRUFBc0UsTUFBTTtBQUMvRSxRQUFNLE9BQU8sT0FBTyxhQUFhLEVBQUU7QUFDbkMsUUFBTSxlQUFlO0FBQUEsSUFDbkI7QUFBQSxJQUNBO0FBQUEsSUFDQSxnQ0FBZ0MsT0FBTyxnQkFBZ0IsT0FBTztBQUFBLElBQzlEO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQSxLQUFLLE9BQU8sQ0FBQyxJQUFJO0FBQUEsSUFDakI7QUFBQSxJQUNBLEtBQUssT0FBTyxDQUFDO0FBQUEsSUFDYjtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0YsRUFBRSxLQUFLLElBQUk7QUFDWCxRQUFNLE9BQU8scUJBQXFCLGdCQUFBQSxLQUFDLG1CQUFnQixTQUFTLGNBQWMsQ0FBRTtBQUM1RSxTQUFPLE1BQU0sTUFBTSxtQkFBbUI7QUFDdEMsU0FBTyxNQUFNLE1BQU0sd0JBQXdCO0FBQzNDLFNBQU8sTUFBTSxNQUFNLGtCQUFrQjtBQUNyQyxTQUFPLE1BQU0sTUFBTSwyQkFBMkI7QUFDOUMsU0FBTyxNQUFNLE1BQU0sWUFBWTtBQUMvQixTQUFPLE1BQU0sTUFBTSxTQUFTO0FBQzVCLFNBQU8sTUFBTSxNQUFNLGdCQUFnQjtBQUNyQyxDQUFDO0FBRUQsS0FBSywyREFBMkQsTUFBTTtBQUNwRSxRQUFNLE9BQU87QUFBQSxJQUNYLGdCQUFBQTtBQUFBLE1BQUM7QUFBQTtBQUFBLFFBQ0MsU0FBUztBQUFBO0FBQUEsSUFDWDtBQUFBLEVBQ0Y7QUFDQSxTQUFPLGFBQWEsTUFBTSxNQUFNO0FBQ2hDLFNBQU8sYUFBYSxNQUFNLFNBQVM7QUFDbkMsU0FBTyxNQUFNLE1BQU0sU0FBUztBQUM1QixTQUFPLE1BQU0sTUFBTSxZQUFZO0FBQ2pDLENBQUM7QUFFRCxLQUFLLHdFQUF3RSxNQUFNO0FBQ2pGLFFBQU0sVUFDSixPQUFPLGFBQWEsRUFBRSxFQUFFLE9BQU8sQ0FBQyxJQUFJO0FBQ3RDLFFBQU0sT0FBTyxxQkFBcUIsZ0JBQUFBLEtBQUMsbUJBQWdCLFNBQWtCLENBQUU7QUFDdkUsU0FBTztBQUFBLElBQ0w7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUNBLFNBQU8sYUFBYSxNQUFNLGdCQUFnQjtBQUM1QyxDQUFDO0FBRUQsS0FBSyxxRkFBcUYsTUFBTTtBQUM5RixRQUFNLE9BQU87QUFBQSxJQUNYLGdCQUFBQTtBQUFBLE1BQUM7QUFBQTtBQUFBLFFBQ0MsU0FDRTtBQUFBO0FBQUEsSUFFSjtBQUFBLEVBQ0Y7QUFDQSxTQUFPLGFBQWEsTUFBTSxhQUFhO0FBQ3ZDLFNBQU8sYUFBYSxNQUFNLGFBQWE7QUFDdkMsU0FBTyxhQUFhLE1BQU0sd0JBQXdCO0FBQ2xELFNBQU8sTUFBTSxNQUFNLGlDQUFpQztBQUN0RCxDQUFDO0FBRUQsS0FBSyxxRUFBcUUsTUFBTTtBQUM5RSxRQUFNLE9BQU87QUFBQSxJQUNYLGdCQUFBQTtBQUFBLE1BQUM7QUFBQTtBQUFBLFFBQ0MsU0FDRTtBQUFBO0FBQUEsSUFFSjtBQUFBLEVBQ0Y7QUFDQSxTQUFPLGFBQWEsTUFBTSxvQkFBb0I7QUFDOUMsU0FBTyxNQUFNLE1BQU0scUNBQXFDO0FBQzFELENBQUM7QUFFRCxLQUFLLDhFQUE4RSxNQUFNO0FBQ3ZGLFFBQU0sU0FBUztBQUNmLFFBQU0sY0FBYyxTQUFJLE9BQU8sSUFBSSxJQUFJLFlBQUssT0FBTyxFQUFFO0FBQ3JELFFBQU0sT0FBTztBQUFBLElBQ1gsZ0JBQUFBLEtBQUMsbUJBQWdCLFNBQVMsU0FBUyxTQUFTLGFBQWE7QUFBQSxFQUMzRDtBQUNBLFNBQU8sR0FBRyxLQUFLLFNBQVMsTUFBTSxDQUFDO0FBQy9CLFNBQU8sR0FBRyxLQUFLLFNBQVMsV0FBVyxDQUFDO0FBQ3BDLFNBQU8sTUFBTSxNQUFNLFlBQVk7QUFDakMsQ0FBQzsiLAogICJuYW1lcyI6IFsianN4Il0KfQo=
