"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type HeatmapValue = number | null

// Static class names so Tailwind can see every level.
const cellColour = [
  "bg-(--heatmap-cell-0)",
  "bg-(--heatmap-cell-1)",
  "bg-(--heatmap-cell-2)",
  "bg-(--heatmap-cell-3)",
  "bg-(--heatmap-cell-4)",
  "bg-(--heatmap-cell-5)",
] as const

const LEVELS = cellColour.length - 1

/** 0 for zero, 1 to 5 for the rest, by share of `max`. Null for no data. */
function levelOf(value: HeatmapValue, max: number) {
  if (value === null) return null
  if (value <= 0 || max <= 0) return 0
  return Math.min(LEVELS, Math.max(1, Math.ceil((value / max) * LEVELS)))
}

type HeatmapProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** What the grid shows. Read by screen readers as the table caption. */
  label: string
  /** Row labels, top to bottom. Use "" to leave a row unlabelled. */
  rows: string[]
  /** Column labels, left to right. Use "" to leave a column unlabelled. */
  columns: string[]
  /** Values by row, then column. `null` leaves the cell blank, such as a future date. */
  values: HeatmapValue[][]
  /** `lg` is roomy, with values. `default` is a little smaller, without. `sm` is a dense grid of small squares. */
  size?: "sm" | "default" | "lg"
  /** Prints the value in each cell. Defaults to on for `lg` and off for the others. */
  showValues?: boolean
  /** The value that reaches the darkest step. Defaults to the largest value. */
  max?: number
  /** Formats values in cells, the tooltip and the table. */
  formatValue?: (value: number) => string
  /** Names a cell in the tooltip. Defaults to "row, column". */
  cellLabel?: (row: number, column: number) => string
  /** Words at each end of the scale legend. Pass `null` to hide the legend. */
  legend?: [string, string] | null
}

