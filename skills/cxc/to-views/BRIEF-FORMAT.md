# Brief format

A brief goes into Claude Design on its own (the design-system brief through `/design`, each view brief as a follow-up message to the same design), so it carries the context it needs and names the design-system board it builds on. Each ends with a **Done when** list that the board must pass before the next brief goes in. Leave out the **References** block, and its line in **Done when**, when the user named no products and step 5 found nothing.

## The design-system brief

```markdown
# <Product>: design system

<Product> is <one sentence from the spec's problem statement>. It is used by <actors>, mostly on <a phone, a desktop, both>, <where and when>.

**Feel:** <three to five words>. **Constraints:** <brand colours, dark mode, WCAG AA, touch targets of at least 44 px>.

**References** (take the pattern, never the branding, text or artwork): <products the user named>, and:

- <Product>, <screen> (<Mobbin link>): <what it shows of the feel>

Draw the design system as boards:

1. **Foundations:** colour (text, surfaces, one primary-action colour, and a colour for each <Status> the spec names), a type scale with roles (display, title, heading, body, label, mono), a spacing scale, radii, elevation, and motion.
2. **Components:** every shared component, in every variant and state: <the components from the shared parts in views.md>.
3. **App shell:** <the layout at each size, with the navigation items>.

Give every value a token name (`--<prefix>-<role>`), so the build uses tokens instead of raw values.

**Done when:**

- Every colour, type role, spacing step, radius, shadow and motion value has a token name.
- Text and controls meet <WCAG AA, or the level the user set> on every surface they sit on.
- Every shared component is drawn in every variant and state.
- The app shell is drawn at <each size>.
- Nothing copies a reference's branding, text or artwork.
```

## A view brief

```markdown
# <Product>: <View name>

Build on the <Product> design system board: its tokens and components. When this view needs something the system lacks, add it to the system board as well.

**Who and where:** <actor>, <device and situation>.
**Job:** <the view's purpose>.
**Reached from:** <views>. **Leads to:** <views>.

**Draw these frames** at <sizes>:

1. **Default**, with this content: <realistic sample data in glossary terms>
2. **Empty:** <what it says and offers>
3. **Loading**
4. **Error:** <cause and message>
5. **<Domain state>:** <what changes>

**Actions:** <the primary action>, then <the others>.
**Leave out:** <out-of-scope items close to this view>.

**References** (take the pattern, never the branding, text or artwork):

- <Product>, <screen or flow> (<Mobbin link>): <the pattern to take>

**Done when:**

- Every frame above is drawn at every size.
- Every value comes from the design-system board.
- Labels use these terms: <the glossary terms this view shows>.
- Nothing from **Leave out** appears.
- The primary action is the most prominent control.
- Any control, state or field this brief doesn't name carries a note beside the board saying why.
- Nothing copies a reference's branding, text or artwork.
```
