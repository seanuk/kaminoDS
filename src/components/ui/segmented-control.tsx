"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

type SegmentedControlProps = Omit<
  ToggleGroupPrimitive.Props,
  "multiple" | "value" | "defaultValue" | "onValueChange"
> & {
  /** The picked option. */
  value?: string
  /** The option picked at first, when the control is uncontrolled. */
  defaultValue?: string
  /** Called with the newly picked option. Picking the current one again does nothing. */
  onValueChange?: (value: string) => void
}

function SegmentedControl({
  className,
  value,
  defaultValue,
  onValueChange,
  ...props
}: SegmentedControlProps) {
  return (
    <ToggleGroupPrimitive
      data-slot="segmented-control"
      value={value === undefined ? undefined : [value]}
      defaultValue={defaultValue === undefined ? undefined : [defaultValue]}
      onValueChange={(next) => {
        // Exactly one option stays picked: ignore the change that would clear it.
        if (next.length > 0) onValueChange?.(String(next[next.length - 1]))
      }}
      className={cn("flex w-full gap-(--segmented-gap)", className)}
      {...props}
    />
  )
}

function SegmentedControlItem({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      data-slot="segmented-control-item"
      className={cn(
        "flex h-(--segmented-height) min-w-(--grid-0) flex-1 items-center justify-center gap-(--number-spacing-xs) rounded-(--segmented-corner) border-(length:--segmented-border-width) border-(--segmented-border) bg-(--segmented-surface) px-(--number-spacing-sm) text-body-md text-(--segmented-content) transition-colors outline-none select-none hover:bg-(--segmented-surface-hover) focus-visible:shadow-(--shadow-focus-primary) data-disabled:pointer-events-none data-disabled:border-(--color-disabled) data-disabled:text-(--color-disabled) data-pressed:border-(length:--segmented-border-width-selected) data-pressed:border-(--segmented-border-selected) data-pressed:bg-(--segmented-surface-selected) data-pressed:font-(weight:--text-button-md--font-weight) data-pressed:text-(--segmented-content-selected) [&_svg]:size-(--grid-16) [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

export { SegmentedControl, SegmentedControlItem }
