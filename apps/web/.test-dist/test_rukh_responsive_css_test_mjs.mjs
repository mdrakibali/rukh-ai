// test/rukh-responsive-css.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// ../../scripts/read-test-stylesheet.mjs
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
function readTestStylesheet(path) {
  const css = readFileSync(path, "utf8");
  return css.replace(
    /^@import\s+"(\.\/[^"]+\.css)";/gm,
    (_, relative) => readTestStylesheet(resolve(dirname(path), relative))
  );
}

// test/rukh-responsive-css.test.mjs
var cwd = process.cwd();
test("Rukh design tokens use the researched green accent and define a dark theme", async () => {
  const css = await readFile(
    join(cwd, "../../packages/design-system/src/tokens.css"),
    "utf8"
  );
  assert.match(css, /--rukh-accent:\s*#176b5b/i);
  assert.match(css, /\[data-rukh-theme="dark"\]/);
});
test("Coworker mobile sheets and touch targets are defined", async () => {
  const css = readTestStylesheet(
    join(cwd, "../../packages/coworker-ui/src/standalone.css")
  );
  assert.match(css, /rukh-mobile-panel-open/);
  assert.match(css, /rukh-mobile-backdrop/);
  assert.match(css, /min-height:\s*44px/);
});
test("Coworker task drafts collapse to one column at mobile widths", async () => {
  const css = readTestStylesheet(
    join(cwd, "../../packages/coworker-ui/src/standalone.css")
  );
  assert.match(
    css,
    /@media\s*\(max-width:\s*680px\)[\s\S]*?\.cw-layout\s*\{\s*grid-template-columns:\s*minmax\(0,\s*1fr\)/
  );
});
test("Editor mobile layout removes the fixed desktop-height canvas", async () => {
  const css = readTestStylesheet(
    join(cwd, "../../packages/writing-editor/src/workspace.css")
  );
  const appEntry = await readFile(join(cwd, "src/main.tsx"), "utf8");
  assert.match(appEntry, /import "@rukh\/writing-editor\/workspace\.css";/);
  assert.match(css, /rukh-editor-library--open/);
  assert.match(css, /rukh-editor-mobile-backdrop/);
  assert.doesNotMatch(css, /flex:\s*0\s+0\s+720px/);
  assert.match(css, /\.rukh-writing-workspace/);
  assert.match(
    css,
    /grid-template-columns:\s*minmax\(0,\s*1fr\)\s+minmax\(300px,\s*360px\)/
  );
  assert.match(css, /\.review-panel-backdrop/);
  assert.match(css, /\.review-panel--open/);
  assert.match(css, /@media\s*\(max-width:\s*900px\)/);
});
test("assistant Markdown wraps long Unicode replies and contains code and tables on narrow screens", async () => {
  const css = await readFile(
    join(cwd, "../../packages/coworker-ui/src/markdown-message.css"),
    "utf8"
  );
  assert.match(
    css,
    /\.rukh-markdown\s*\{[^}]*max-width:\s*100%[^}]*min-width:\s*0[^}]*overflow-wrap:\s*anywhere/s
  );
  assert.match(
    css,
    /\.rukh-markdown\s+pre\s*\{[^}]*max-width:\s*100%[^}]*overflow:\s*auto/s
  );
  assert.match(
    css,
    /\.rukh-markdown-table-scroll\s*\{[^}]*max-width:\s*100%[^}]*overflow-x:\s*auto/s
  );
});
test("Coworker follows the approved palette and keeps its composer outside transcript scrolling", async () => {
  const css = readTestStylesheet(
    join(cwd, "../../packages/coworker-ui/src/standalone.css")
  );
  assert.match(css, /--rukh-bg:\s*#FAFAF7/i);
  assert.match(css, /--rukh-accent:\s*#245A43/i);
  assert.match(
    css,
    /\.rukh-message-list\s*\{[^}]*flex:\s*1 1 auto[^}]*overflow-y:\s*auto/s
  );
  assert.match(
    css,
    /\.rukh-message-composer\s*\{[^}]*position:\s*sticky[^}]*bottom:\s*0/s
  );
  assert.match(css, /\.rukh-conversation-list\.rukh-mobile-panel-open/);
  assert.match(css, /@media\s*\(max-width:\s*900px\)/);
});
test("Writing Assistant desktop documents and editor views share one explicit canvas grid area", async () => {
  const css = readTestStylesheet(
    join(cwd, "../../packages/writing-editor/src/workspace.css")
  );
  assert.match(
    css,
    /\.rukh-editor-app:has\(\.rukh-editor-library\)\s*\{[^}]*grid-template-areas:\s*"library topbar"\s*"library canvas"[^}]*\}/s
  );
  assert.match(
    css,
    /\.rukh-editor-app:has\(\.rukh-editor-library\)\s+\.rukh-editor-topbar\s*\{[^}]*grid-area:\s*topbar/s
  );
  assert.match(
    css,
    /\.rukh-editor-app:has\(\.rukh-editor-library\)\s+\.rukh-editor-library\s*\{[^}]*grid-area:\s*library/s
  );
  assert.match(
    css,
    /\.rukh-editor-app:has\(\.rukh-editor-library\)\s+\.rukh-editor-canvas\s*\{[^}]*grid-area:\s*canvas/s
  );
  assert.match(css, /\.rukh-document-dashboard\s*\{[^}]*grid-area:\s*canvas/s);
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vdGVzdC9ydWtoLXJlc3BvbnNpdmUtY3NzLnRlc3QubWpzIiwgIi4uLy4uLy4uL3NjcmlwdHMvcmVhZC10ZXN0LXN0eWxlc2hlZXQubWpzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgYXNzZXJ0IGZyb20gXCJub2RlOmFzc2VydC9zdHJpY3RcIjtcbmltcG9ydCB0ZXN0IGZyb20gXCJub2RlOnRlc3RcIjtcbmltcG9ydCB7IHJlYWRGaWxlIH0gZnJvbSBcIm5vZGU6ZnMvcHJvbWlzZXNcIjtcbmltcG9ydCB7IGpvaW4gfSBmcm9tIFwibm9kZTpwYXRoXCI7XG5pbXBvcnQgeyByZWFkVGVzdFN0eWxlc2hlZXQgfSBmcm9tIFwiLi4vLi4vLi4vc2NyaXB0cy9yZWFkLXRlc3Qtc3R5bGVzaGVldC5tanNcIjtcblxuY29uc3QgY3dkID0gcHJvY2Vzcy5jd2QoKTtcblxudGVzdChcIlJ1a2ggZGVzaWduIHRva2VucyB1c2UgdGhlIHJlc2VhcmNoZWQgZ3JlZW4gYWNjZW50IGFuZCBkZWZpbmUgYSBkYXJrIHRoZW1lXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3QgY3NzID0gYXdhaXQgcmVhZEZpbGUoXG4gICAgam9pbihjd2QsIFwiLi4vLi4vcGFja2FnZXMvZGVzaWduLXN5c3RlbS9zcmMvdG9rZW5zLmNzc1wiKSxcbiAgICBcInV0ZjhcIixcbiAgKTtcbiAgYXNzZXJ0Lm1hdGNoKGNzcywgLy0tcnVraC1hY2NlbnQ6XFxzKiMxNzZiNWIvaSk7XG4gIGFzc2VydC5tYXRjaChjc3MsIC9cXFtkYXRhLXJ1a2gtdGhlbWU9XCJkYXJrXCJcXF0vKTtcbn0pO1xuXG50ZXN0KFwiQ293b3JrZXIgbW9iaWxlIHNoZWV0cyBhbmQgdG91Y2ggdGFyZ2V0cyBhcmUgZGVmaW5lZFwiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IGNzcyA9IHJlYWRUZXN0U3R5bGVzaGVldChcbiAgICBqb2luKGN3ZCwgXCIuLi8uLi9wYWNrYWdlcy9jb3dvcmtlci11aS9zcmMvc3RhbmRhbG9uZS5jc3NcIiksXG4gICk7XG4gIGFzc2VydC5tYXRjaChjc3MsIC9ydWtoLW1vYmlsZS1wYW5lbC1vcGVuLyk7XG4gIGFzc2VydC5tYXRjaChjc3MsIC9ydWtoLW1vYmlsZS1iYWNrZHJvcC8pO1xuICBhc3NlcnQubWF0Y2goY3NzLCAvbWluLWhlaWdodDpcXHMqNDRweC8pO1xufSk7XG5cbnRlc3QoXCJDb3dvcmtlciB0YXNrIGRyYWZ0cyBjb2xsYXBzZSB0byBvbmUgY29sdW1uIGF0IG1vYmlsZSB3aWR0aHNcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBjc3MgPSByZWFkVGVzdFN0eWxlc2hlZXQoXG4gICAgam9pbihjd2QsIFwiLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL3N0YW5kYWxvbmUuY3NzXCIpLFxuICApO1xuICBhc3NlcnQubWF0Y2goXG4gICAgY3NzLFxuICAgIC9AbWVkaWFcXHMqXFwobWF4LXdpZHRoOlxccyo2ODBweFxcKVtcXHNcXFNdKj9cXC5jdy1sYXlvdXRcXHMqXFx7XFxzKmdyaWQtdGVtcGxhdGUtY29sdW1uczpcXHMqbWlubWF4XFwoMCxcXHMqMWZyXFwpLyxcbiAgKTtcbn0pO1xuXG50ZXN0KFwiRWRpdG9yIG1vYmlsZSBsYXlvdXQgcmVtb3ZlcyB0aGUgZml4ZWQgZGVza3RvcC1oZWlnaHQgY2FudmFzXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3QgY3NzID0gcmVhZFRlc3RTdHlsZXNoZWV0KFxuICAgIGpvaW4oY3dkLCBcIi4uLy4uL3BhY2thZ2VzL3dyaXRpbmctZWRpdG9yL3NyYy93b3Jrc3BhY2UuY3NzXCIpLFxuICApO1xuICBjb25zdCBhcHBFbnRyeSA9IGF3YWl0IHJlYWRGaWxlKGpvaW4oY3dkLCBcInNyYy9tYWluLnRzeFwiKSwgXCJ1dGY4XCIpO1xuICBhc3NlcnQubWF0Y2goYXBwRW50cnksIC9pbXBvcnQgXCJAcnVraFxcL3dyaXRpbmctZWRpdG9yXFwvd29ya3NwYWNlXFwuY3NzXCI7Lyk7XG4gIGFzc2VydC5tYXRjaChjc3MsIC9ydWtoLWVkaXRvci1saWJyYXJ5LS1vcGVuLyk7XG4gIGFzc2VydC5tYXRjaChjc3MsIC9ydWtoLWVkaXRvci1tb2JpbGUtYmFja2Ryb3AvKTtcbiAgYXNzZXJ0LmRvZXNOb3RNYXRjaChjc3MsIC9mbGV4OlxccyowXFxzKzBcXHMrNzIwcHgvKTtcbiAgYXNzZXJ0Lm1hdGNoKGNzcywgL1xcLnJ1a2gtd3JpdGluZy13b3Jrc3BhY2UvKTtcbiAgYXNzZXJ0Lm1hdGNoKFxuICAgIGNzcyxcbiAgICAvZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOlxccyptaW5tYXhcXCgwLFxccyoxZnJcXClcXHMrbWlubWF4XFwoMzAwcHgsXFxzKjM2MHB4XFwpLyxcbiAgKTtcbiAgYXNzZXJ0Lm1hdGNoKGNzcywgL1xcLnJldmlldy1wYW5lbC1iYWNrZHJvcC8pO1xuICBhc3NlcnQubWF0Y2goY3NzLCAvXFwucmV2aWV3LXBhbmVsLS1vcGVuLyk7XG4gIGFzc2VydC5tYXRjaChjc3MsIC9AbWVkaWFcXHMqXFwobWF4LXdpZHRoOlxccyo5MDBweFxcKS8pO1xufSk7XG5cbnRlc3QoXCJhc3Npc3RhbnQgTWFya2Rvd24gd3JhcHMgbG9uZyBVbmljb2RlIHJlcGxpZXMgYW5kIGNvbnRhaW5zIGNvZGUgYW5kIHRhYmxlcyBvbiBuYXJyb3cgc2NyZWVuc1wiLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IGNzcyA9IGF3YWl0IHJlYWRGaWxlKFxuICAgIGpvaW4oY3dkLCBcIi4uLy4uL3BhY2thZ2VzL2Nvd29ya2VyLXVpL3NyYy9tYXJrZG93bi1tZXNzYWdlLmNzc1wiKSxcbiAgICBcInV0ZjhcIixcbiAgKTtcbiAgYXNzZXJ0Lm1hdGNoKFxuICAgIGNzcyxcbiAgICAvXFwucnVraC1tYXJrZG93blxccypcXHtbXn1dKm1heC13aWR0aDpcXHMqMTAwJVtefV0qbWluLXdpZHRoOlxccyowW159XSpvdmVyZmxvdy13cmFwOlxccyphbnl3aGVyZS9zLFxuICApO1xuICBhc3NlcnQubWF0Y2goXG4gICAgY3NzLFxuICAgIC9cXC5ydWtoLW1hcmtkb3duXFxzK3ByZVxccypcXHtbXn1dKm1heC13aWR0aDpcXHMqMTAwJVtefV0qb3ZlcmZsb3c6XFxzKmF1dG8vcyxcbiAgKTtcbiAgYXNzZXJ0Lm1hdGNoKFxuICAgIGNzcyxcbiAgICAvXFwucnVraC1tYXJrZG93bi10YWJsZS1zY3JvbGxcXHMqXFx7W159XSptYXgtd2lkdGg6XFxzKjEwMCVbXn1dKm92ZXJmbG93LXg6XFxzKmF1dG8vcyxcbiAgKTtcbn0pO1xuXG50ZXN0KFwiQ293b3JrZXIgZm9sbG93cyB0aGUgYXBwcm92ZWQgcGFsZXR0ZSBhbmQga2VlcHMgaXRzIGNvbXBvc2VyIG91dHNpZGUgdHJhbnNjcmlwdCBzY3JvbGxpbmdcIiwgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBjc3MgPSByZWFkVGVzdFN0eWxlc2hlZXQoXG4gICAgam9pbihjd2QsIFwiLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL3N0YW5kYWxvbmUuY3NzXCIpLFxuICApO1xuICBhc3NlcnQubWF0Y2goY3NzLCAvLS1ydWtoLWJnOlxccyojRkFGQUY3L2kpO1xuICBhc3NlcnQubWF0Y2goY3NzLCAvLS1ydWtoLWFjY2VudDpcXHMqIzI0NUE0My9pKTtcbiAgYXNzZXJ0Lm1hdGNoKFxuICAgIGNzcyxcbiAgICAvXFwucnVraC1tZXNzYWdlLWxpc3RcXHMqXFx7W159XSpmbGV4OlxccyoxIDEgYXV0b1tefV0qb3ZlcmZsb3cteTpcXHMqYXV0by9zLFxuICApO1xuICBhc3NlcnQubWF0Y2goXG4gICAgY3NzLFxuICAgIC9cXC5ydWtoLW1lc3NhZ2UtY29tcG9zZXJcXHMqXFx7W159XSpwb3NpdGlvbjpcXHMqc3RpY2t5W159XSpib3R0b206XFxzKjAvcyxcbiAgKTtcbiAgYXNzZXJ0Lm1hdGNoKGNzcywgL1xcLnJ1a2gtY29udmVyc2F0aW9uLWxpc3RcXC5ydWtoLW1vYmlsZS1wYW5lbC1vcGVuLyk7XG4gIGFzc2VydC5tYXRjaChjc3MsIC9AbWVkaWFcXHMqXFwobWF4LXdpZHRoOlxccyo5MDBweFxcKS8pO1xufSk7XG5cbnRlc3QoXCJXcml0aW5nIEFzc2lzdGFudCBkZXNrdG9wIGRvY3VtZW50cyBhbmQgZWRpdG9yIHZpZXdzIHNoYXJlIG9uZSBleHBsaWNpdCBjYW52YXMgZ3JpZCBhcmVhXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3QgY3NzID0gcmVhZFRlc3RTdHlsZXNoZWV0KFxuICAgIGpvaW4oY3dkLCBcIi4uLy4uL3BhY2thZ2VzL3dyaXRpbmctZWRpdG9yL3NyYy93b3Jrc3BhY2UuY3NzXCIpLFxuICApO1xuXG4gIGFzc2VydC5tYXRjaChcbiAgICBjc3MsXG4gICAgL1xcLnJ1a2gtZWRpdG9yLWFwcDpoYXNcXChcXC5ydWtoLWVkaXRvci1saWJyYXJ5XFwpXFxzKlxce1tefV0qZ3JpZC10ZW1wbGF0ZS1hcmVhczpcXHMqXCJsaWJyYXJ5IHRvcGJhclwiXFxzKlwibGlicmFyeSBjYW52YXNcIltefV0qXFx9L3MsXG4gICk7XG4gIGFzc2VydC5tYXRjaChcbiAgICBjc3MsXG4gICAgL1xcLnJ1a2gtZWRpdG9yLWFwcDpoYXNcXChcXC5ydWtoLWVkaXRvci1saWJyYXJ5XFwpXFxzK1xcLnJ1a2gtZWRpdG9yLXRvcGJhclxccypcXHtbXn1dKmdyaWQtYXJlYTpcXHMqdG9wYmFyL3MsXG4gICk7XG4gIGFzc2VydC5tYXRjaChcbiAgICBjc3MsXG4gICAgL1xcLnJ1a2gtZWRpdG9yLWFwcDpoYXNcXChcXC5ydWtoLWVkaXRvci1saWJyYXJ5XFwpXFxzK1xcLnJ1a2gtZWRpdG9yLWxpYnJhcnlcXHMqXFx7W159XSpncmlkLWFyZWE6XFxzKmxpYnJhcnkvcyxcbiAgKTtcbiAgYXNzZXJ0Lm1hdGNoKFxuICAgIGNzcyxcbiAgICAvXFwucnVraC1lZGl0b3ItYXBwOmhhc1xcKFxcLnJ1a2gtZWRpdG9yLWxpYnJhcnlcXClcXHMrXFwucnVraC1lZGl0b3ItY2FudmFzXFxzKlxce1tefV0qZ3JpZC1hcmVhOlxccypjYW52YXMvcyxcbiAgKTtcbiAgYXNzZXJ0Lm1hdGNoKGNzcywgL1xcLnJ1a2gtZG9jdW1lbnQtZGFzaGJvYXJkXFxzKlxce1tefV0qZ3JpZC1hcmVhOlxccypjYW52YXMvcyk7XG59KTtcbiIsICJpbXBvcnQgeyByZWFkRmlsZVN5bmMgfSBmcm9tIFwibm9kZTpmc1wiO1xuaW1wb3J0IHsgZGlybmFtZSwgcmVzb2x2ZSB9IGZyb20gXCJub2RlOnBhdGhcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIHJlYWRUZXN0U3R5bGVzaGVldChwYXRoKSB7XG4gIGNvbnN0IGNzcyA9IHJlYWRGaWxlU3luYyhwYXRoLCBcInV0ZjhcIik7XG4gIHJldHVybiBjc3MucmVwbGFjZSgvXkBpbXBvcnRcXHMrXCIoXFwuXFwvW15cIl0rXFwuY3NzKVwiOy9nbSwgKF8sIHJlbGF0aXZlKSA9PlxuICAgIHJlYWRUZXN0U3R5bGVzaGVldChyZXNvbHZlKGRpcm5hbWUocGF0aCksIHJlbGF0aXZlKSksXG4gICk7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsT0FBTyxZQUFZO0FBQ25CLE9BQU8sVUFBVTtBQUNqQixTQUFTLGdCQUFnQjtBQUN6QixTQUFTLFlBQVk7OztBQ0hyQixTQUFTLG9CQUFvQjtBQUM3QixTQUFTLFNBQVMsZUFBZTtBQUUxQixTQUFTLG1CQUFtQixNQUFNO0FBQ3ZDLFFBQU0sTUFBTSxhQUFhLE1BQU0sTUFBTTtBQUNyQyxTQUFPLElBQUk7QUFBQSxJQUFRO0FBQUEsSUFBb0MsQ0FBQyxHQUFHLGFBQ3pELG1CQUFtQixRQUFRLFFBQVEsSUFBSSxHQUFHLFFBQVEsQ0FBQztBQUFBLEVBQ3JEO0FBQ0Y7OztBREZBLElBQU0sTUFBTSxRQUFRLElBQUk7QUFFeEIsS0FBSyw4RUFBOEUsWUFBWTtBQUM3RixRQUFNLE1BQU0sTUFBTTtBQUFBLElBQ2hCLEtBQUssS0FBSyw2Q0FBNkM7QUFBQSxJQUN2RDtBQUFBLEVBQ0Y7QUFDQSxTQUFPLE1BQU0sS0FBSywyQkFBMkI7QUFDN0MsU0FBTyxNQUFNLEtBQUssNEJBQTRCO0FBQ2hELENBQUM7QUFFRCxLQUFLLHdEQUF3RCxZQUFZO0FBQ3ZFLFFBQU0sTUFBTTtBQUFBLElBQ1YsS0FBSyxLQUFLLCtDQUErQztBQUFBLEVBQzNEO0FBQ0EsU0FBTyxNQUFNLEtBQUssd0JBQXdCO0FBQzFDLFNBQU8sTUFBTSxLQUFLLHNCQUFzQjtBQUN4QyxTQUFPLE1BQU0sS0FBSyxvQkFBb0I7QUFDeEMsQ0FBQztBQUVELEtBQUssZ0VBQWdFLFlBQVk7QUFDL0UsUUFBTSxNQUFNO0FBQUEsSUFDVixLQUFLLEtBQUssK0NBQStDO0FBQUEsRUFDM0Q7QUFDQSxTQUFPO0FBQUEsSUFDTDtBQUFBLElBQ0E7QUFBQSxFQUNGO0FBQ0YsQ0FBQztBQUVELEtBQUssZ0VBQWdFLFlBQVk7QUFDL0UsUUFBTSxNQUFNO0FBQUEsSUFDVixLQUFLLEtBQUssaURBQWlEO0FBQUEsRUFDN0Q7QUFDQSxRQUFNLFdBQVcsTUFBTSxTQUFTLEtBQUssS0FBSyxjQUFjLEdBQUcsTUFBTTtBQUNqRSxTQUFPLE1BQU0sVUFBVSxpREFBaUQ7QUFDeEUsU0FBTyxNQUFNLEtBQUssMkJBQTJCO0FBQzdDLFNBQU8sTUFBTSxLQUFLLDZCQUE2QjtBQUMvQyxTQUFPLGFBQWEsS0FBSyx1QkFBdUI7QUFDaEQsU0FBTyxNQUFNLEtBQUssMEJBQTBCO0FBQzVDLFNBQU87QUFBQSxJQUNMO0FBQUEsSUFDQTtBQUFBLEVBQ0Y7QUFDQSxTQUFPLE1BQU0sS0FBSyx5QkFBeUI7QUFDM0MsU0FBTyxNQUFNLEtBQUssc0JBQXNCO0FBQ3hDLFNBQU8sTUFBTSxLQUFLLGlDQUFpQztBQUNyRCxDQUFDO0FBRUQsS0FBSyxnR0FBZ0csWUFBWTtBQUMvRyxRQUFNLE1BQU0sTUFBTTtBQUFBLElBQ2hCLEtBQUssS0FBSyxxREFBcUQ7QUFBQSxJQUMvRDtBQUFBLEVBQ0Y7QUFDQSxTQUFPO0FBQUEsSUFDTDtBQUFBLElBQ0E7QUFBQSxFQUNGO0FBQ0EsU0FBTztBQUFBLElBQ0w7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUNBLFNBQU87QUFBQSxJQUNMO0FBQUEsSUFDQTtBQUFBLEVBQ0Y7QUFDRixDQUFDO0FBRUQsS0FBSyw2RkFBNkYsWUFBWTtBQUM1RyxRQUFNLE1BQU07QUFBQSxJQUNWLEtBQUssS0FBSywrQ0FBK0M7QUFBQSxFQUMzRDtBQUNBLFNBQU8sTUFBTSxLQUFLLHVCQUF1QjtBQUN6QyxTQUFPLE1BQU0sS0FBSywyQkFBMkI7QUFDN0MsU0FBTztBQUFBLElBQ0w7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUNBLFNBQU87QUFBQSxJQUNMO0FBQUEsSUFDQTtBQUFBLEVBQ0Y7QUFDQSxTQUFPLE1BQU0sS0FBSyxrREFBa0Q7QUFDcEUsU0FBTyxNQUFNLEtBQUssaUNBQWlDO0FBQ3JELENBQUM7QUFFRCxLQUFLLDRGQUE0RixZQUFZO0FBQzNHLFFBQU0sTUFBTTtBQUFBLElBQ1YsS0FBSyxLQUFLLGlEQUFpRDtBQUFBLEVBQzdEO0FBRUEsU0FBTztBQUFBLElBQ0w7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUNBLFNBQU87QUFBQSxJQUNMO0FBQUEsSUFDQTtBQUFBLEVBQ0Y7QUFDQSxTQUFPO0FBQUEsSUFDTDtBQUFBLElBQ0E7QUFBQSxFQUNGO0FBQ0EsU0FBTztBQUFBLElBQ0w7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUNBLFNBQU8sTUFBTSxLQUFLLHlEQUF5RDtBQUM3RSxDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
