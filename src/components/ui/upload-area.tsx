"use client"

import * as React from "react"
import { UploadIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type UploadAreaProps = Omit<React.ComponentProps<"input">, "type" | "title"> & {
  /** What to add, as an action. For example Take or choose a photo. */
  title: React.ReactNode
  /** One line on what happens or what's allowed. Shown under the area. */
  hint?: React.ReactNode
  /** Replaces the upload icon. A Lucide icon element. */
  icon?: React.ReactElement
  /** Shown in place of the icon and title once a file is picked, such as a thumbnail. */
  preview?: React.ReactNode
  /** Classes for the outer wrapper. `className` styles the drop area itself. */
  wrapperClassName?: string
}

function UploadArea({
  className,
  wrapperClassName,
  title,
  hint,
  icon,
  preview,
  id,
  disabled,
  ...props
}: UploadAreaProps) {
  const fallbackId = React.useId()
  const inputId = id ?? fallbackId
  const hintId = hint ? `${inputId}-hint` : undefined

  return (
    <div data-slot="upload-area" className={cn("flex flex-col gap-(--number-spacing-xs)", wrapperClassName)}>
      <label
        htmlFor={inputId}
        data-disabled={disabled ? "" : undefined}
        data-has-preview={preview ? "" : undefined}
        className={cn(
          "group/upload-area relative flex min-h-(--grid-112) cursor-pointer flex-col items-center justify-center gap-(--number-spacing-xs) overflow-hidden rounded-(--upload-area-corner) border-(length:--upload-area-border-width) border-dashed border-(--upload-area-border) bg-(--upload-area-surface) p-(--upload-area-padding) text-center text-heading-sm text-(--upload-area-content) transition-colors hover:border-(--upload-area-border-hover) hover:bg-(--upload-area-surface-hover) has-focus-visible:shadow-(--shadow-focus-primary) data-disabled:pointer-events-none data-disabled:border-(--color-disabled) data-disabled:text-(--color-disabled) data-has-preview:border-solid data-has-preview:p-(--number-spacing-none) [&_svg]:size-(--grid-32) [&_svg]:shrink-0",
          className
        )}
      >
        {preview ?? (
          <>
            {icon
              ? React.cloneElement(icon, { "aria-hidden": true } as React.SVGProps<SVGSVGElement>)
              : <UploadIcon aria-hidden />}
            <span>{title}</span>
          </>
        )}
        <input
          id={inputId}
          type="file"
          disabled={disabled}
          aria-describedby={hintId}
          className="sr-only"
          {...props}
        />
        {preview && <span className="sr-only">{title}</span>}
      </label>
      {hint && (
        <p id={hintId} className="text-body-sm text-(--upload-area-hint) group-data-disabled/upload-area:text-(--color-disabled)">
          {hint}
        </p>
      )}
    </div>
  )
}

export { UploadArea }
