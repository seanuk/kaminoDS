## Guidelines

A meter shows how much of a known amount is used: storage against a plan limit, tasks done against a goal.

**Use it** when there is a fixed maximum and the user wants to see how close they are. For a task that is running, such as an upload, use a progress indicator or Spinner. For one headline number with no maximum, use Stat.

| Variant | Use it for |
| --- | --- |
| Default | Light surfaces. |
| Inverted | On surface-inverted, such as a hero card. |
| Bar Only | Tight spaces. Give it an aria-label. |
| Full | The value meets or passes the maximum. The bar fills and stops. |

**Do**

- Show the numbers beside the bar: "7.2 / 10 GB".
- Say what's left in nearby text when that's the point: "2.8 GB left".

**Don't**

- Use it for task progress. A meter measures an amount, not time.
- Rely on the bar alone. Its length is hard to read exactly.
