## What it does

`to-views` turns a spec into the app's **views**: every screen, sheet, dialog and message someone sees, each with its route, who uses it, what it shows, what it lets them do, and the states it can be in. It then writes one Claude Design brief per view, plus a design-system brief that keeps the screens consistent. It works only from the spec on disk, never from the interview that produced it, so anything the spec forgot surfaces as a gap to fix in the spec before anyone draws a screen.

## When to reach for it

You invoke this by typing `/to-views`, and the agent won't reach for it on its own. Reach for it on a new app, or a feature with new screens, once [to-spec](https://aihero.dev/skills-to-spec) has produced the spec and before any tickets exist.

| Your situation | Reach for |
| --- | --- |
| You have a spec and want to design the screens | This skill |
| One design question you'd settle with throwaway code | [prototype](https://aihero.dev/skills-prototype) |
| The boards are finished and should guide the build | [adopt-design](./adopt-design.md) |

## Prerequisites

A spec from [to-spec](https://aihero.dev/skills-to-spec) and, ideally, the glossary that [grill-with-docs](https://aihero.dev/skills-grill-with-docs) builds. It writes `views.md` and a `briefs/` folder under `docs/design/`. Optional: the [Mobbin](https://mobbin.com/mcp) plugin, connected and signed in (it needs a paid Mobbin plan), for references from real apps.

## Coverage, both ways

Every user story maps to at least one view, and every view maps back to at least one story. A story with no screen is a hole in the plan; a screen with no story is scope nobody asked for. The skill reports both, along with states the spec never defined (what an empty list says, what someone without permission sees), and asks you to settle them in the spec. Then it quizzes you on the view list before writing a single brief.

## References from real apps

With Mobbin's MCP connected, the skill searches Mobbin for two or three screens or flows that do each view's job, plus a few that show the feel for the design system, and shows them to you before writing the briefs. Each brief then lists its references: the product, the screen, the Mobbin link, and the pattern to take from it in words, since Claude Design can't open the link. Every board's **Done when** list adds that nothing copies a reference's branding, text or artwork. Without Mobbin, the briefs name only the products you gave as the look you like.

## Drawing the boards

You draw the boards yourself with Claude Code's built-in `/design` command, which turns a brief into a Claude Design canvas. The skill hands you the order, all on one design:

1. **System first.** `/design` with the design-system brief, approved before any screen exists.
2. **Core loop next.** The first two or three view briefs, as follow-up messages to the same design. Anything a screen needs that the system lacks goes onto the system board.
3. **The rest**, in the briefs' number order.

Every brief ends in a **Done when** list (every state drawn, only system values, the glossary's labels, nothing from the brief's "Leave out"). A board passing its list is finished. Polish beyond that belongs on the running app, with [ui-hill-climb](./ui-hill-climb.md).

## Common questions

**Why one design instead of running `/design` for each screen?**
Each `/design` starts a new, separate design. Screens drawn apart share no system, so each one picks its own colours and spacing, and `adopt-design` ends up with values that have no single source.

**When do I stop tweaking?**
When every board passes its brief's list. Pixel-level polish on a board doesn't carry into the code, and the build gets its own judged rounds later.

**It stopped and said the spec has no user stories.**
The spec didn't come from [to-spec](https://aihero.dev/skills-to-spec), usually because an agent wrote it by hand at the end of a grilling session. The coverage check runs on user stories, so the skill won't guess at views without them. Run `/to-spec` to rewrite the spec into its template, best in the conversation the spec came from, then run this skill again after `/clear`.

**Does Mobbin slow down the rest of my sessions?**
Barely. Once you have a few MCP servers, Claude Code loads their tools by name only until one is needed, and the searching runs in a subagent so the screen images never reach the main conversation. Its skill can still fire while you build, though, so switch Mobbin off in `/mcp` for sessions that aren't designing.

## It's working if

- Every brief has realistic sample data in your app's own terms, and one frame per state.
- The screens look like one product, because they all build on the design-system board.
- The gaps it found changed the spec, not just the briefs.
- Design time ends when the boards pass their lists, not when you run out of patience.

## Where it fits

A chain step in the greenfield route: [grill-with-docs](https://aihero.dev/skills-grill-with-docs), then [to-spec](https://aihero.dev/skills-to-spec), then this skill in a fresh context, then the boards with `/design`, then [adopt-design](./adopt-design.md) and [to-tickets](https://aihero.dev/skills-to-tickets). [ask-matt](https://aihero.dev/skills-ask-matt) maps the rest.
