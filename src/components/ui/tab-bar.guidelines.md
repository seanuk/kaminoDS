## Guidelines

A tab bar is the main navigation for a mobile app: a row of icon and label links fixed to the bottom of the screen.

**Use it** for the three to five top-level sections of a mobile app or installable web app. On wider screens, use Sidebar or Navigation Menu. To switch views inside a page, use Tabs or Segmented Control.

| Variant | Use it for |
| --- | --- |
| Default | Five sections, the most that fit at 320px. |
| Three Items | Apps with few sections. |

**Do**

- Mark the current section with `active`, so it gets aria-current.
- Keep labels to one word, and always show them.
- Give the nav an aria-label, such as Main.

**Don't**

- Put actions in it, such as Save. It is for places.
- Use more than five items.
- Hide it on scroll. Users rely on it being there.
