"use client"

import * as React from "react"
import { Meter as MeterPrimitive } from "@base-ui/react/meter"

import { cn } from "@/lib/utils"

type MeterProps = Omit<MeterPrimitive.Root.Props, "children"> & {
  /** What's being measured, in sentence case. For example Storage. */
  label?: React.ReactNode
  /** The amount shown beside the label, already formatted. For example 72 / 110g. */
  valueText?: React.ReactNode
  /** Default sits on light surfaces. Inverted sits on surface-inverted. */
  tone?: "default" | "inverted"
}

function Meter({
  className,
  label,
  valueText,
  tone = "default",
  max = 100,
  value,
  ...props
}: MeterProps) {
  return (
    <MeterPrimitive.Root
      data-slot="meter"
      data-tone={tone}
      value={Math.min(value, max)}
      max={max}
      className={cn("group/meter flex flex-col gap-(--number-spacing-xs)", className)}
      {...props}
    >
      {(label || valueText) && (
        <div className="flex items-baseline justify-between gap-(--number-spacing-xs)">
          {label && (
            <MeterPrimitive.Label
              data-slot="meter-label"
              className="text-label-md text-(--meter-default-label) group-data-[tone=inverted]/meter:text-(--meter-inverted-label)"
            >
              {label}
            </MeterPrimitive.Label>
          )}
          {valueText && (
            <span
              data-slot="meter-value"
              className="text-label-md text-(--meter-default-value) group-data-[tone=inverted]/meter:text-(--meter-inverted-value)"
            >
              {valueText}
            </span>
          )}
        </div>
      )}
      <MeterPrimitive.Track
        data-slot="meter-track"
        className="h-(--meter-track-height) w-full overflow-hidden rounded-(--meter-corner) bg-(--meter-default-track) group-data-[tone=inverted]/meter:bg-(--meter-inverted-track)"
      >
        <MeterPrimitive.Indicator
          data-slot="meter-indicator"
          className="h-full rounded-(--meter-corner) bg-(--meter-default-indicator) transition-[width] group-data-[tone=inverted]/meter:bg-(--meter-inverted-indicator)"
        />
      </MeterPrimitive.Track>
    </MeterPrimitive.Root>
  )
}

export { Meter }
