## Guidelines

Motion explains what changed. If it doesn't, leave it out.

| Token | Use for |
| --- | --- |
| motion-duration-press | Press feedback on buttons and anything pressable. |
| motion-duration-hover | Hover colour changes. |
| motion-duration-tooltip | Tooltips. |
| motion-duration-popover | Menus, Popovers, Select lists. |
| motion-duration-exit | Anything closing. Exits run faster than entrances. |
| motion-duration-modal | Dialogs. |
| motion-duration-sheet | Sheets and drawers, with motion-ease-sheet. |
| motion-duration-toast | Toasts. |
| motion-ease-enter | Things appearing or leaving. |
| motion-ease-move | Things moving or morphing on screen. |
| motion-ease-hover | Colour changes on hover. |
| motion-ease-constant | Spinners, progress, marquees. |
| motion-scale-press | Scale while pressed. |
| motion-scale-enter | Starting scale for things that pop in. |

Use them in Tailwind like this: `duration-(--motion-duration-popover) ease-(--motion-ease-enter)`, `active:scale-(--motion-scale-press)`.

**Do**

- Keep UI motion at 300ms or under. Dialogs, Sheets and Toasts are the only exceptions.
- Animate `transform` and `opacity` only.
- Scale popovers from their trigger with `origin-(--transform-origin)`. Dialogs stay centred.
- Start entrances at `motion-scale-enter` with opacity 0, never at scale 0.
- Use transitions for anything that can be interrupted. They retarget; keyframes restart.
- Gate hover motion behind `@media (hover: hover) and (pointer: fine)`.

**Don't**

- Animate actions triggered from the keyboard, or anything used many times a minute.
- Use `ease-in` for UI. It starts slow, so it feels unresponsive.
- Use `transition-all`. Name the properties.
- Remove fades for reduced motion. The scale tokens already drop to 1; keep opacity changes.
