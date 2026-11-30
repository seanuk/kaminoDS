## Guidelines

A heatmap is a grid of cells shaded by value. More is darker.

**Use it** to show where values cluster across two dimensions, such as kitchen capacity by day and hour.

| Variant | Use it for |
| --- | --- |
| Default | Up to about 12 by 12 cells, where the pattern matters more than the numbers. Colour only. Hover a cell for its value. |
| Large | The same grid, roomier, where people need the numbers. Each cell prints its value, such as 64%. |
| Small | The same grid in tight spaces, such as a dashboard tile, or long runs of data. Cells are 12px squares with no values. Hover a cell for its value. |

**Do**

- Write a title that states the finding: "Lunch is the busiest hour".
- Keep the Less / More legend so people can read the scale.
- Use `null` for cells with no data, such as future dates. Use 0 for real zeros.
- Label every other row or a few columns in Small. Labelling every cell crowds the grid.

**Don't**

- Use it for one dimension. Use a bar chart.
- Use more than one hue. The data scale is one blue, light to dark.
- Rely on colour alone for exact values. Use Large, or give a table.