function Heatmap({
  label,
  rows,
  columns,
  values,
  size = "default",
  showValues = size === "lg",
  max,
  formatValue = (value) => value.toLocaleString(),
  cellLabel = (row, column) =>
    [rows[row], columns[column]].filter(Boolean).join(", "),
  legend = ["Less", "More"],
  className,
  ...props
}: HeatmapProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [hover, setHover] = React.useState<{
    row: number
    column: number
    x: number
    y: number
  } | null>(null)

  const top =
    max ??
    Math.max(0, ...values.flat().filter((v): v is number => v !== null))

  const showHover = (
    event: React.MouseEvent<HTMLTableCellElement>,
    row: number,
    column: number
  ) => {
    const container = containerRef.current?.getBoundingClientRect()
    const cell = event.currentTarget.getBoundingClientRect()
    if (!container) return
    setHover({
      row,
      column,
      x: cell.left - container.left + cell.width / 2,
      y: cell.top - container.top,
    })
  }

  // `default` and `lg` share the labelled-grid layout; `sm` packs small squares.
  const isLarge = size !== "sm"
  const hovered = hover ? values[hover.row]?.[hover.column] : null

  return (
    <div
      ref={containerRef}
      data-slot="heatmap"
      data-size={size}
      className={cn(
        "relative flex w-fit max-w-full flex-col gap-(--number-spacing-xs) text-label-sm",
        className
      )}
      onMouseLeave={() => setHover(null)}
      {...props}
    >
      <div className="max-w-full overflow-x-auto">
        <table className="border-separate border-spacing-(--heatmap-gap)">
          <caption className="sr-only">{label}</caption>
          <thead>
            <tr>
              <td />
              {columns.map((column, c) => (
                <th
                  key={c}
                  scope="col"
                  className={cn(
                    "font-(weight:--text-body-sm--font-weight) text-(--heatmap-label)",
                    isLarge
                      ? "pb-(--number-spacing-xxs) text-center"
                      : "relative h-(--grid-16) p-(--number-spacing-none)"
                  )}
                >
                  {isLarge ? (
                    column
                  ) : (
                    // The last label lines up with the grid's right edge so it isn't clipped.
                    <span
                      className={cn(
                        "absolute bottom-(--grid-0) whitespace-nowrap",
                        c === columns.length - 1
                          ? "right-(--grid-0)"
                          : "left-(--grid-0)"
                      )}
                    >
                      {column}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                <th
                  scope="row"
                  className={cn(
                    "text-left font-(weight:--text-body-sm--font-weight) whitespace-nowrap text-(--heatmap-label)",
                    isLarge
                      ? "pr-(--number-spacing-xs)"
                      : "relative w-(--grid-32) p-(--number-spacing-none)"
                  )}
                >
                  {isLarge ? (
                    row
                  ) : (
                    <span className="absolute top-1/2 left-(--grid-0) -translate-y-1/2">
                      {row}
                    </span>
                  )}
                </th>
                {columns.map((_, c) => {
                  const value = values[r]?.[c] ?? null
                  const level = levelOf(value, top)
                  const text =
                    value === null
                      ? undefined
                      : `${cellLabel(r, c)}: ${formatValue(value)}`
                  return (
                    <td
                      key={c}
                      onMouseEnter={
                        value === null
                          ? () => setHover(null)
                          : (event) => showHover(event, r, c)
                      }
                      className={cn(
                        "p-(--number-spacing-none)",
                        level !== null && cellColour[level],
                        isLarge
                          ? "rounded-(--heatmap-corner) px-(--number-spacing-xs) text-center tabular-nums"
                          : "size-(--heatmap-sm-cell-size) min-w-(--heatmap-sm-cell-size) rounded-(--heatmap-sm-corner)",
                        size === "default" &&
                          "h-(--heatmap-default-cell-height) min-w-(--heatmap-default-cell-min-width)",
                        size === "lg" &&
                          "h-(--heatmap-lg-cell-height) min-w-(--heatmap-lg-cell-min-width) text-label-md",
                        level !== null && level >= 4
                          ? "text-(--heatmap-value-on-dark)"
                          : "text-(--heatmap-value)",
                        hover?.row === r &&
                          hover.column === c &&
                          "ring-(length:--number-border-width-md) ring-(--color-border-focus) ring-inset"
                      )}
                    >
                      {value !== null &&
                        (showValues ? (
                          <>
                            <span aria-hidden>{formatValue(value)}</span>
                            <span className="sr-only">{text}</span>
                          </>
                        ) : (
                          <span className="sr-only">{text}</span>
                        ))}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {legend && (
        <div
          aria-hidden
          className="flex items-center justify-end gap-(--number-spacing-xxs) text-(--heatmap-label)"
        >
          <span className="mr-(--number-spacing-xxs)">{legend[0]}</span>
          {cellColour.map((colour) => (
            <span
              key={colour}
              className={cn(
                "size-(--heatmap-sm-cell-size) rounded-(--heatmap-sm-corner)",
                colour
              )}
            />
          ))}
          <span className="ml-(--number-spacing-xxs)">{legend[1]}</span>
        </div>
      )}

      {hover && hovered !== null && hovered !== undefined && (
        <div
          role="presentation"
          className="pointer-events-none absolute z-50 -mt-(--number-spacing-xs) -translate-x-1/2 -translate-y-full rounded-(--number-radius-xs) bg-popover px-(--grid-12) py-(--number-spacing-xs) whitespace-nowrap text-popover-foreground shadow-md ring-(length:--number-border-width-sm) ring-(--color-border-secondary)"
          style={{ left: hover.x, top: hover.y }}
        >
          <div className="font-(weight:--text-button-md--font-weight)">
            {cellLabel(hover.row, hover.column)}
          </div>
          <div className="tabular-nums">{formatValue(hovered)}</div>
        </div>
      )}
    </div>
  )
}

export { Heatmap, type HeatmapProps }
